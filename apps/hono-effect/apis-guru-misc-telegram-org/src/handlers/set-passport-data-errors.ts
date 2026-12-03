import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  PassportElementErrorSchema,
  PassportElementErrorDataFieldSchema,
  PassportElementErrorFileSchema,
  PassportElementErrorFrontSideSchema,
  PassportElementErrorReverseSideSchema,
  PassportElementErrorSelfieSchema,
  PassportElementErrorTranslationFileSchema,
  PassportElementErrorUnspecifiedSchema,
} from '../components'

export const setPassportDataErrorsHandler = new Hono().post(
  '/setPassportDataErrors',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        errors: Schema.Array(PassportElementErrorSchema).annotate({
          description: 'A JSON-serialized array describing the errors',
        }),
        user_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'User identifier' }),
      }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        errors: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Union([
                PassportElementErrorDataFieldSchema,
                PassportElementErrorFrontSideSchema,
                PassportElementErrorReverseSideSchema,
                PassportElementErrorSelfieSchema,
                PassportElementErrorFileSchema,
                Schema.Struct({
                  file_hashes: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({ description: 'List of base64-encoded file hashes' }),
                  message: Schema.String.annotate({ description: 'Error message' }),
                  source: Schema.String.annotate({ description: 'Error source, must be *files*' }),
                  type: Schema.Literals([
                    'utility_bill',
                    'bank_statement',
                    'rental_agreement',
                    'passport_registration',
                    'temporary_registration',
                  ]).annotate({
                    description:
                      "The section of the user's Telegram Passport which has the issue, one of “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
                  }),
                }).annotate({
                  description:
                    'Represents an issue with a list of scans. The error is considered resolved when the list of files containing the scans changes.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#passportelementerrorfiles',
                  },
                }),
                PassportElementErrorTranslationFileSchema,
                Schema.Struct({
                  file_hashes: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({ description: 'List of base64-encoded file hashes' }),
                  message: Schema.String.annotate({ description: 'Error message' }),
                  source: Schema.String.annotate({
                    description: 'Error source, must be *translation\\_files*',
                  }),
                  type: Schema.Literals([
                    'passport',
                    'driver_license',
                    'identity_card',
                    'internal_passport',
                    'utility_bill',
                    'bank_statement',
                    'rental_agreement',
                    'passport_registration',
                    'temporary_registration',
                  ]).annotate({
                    description:
                      "Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
                  }),
                }).annotate({
                  description:
                    'Represents an issue with the translated version of a document. The error is considered resolved when a file with the document translation change.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#passportelementerrortranslationfiles',
                  },
                }),
                PassportElementErrorUnspecifiedSchema,
              ]).annotate({
                description:
                  'This object represents an error in the Telegram Passport element which was submitted that should be resolved by the user. It should be one of:',
                jsonSchemaExternalDocs: {
                  url: 'https://core.telegram.org/bots/api/#passportelementerror',
                },
              }),
            ),
          ),
        ).annotate({ description: 'A JSON-serialized array describing the errors' }),
        user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'User identifier' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
