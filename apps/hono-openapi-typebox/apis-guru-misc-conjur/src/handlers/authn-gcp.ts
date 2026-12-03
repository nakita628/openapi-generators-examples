import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BadRequestResponse,
  InadequatePrivilegesResponse,
  InternalServerErrorResponse,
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

export const authnGcpHandler = new Hono()
  .post(
    '/authn-gcp/:account/authenticate',
    describeRoute({
      description:
        'Use the GCP Authenticator API to send an authentication\nrequest from a Google Cloud service to Conjur.\n\nFor more information, see [the documentation](https://docs.conjur.org/Latest/en/Content/Operations/Services/cjr-gcp-authn.htm).\n',
      operationId: 'getAccessTokenViaGCP',
      responses: {
        '200': { $ref: '#/paths/~1authn~1{account}~1login/get/responses/200' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '500': InternalServerErrorResponse,
      },
      security: [],
      summary:
        'Gets a short-lived access token for applications running in\nGoogle Cloud Platform.\n',
      tags: ['authentication'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
          'accept-encoding': Type.Optional(Type.Literal('base64')),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          { jwt: Type.Optional(Type.String()) },
          {
            description: 'Google Cloud instance identity token',
            examples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authn-gcp/:account/status',
    describeRoute({
      description:
        'Once the status webservice has been properly configured and the relevant user\ngroups have been given permissions to access the status webservice, the\nusers in those groups can check the status of the authenticator.\n\nThis operation only supports the GCP authenticator\n\nSee [Conjur Documentation](https://docs.conjur.org/Latest/en/Content/Integrations/Authn-status.htm)\nfor details on setting up the authenticator status webservice.\n',
      operationId: 'getGCPAuthenticatorStatus',
      responses: {
        '200': {
          $ref: '#/paths/~1{authenticator}~1{service_id}~1{account}~1status/get/responses/200',
        },
        '400': BadRequestResponse,
        '403': InadequatePrivilegesResponse,
        '404': { description: 'The service was not found' },
        '500': {
          $ref: '#/paths/~1{authenticator}~1{service_id}~1{account}~1status/get/responses/200',
        },
        '501': {
          $ref: '#/paths/~1{authenticator}~1{service_id}~1{account}~1status/get/responses/200',
        },
      },
      security: [{ conjurAuth: [] }],
      summary: 'Details whether an authentication service has been configured properly',
      tags: ['status'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
