import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const fileHandler = new Hono().get(
  '/file/download/:file_id',
  describeRoute({
    description: 'Starts the download of a file',
    operationId: 'file_download',
    responses: { '200': { description: 'OK' }, '500': { description: 'Internal Server Error' } },
    security: [],
    summary: 'Public File Download',
    tags: ['other'],
  }),
  validator(
    'param',
    type({
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
