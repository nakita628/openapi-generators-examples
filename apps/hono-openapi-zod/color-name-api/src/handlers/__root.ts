import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                name: z
                  .string()
                  .meta({ examples: ['Color Name API'] })
                  .exactOptional(),
                version: z
                  .string()
                  .meta({ examples: ['v1'] })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ examples: ['API for getting human-friendly names for hex colors'] })
                  .exactOptional(),
                endpoints: z
                  .object({
                    colors: z
                      .string()
                      .meta({ examples: ['/v1/?values=ff0000,00ff00'] })
                      .exactOptional(),
                    colorsByPath: z
                      .string()
                      .meta({ examples: ['/v1/ff0000,00ff00'] })
                      .exactOptional(),
                    names: z
                      .string()
                      .meta({ examples: ['/v1/names/:query'] })
                      .exactOptional(),
                    lists: z
                      .string()
                      .meta({ examples: ['/v1/lists/'] })
                      .exactOptional(),
                    swatch: z
                      .string()
                      .meta({ examples: ['/v1/swatch/?color=ff0000&name=Red'] })
                      .exactOptional(),
                    docs: z
                      .string()
                      .meta({ examples: ['/v1/docs/'] })
                      .exactOptional(),
                    health: z
                      .string()
                      .meta({ examples: ['/health'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                documentation: z
                  .string()
                  .meta({ examples: ['/openapi.yaml'] })
                  .exactOptional(),
                source: z
                  .string()
                  .meta({ examples: ['https://github.com/meodai/color-name-api'] })
                  .exactOptional(),
              }),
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
