import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { MountSchema, OCSMetaSchema } from '../components'

export const ocsHandler = new Hono().get(
  '/ocs/v2.php/apps/files_external/api/v1/mounts',
  describeRoute({
    operationId: 'api-get-user-mounts',
    summary: 'Get the mount points visible for this user',
    tags: ['api'],
    security: [{ bearer_auth: [] }, { basic_auth: [] }],
    responses: {
      '200': {
        description: 'User mounts returned',
        content: {
          'application/json': {
            schema: resolver(
              type({ ocs: type({ meta: OCSMetaSchema, data: type(MountSchema).array() }) }),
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
    },
  }),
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
