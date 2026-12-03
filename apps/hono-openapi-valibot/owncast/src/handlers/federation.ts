import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { PublicFederatedServerSchema, _400Response, DefaultResponse } from '../components'

export const federationHandler = new Hono().get(
  '/federation/servers',
  describeRoute({
    summary: 'Get list of federated servers',
    operationId: 'GetFederatedServers',
    tags: ['Internal', 'Federation'],
    responses: {
      '200': {
        description: 'List of federated servers',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(v.object({ servers: v.array(PublicFederatedServerSchema) })),
            ),
          },
        },
      },
      '400': _400Response,
      default: DefaultResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
