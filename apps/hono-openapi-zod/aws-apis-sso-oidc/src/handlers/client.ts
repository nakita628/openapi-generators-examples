import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ScopeSchema,
  InvalidRequestExceptionSchema,
  InvalidScopeExceptionSchema,
  InternalServerExceptionSchema,
  RegisterClientResponseSchema,
  InvalidClientMetadataExceptionSchema,
} from '../components'

export const clientHandler = new Hono().post(
  '/client/register',
  describeRoute({
    operationId: 'RegisterClient',
    description:
      'Registers a client with IAM Identity Center. This allows clients to initiate device authorization. The output should be persisted for reuse through many authentication requests.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RegisterClientResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InvalidScopeException',
        content: { 'application/json': { schema: resolver(InvalidScopeExceptionSchema) } },
      },
      '482': {
        description: 'InvalidClientMetadataException',
        content: { 'application/json': { schema: resolver(InvalidClientMetadataExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      clientName: z.string().meta({ description: 'The friendly name of the client.' }),
      clientType: z
        .string()
        .meta({
          description:
            'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
        }),
      scopes: z
        .array(ScopeSchema)
        .meta({
          description:
            'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
