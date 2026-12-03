import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({
                ocs: v.object({ meta: OCSMetaSchema, data: v.array(SharedResourceSchema) }),
              }),
            ),
          },
        },
      },
      '401': {
        description: 'Current user is not logged in',
        content: {
          'application/json': {
            schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
          },
        },
      },
      '404': {
        description: '- The specified user does not exist.',
        content: {
          'application/json': {
            schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
          },
        },
      },
    },
  }),
  validator('param', v.object({ userId: v.string() })),
  validator(
    'header',
    v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
