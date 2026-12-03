import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const healthHandler = new Hono().get(
  '/health/check',
  describeRoute({
    description:
      'Health check\nUse this service to determine whether the Viator API is presently online and that your API key is valid. You should receive a response identical to the example shown. If you have not yet received an API key, please request one from your business development partner. If you have not yet signed up as a Viator merchant partner and would like to, please visit our [distribution partner website](https://www.viator.com/distribution-partners?mcid=58463#api-solutions)."\n',
    operationId: 'healthCheck',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { '1': { $ref: '#/components/examples/health-check-example' } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  allGood: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: '**indicator**: `true` signifies health',
                    }),
                  ),
                  capiOk: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: '**indicator**: `true` signifies health',
                    }),
                  ),
                  dbOk: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: '**indicator**: `true` signifies health',
                    }),
                  ),
                  memcachedOk: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: '**indicator**: `true` signifies health',
                    }),
                  ),
                  message: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        '**natural-language description** of any issues regarding the health of the API',
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Success',
      },
    },
    summary: '/health/check',
    tags: ['General services'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
