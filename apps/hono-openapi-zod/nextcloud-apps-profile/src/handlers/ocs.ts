import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OCSMetaSchema, SharedResourceSchema } from '../components'

export const ocsHandler = new Hono().get(
  '/ocs/v2.php/apps/profile/api/v1/resources/:userId',
  describeRoute({
    operationId: 'profile_api-get-resources',
    summary: 'Get resources shared between the current user and the specified user.',
    tags: ['profile_api'],
    security: [{ bearer_auth: [] }, { basic_auth: [] }],
    responses: {
      '200': {
        description: 'The shared resources between the current user and the specified user.',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                ocs: z.object({ meta: OCSMetaSchema, data: z.array(SharedResourceSchema) }),
              }),
            ),
          },
        },
      },
      '401': {
        description: 'Current user is not logged in',
        content: {
          'application/json': {
            schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
          },
        },
      },
      '404': {
        description: '- The specified user does not exist.',
        content: {
          'application/json': {
            schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
          },
        },
      },
    },
  }),
  validator('param', z.object({ userId: z.string() })),
  validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
  (c) => { throw new Error('Not implemented') },
)
