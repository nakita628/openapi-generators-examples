import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  BlankEnumSchema,
  CountryCodeEnumSchema,
  LanguageEnumSchema,
  RegistrationSchema,
  RegistrationUserSchema,
  TimezoneEnumSchema,
  Type21dEnumSchema,
} from '../components'

export const registerHandler = new Hono().post(
  '/register/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(RegistrationSchema)),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        account: Schema.Struct({
          country_code: Schema.optionalKey(Schema.Union([CountryCodeEnumSchema, BlankEnumSchema])),
          id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
          language: Schema.optionalKey(LanguageEnumSchema),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    TimezoneEnumSchema,
                    BlankEnumSchema,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          type: Schema.optionalKey(Schema.Union([Type21dEnumSchema, BlankEnumSchema])),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
          website: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
        }),
        token: Schema.String.annotate({ readOnly: true }),
        user: RegistrationUserSchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
