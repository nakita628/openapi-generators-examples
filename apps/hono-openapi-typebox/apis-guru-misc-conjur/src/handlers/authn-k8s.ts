import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountNameSchema,
  BadRequestResponse,
  InternalServerErrorResponse,
  ResourceNotFoundResponse,
  UnauthorizedErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const authnK8sHandler = new Hono()
  .post(
    '/authn-k8s/:service_id/inject_client_cert',
    describeRoute({
      description:
        'This request sends a Certificate Signing Request to Conjur,\nwhich uses the Kubernetes API to inject a client certificate into the\napplication pod.\n\nThis endpoint requires a properly configured Conjur Certificate Authority\nservice alongside a properly configured and enabled Kubernetes authenticator.\nFor detailed instructions,\nsee [the documentation](https://docs.conjur.org/Latest/en/Content/Integrations/kubernetes.htm).\n',
      operationId: 'k8sInjectClientCert',
      responses: {
        '202': { description: 'The injected certificate was accepted.' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '404': ResourceNotFoundResponse,
      },
      summary:
        "For applications running in Kubernetes; sends Conjur a certificate\nsigning request (CSR) and requests a client certificate injected into\nthe application's Kubernetes pod.\n",
      tags: ['authentication'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ service_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
          'host-id-prefix': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authn-k8s/:service_id/:account/:login/authenticate',
    describeRoute({
      description:
        'The access token is used to communicate to the REST API that\nthe bearer of the token has been authorized to access the API and perform\nspecific actions specified by the scope that was granted during authorization.\n\nFor API usage, the base64-encoded access token is ordinarily passed as an HTTP\nAuthorization header as `Authorization: Token token=<base64-encoded token>`.\n\nThe `login` must be URL encoded and the host ID must have the prefix\n`host/`. For example, the host webserver would login as `host/webserver`,\nand would be encoded as `host%2Fwebserver`.\n\nThe `service_id`, if given, must be URL encoded. For example,\n`prod/gke` must be encoded as `prod%2Fgke`.\n\nTo authenticate to Conjur using this endpoint, reference the detailed\ndocumentation: [Kubernetes Authenticator](https://docs.conjur.org/Latest/en/Content/Operations/Services/k8s_auth.htm) (`authn-k8s`).\n',
      operationId: 'getAccessTokenViaKubernetes',
      responses: {
        '200': { $ref: '#/paths/~1authn~1{account}~1{login}~1authenticate/post/responses/200' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '404': ResourceNotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ conjurKubernetesMutualTls: [] }],
      summary: 'Gets a short-lived access token for applications running in Kubernetes.',
      tags: ['authentication'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          service_id: Type.String(),
          account: AccountNameSchema,
          login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
          'accept-encoding': Type.Optional(
            Type.Union([Type.Literal('application/json'), Type.Literal('base64')], {
              default: 'application/json',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
