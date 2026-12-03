import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const indexPhpHandler = new Hono().get(
  '/index.php/apps/files_trashbin/preview',
  describeRoute({
    operationId: 'preview-get-preview',
    summary: 'Get the preview for a file',
    tags: ['preview'],
    security: [{ bearer_auth: [] }, { basic_auth: [] }],
    responses: {
      '200': {
        description: 'Preview returned',
        content: { '*/*': { schema: resolver(type('File')) } },
      },
      '400': {
        description: 'Getting preview is not possible',
        content: { 'application/json': { schema: {} } },
      },
      '401': {
        description: 'Current user is not logged in',
        content: { 'application/json': { schema: resolver(type({ message: 'string' })) } },
      },
      '404': { description: 'Preview not found', content: { 'application/json': { schema: {} } } },
    },
  }),
  validator(
    'query',
    type({
      'fileId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'x?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'y?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'a?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
