import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.object({
      file_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
