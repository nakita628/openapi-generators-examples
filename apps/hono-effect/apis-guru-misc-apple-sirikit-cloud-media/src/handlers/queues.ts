import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { PlayMediaRequestSchema, UpdateActivityRequestSchema } from '../components'

export const queuesHandler = new Hono()
  .post(
    '/queues/playMedia',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-applecloudextension-session-id': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          'x-applecloudextension-retry-count': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          'user-agent': Schema.String.check(
            Schema.isPattern(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ),
          'accept-language': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlayMediaRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/updateActivity',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-applecloudextension-session-id': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          'x-applecloudextension-retry-count': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          'user-agent': Schema.String.check(
            Schema.isPattern(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ),
          'accept-language': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateActivityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
