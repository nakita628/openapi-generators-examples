import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorSchema,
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
  describeRoute({
    description:
      "Informs a user that some of the Telegram Passport elements they provided contains errors. The user will not be able to re-submit their Passport to you until the errors are fixed (the contents of the field for which you returned the error must change). Returns *True* on success.\n\nUse this if the data submitted by the user doesn't satisfy the standards your service requires for any reason. For example, if a birthday date seems invalid, a submitted document is blurry, a scan shows evidence of tampering, etc. Supply some details in the error message to make sure the user knows how to correct the issues.",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#setpassportdataerrors' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
                  result: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
                }),
              ),
            ),
          },
        },
        description: '',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: '',
      },
    },
  }),
  validator(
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
  validator(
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
