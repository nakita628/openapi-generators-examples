import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CreateAliasModelSchema } from '../components'

export const aliasesHandler = new Hono()
  .get(
    '/aliases',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('short.fyi')),
          ),
          aliasName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/aliases',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('short.fyi')),
          ),
          aliasName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateAliasModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aliases',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('short.fyi')),
          ),
          aliasName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('@rnd'))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateAliasModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aliases',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('short.fyi')),
          ),
          aliasName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aliases/all',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('short.fyi')),
          ),
          continueFrom: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
