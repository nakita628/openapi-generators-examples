import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const organizationDomainsHandler = new Hono().get(
  '/organization_domains',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        organization_id: Schema.optionalKey(Schema.String),
        verified: Schema.optionalKey(Schema.Literals(['true', 'false'])),
        enrollment_mode: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'manual_invitation',
                  'automatic_invitation',
                  'automatic_suggestion',
                  'enterprise_sso',
                  '-manual_invitation',
                  '-automatic_invitation',
                  '-automatic_suggestion',
                  '-enterprise_sso',
                ]),
              ),
            ),
          ),
        ),
        query: Schema.optionalKey(Schema.String),
        domains: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-created_at'))),
        offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
