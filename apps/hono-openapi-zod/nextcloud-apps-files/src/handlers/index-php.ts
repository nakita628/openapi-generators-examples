import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const indexPhpHandler = new Hono().get(
  '/index.php/apps/files/api/v1/thumbnail/:x/:y/:file',
  describeRoute({
    operationId: 'api-get-thumbnail',
    summary: 'Gets a thumbnail of the specified file',
    deprecated: true,
    tags: ['api'],
    security: [{ bearer_auth: [] }, { basic_auth: [] }],
    responses: {
      '200': {
        description: 'Thumbnail returned',
        content: { '*/*': { schema: resolver(z.file()) } },
      },
      '400': {
        description: 'Getting thumbnail is not possible',
        content: {
          'application/json': {
            schema: resolver(z.object({ message: z.string().exactOptional() })),
          },
        },
      },
      '401': {
        description: 'Current user is not logged in',
        content: { 'application/json': { schema: resolver(z.object({ message: z.string() })) } },
      },
      '404': {
        description: 'File not found',
        content: {
          'application/json': {
            schema: resolver(z.object({ message: z.string().exactOptional() })),
          },
        },
      },
    },
  }),
  validator(
    'param',
    z.object({
      x: z.coerce.bigint().pipe(z.int64()),
      y: z.coerce.bigint().pipe(z.int64()),
      file: z.string().regex(/^.+$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
