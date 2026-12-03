import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ServiceVersionSchema } from '../components'

export const versionHandler = new Hono().get(
  '/version',
  describeRoute({
    description: 'Returns the version object for the service, including db schema version info',
    operationId: 'version_check',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ServiceVersionSchema) } },
        description: 'Version object describing version state',
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
