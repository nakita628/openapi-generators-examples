import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RegisterClientResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidScopeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidScopeExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidClientMetadataException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidClientMetadataExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        clientName: Schema.String.annotate({ description: 'The friendly name of the client.' }),
        clientType: Schema.String.annotate({
          description:
            'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
        }),
        scopes: Schema.optionalKey(
          Schema.Array(ScopeSchema).annotate({
            description:
              'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
