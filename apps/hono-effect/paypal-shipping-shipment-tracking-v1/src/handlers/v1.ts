import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TrackerSchema, TrackerCollectionSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/shipping/trackers-batch',
    sValidator('json', Schema.toStandardSchemaV1(TrackerCollectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipping/trackers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.String,
          tracking_number: Schema.optionalKey(Schema.String),
          account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
              Schema.makeFilter((input) => [...input].length === 13, {
                expected: 'a string of 13 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/shipping/trackers',
    sValidator('json', Schema.toStandardSchemaV1(TrackerCollectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipping/trackers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9-_]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
              Schema.makeFilter((input) => [...input].length === 13, {
                expected: 'a string of 13 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipping/trackers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9-_]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TrackerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
