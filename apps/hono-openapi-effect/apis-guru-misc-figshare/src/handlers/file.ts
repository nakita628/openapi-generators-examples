import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
