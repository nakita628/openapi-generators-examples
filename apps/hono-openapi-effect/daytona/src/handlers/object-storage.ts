import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { StorageAccessDtoSchema } from '../components'

export const objectStorageHandler = new Hono().get(
  '/object-storage/push-access',
  describeRoute({
    operationId: 'getPushAccess',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StorageAccessDtoSchema)),
          },
        },
        description: 'Temporary storage access has been generated',
      },
    },
    security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    summary: 'Get temporary storage access for pushing objects',
    tags: ['object-storage'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
