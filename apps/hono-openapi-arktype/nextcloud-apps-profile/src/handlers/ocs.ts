import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                ocs: type({ meta: OCSMetaSchema, data: type(SharedResourceSchema).array() }),
              }),
            ),
          },
        },
      },
      '401': {
        description: 'Current user is not logged in',
        content: {
          'application/json': {
            schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
          },
        },
      },
      '404': {
        description: '- The specified user does not exist.',
        content: {
          'application/json': {
            schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
          },
        },
      },
    },
  }),
  validator('param', type({ userId: 'string' })),
  validator(
    'header',
    type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
