import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CreateOrganizationTailnetRequestSchema } from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:organization/tailnets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization: Schema.String.annotate({ jsonSchemaExamples: ['-'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization/tailnets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization: Schema.String.annotate({ jsonSchemaExamples: ['-'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateOrganizationTailnetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
