import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { Function1RequestContextFutureRouteResultSchema } from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/providers/addon-matomo/resources',
    describeRoute({
      operationId: 'createMatomo',
      responses: {
        default: {
          content: { '*/*': { schema: resolver(Function1RequestContextFutureRouteResultSchema) } },
          description: 'default response',
        },
      },
      summary: 'Create Matomo addon',
      tags: ['all'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/providers/addon-matomo/resources/:matomoId',
    describeRoute({
      operationId: 'deleteMatomo',
      responses: {
        default: {
          content: { '*/*': { schema: resolver(Function1RequestContextFutureRouteResultSchema) } },
          description: 'default response',
        },
      },
      summary: 'Delete Matomo addon',
      tags: ['all'],
    }),
    validator('param', v.object({ matomoId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
