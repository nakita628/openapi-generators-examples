import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
        content: { '*/*': { schema: resolver(v.file()) } },
      },
      '400': {
        description: 'Getting thumbnail is not possible',
        content: {
          'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
        },
      },
      '401': {
        description: 'Current user is not logged in',
        content: { 'application/json': { schema: resolver(v.object({ message: v.string() })) } },
      },
      '404': {
        description: 'File not found',
        content: {
          'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
        },
      },
    },
  }),
  validator(
    'param',
    v.object({
      x: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      y: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      file: v.pipe(v.string(), v.regex(/^.+$/)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
