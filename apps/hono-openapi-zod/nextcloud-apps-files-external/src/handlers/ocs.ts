import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(MountSchema) }) }),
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
    },
  }),
  validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
  (c) => { throw new Error('Not implemented') },
)
