import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StorageAccessDtoSchema } from '../components'

export const objectStorageHandler = new Hono().get(
  '/object-storage/push-access',
  describeRoute({
    operationId: 'getPushAccess',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(StorageAccessDtoSchema) } },
        description: 'Temporary storage access has been generated',
      },
    },
    security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    summary: 'Get temporary storage access for pushing objects',
    tags: ['object-storage'],
  }),
  validator('header', type({ 'x-daytona-organization-id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
