import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({ servers: z.array(PublicFederatedServerSchema).exactOptional() }),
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
