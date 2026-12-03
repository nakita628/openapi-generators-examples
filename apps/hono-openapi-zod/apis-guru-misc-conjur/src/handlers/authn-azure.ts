import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccountNameSchema,
  BadRequestResponse,
  InternalServerErrorResponse,
  ResourceNotFoundResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const authnAzureHandler = new Hono().post(
  '/authn-azure/:service_id/:account/:login/authenticate',
  describeRoute({
    description:
      'The access token is used to communicate to the REST API that\nthe bearer of the token has been authorized to access the API and perform\nspecific actions specified by the scope that was granted during authorization.\n\nFor API usage, the base64-encoded access token is ordinarily passed as an HTTP\nAuthorization header as `Authorization: Token token=<base64-encoded token>`.\n\nThe `login` must be URL encoded and the host ID must have the prefix\n`host/`. For example, the host webserver would login as `host/webserver`,\nand would be encoded as `host%2Fwebserver`.\n\nThe `service_id`, if given, must be URL encoded. For example,\n`prod/gke` must be encoded as `prod%2Fgke`.\n\nTo authenticate to Conjur using this endpoint, reference the detailed\ndocumentation: [Azure Authenticator](https://docs.conjur.org/Latest/en/Content/Operations/Services/azure_authn.htm) (`authn-azure`).\n',
    operationId: 'getAccessTokenViaAzure',
    responses: {
      '200': { $ref: '#/paths/~1authn~1{account}~1{login}~1authenticate/post/responses/200' },
      '400': BadRequestResponse,
      '401': UnauthorizedErrorResponse,
      '404': ResourceNotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    security: [],
    summary: 'Gets a short-lived access token for applications running in Azure.',
    tags: ['authentication'],
  }),
  validator(
    'param',
    z.object({
      service_id: z.string(),
      account: AccountNameSchema,
      login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
    }),
  ),
  validator(
    'header',
    z.object({
      'x-request-id': z
        .string()
        .regex(/^[a-zA-Z\d-]{1,255}$/)
        .exactOptional(),
      'accept-encoding': z
        .enum(['application/json', 'base64'])
        .default('application/json')
        .exactOptional(),
    }),
  ),
  validator(
    'form',
    z
      .object({ jwt: z.string().exactOptional() })
      .meta({
        description: 'Azure instance identity token',
        examples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
      }),
  ),
  (c) => { throw new Error('Not implemented') },
)
