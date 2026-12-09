import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'getApiMetadata',
    summary: 'Get API metadata and discovery information',
    description:
      'Returns metadata about the API including available endpoints, version information,\nand links to documentation. This endpoint is useful for API discovery and provides\na quick overview of all available endpoints.\n',
    responses: {
      '200': {
        description: 'OK - Returns API metadata',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  name: v.pipe(v.string(), v.metadata({ examples: ['Color Name API'] })),
                  version: v.pipe(v.string(), v.metadata({ examples: ['v1'] })),
                  description: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['API for getting human-friendly names for hex colors'],
                    }),
                  ),
                  endpoints: v.partial(
                    v.object({
                      colors: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['/v1/?values=ff0000,00ff00'] }),
                      ),
                      colorsByPath: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['/v1/ff0000,00ff00'] }),
                      ),
                      names: v.pipe(v.string(), v.metadata({ examples: ['/v1/names/:query'] })),
                      lists: v.pipe(v.string(), v.metadata({ examples: ['/v1/lists/'] })),
                      swatch: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['/v1/swatch/?color=ff0000&name=Red'] }),
                      ),
                      docs: v.pipe(v.string(), v.metadata({ examples: ['/v1/docs/'] })),
                      health: v.pipe(v.string(), v.metadata({ examples: ['/health'] })),
                    }),
                  ),
                  documentation: v.pipe(v.string(), v.metadata({ examples: ['/openapi.yaml'] })),
                  source: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['https://github.com/meodai/color-name-api'] }),
                  ),
                }),
              ),
            ),
            example: {
              name: 'Color Name API',
              version: 'v1',
              description: 'API for getting human-friendly names for hex colors',
              endpoints: {
                colors: '/v1/?values=ff0000,00ff00',
                colorsByPath: '/v1/ff0000,00ff00',
                names: '/v1/names/:query',
                lists: '/v1/lists/',
                swatch: '/v1/swatch/?color=ff0000&name=Red',
                docs: '/v1/docs/',
                health: '/health',
              },
              documentation: '/openapi.yaml',
              source: 'https://github.com/meodai/color-name-api',
            },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
