import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
        content: { '*/*': { schema: resolver(type('File')) } },
      },
      '400': {
        description: 'Getting thumbnail is not possible',
        content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
      },
      '401': {
        description: 'Current user is not logged in',
        content: { 'application/json': { schema: resolver(type({ message: 'string' })) } },
      },
      '404': {
        description: 'File not found',
        content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
      },
    },
  }),
  validator(
    'param',
    type({
      x: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      y: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      file: type('string').and(/^.+$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
