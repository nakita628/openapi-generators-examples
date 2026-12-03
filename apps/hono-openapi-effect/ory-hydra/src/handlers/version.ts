import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const versionHandler = new Hono().get(
  '/version',
  describeRoute({
    description:
      'This endpoint returns the version of Ory Hydra.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the version will never\nrefer to the cluster state, only to a single instance.',
    operationId: 'getVersion',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  version: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The version of Ory Hydra.' }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Returns the Ory Hydra version.',
      },
    },
    summary: 'Return Running Software Version.',
    tags: ['metadata'],
  }),
  (c) => { throw new Error('Not implemented') },
)
