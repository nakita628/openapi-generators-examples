import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      clientName: v.pipe(v.string(), v.description('The friendly name of the client.')),
      clientType: v.pipe(
        v.string(),
        v.description(
          'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
        ),
      ),
      scopes: v.optional(
        v.pipe(
          v.array(ScopeSchema),
          v.description(
            'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
