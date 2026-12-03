import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const providerHandler = new Hono().get(
  '/:provider/services.json',
  describeRoute({
    description: 'List all serviceNames in the directory for a particular providerName\n',
    operationId: 'getServices',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  data: v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(0))), v.minLength(1)),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'List all serviceNames for a particular provider',
    tags: ['APIs'],
  }),
  validator(
    'param',
    v.object({
      provider: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.metadata({ examples: ['apis.guru'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
