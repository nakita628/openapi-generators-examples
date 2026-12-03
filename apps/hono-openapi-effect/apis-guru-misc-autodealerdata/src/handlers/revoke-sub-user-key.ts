import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GenericResponseSchema, HTTPValidationErrorSchema } from '../components'

export const revokeSubUserKeyHandler = new Hono().put(
  '/revokeSubUserKey',
  describeRoute({
    description: 'Revoke a SubUser API Key with the given UUID. This action can not be undone.',
    operationId: 'revokeSubUserKey_revokeSubUserKey_put',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
          },
        },
        description: 'Successful Response',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
        description: 'Validation Error',
      },
    },
    summary: 'Revoke a Sub User Key associated with your account.',
    tags: ['Authentication'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ apiID: Schema.String, apiKey: Schema.String, subUserKeyUUID: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
