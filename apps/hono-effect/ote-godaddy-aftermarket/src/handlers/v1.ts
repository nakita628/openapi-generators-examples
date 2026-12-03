import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { AftermarketListingExpiryCreateSchema } from '../components'

export const v1Handler = new Hono()
  .delete(
    '/v1/aftermarket/listings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domains: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/aftermarket/listings/expiry',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(AftermarketListingExpiryCreateSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
