import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  servers: Schema.optionalKey(Schema.Array(PublicFederatedServerSchema)),
                }),
              ),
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
