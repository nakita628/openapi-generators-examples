import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }),
            ),
          },
        },
        description: '',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: '',
      },
    },
  }),
  validator(
    'json',
    z.object({
      errors: z
        .array(PassportElementErrorSchema)
        .meta({ description: 'A JSON-serialized array describing the errors' }),
      user_id: z.int().meta({ description: 'User identifier' }),
    }),
  ),
  validator(
    'form',
    z.object({
      errors: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .union([
                PassportElementErrorDataFieldSchema,
                PassportElementErrorFrontSideSchema,
                PassportElementErrorReverseSideSchema,
                PassportElementErrorSelfieSchema,
                PassportElementErrorFileSchema,
                z
                  .object({
                    file_hashes: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({ description: 'List of base64-encoded file hashes' }),
                    message: z.string().meta({ description: 'Error message' }),
                    source: z.string().meta({ description: 'Error source, must be *files*' }),
                    type: z
                      .enum([
                        'utility_bill',
                        'bank_statement',
                        'rental_agreement',
                        'passport_registration',
                        'temporary_registration',
                      ])
                      .meta({
                        description:
                          "The section of the user's Telegram Passport which has the issue, one of “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
                      }),
                  })
                  .meta({
                    description:
                      'Represents an issue with a list of scans. The error is considered resolved when the list of files containing the scans changes.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#passportelementerrorfiles',
                    },
                  }),
                PassportElementErrorTranslationFileSchema,
                z
                  .object({
                    file_hashes: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({ description: 'List of base64-encoded file hashes' }),
                    message: z.string().meta({ description: 'Error message' }),
                    source: z
                      .string()
                      .meta({ description: 'Error source, must be *translation\\_files*' }),
                    type: z
                      .enum([
                        'passport',
                        'driver_license',
                        'identity_card',
                        'internal_passport',
                        'utility_bill',
                        'bank_statement',
                        'rental_agreement',
                        'passport_registration',
                        'temporary_registration',
                      ])
                      .meta({
                        description:
                          "Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
                      }),
                  })
                  .meta({
                    description:
                      'Represents an issue with the translated version of a document. The error is considered resolved when a file with the document translation change.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#passportelementerrortranslationfiles',
                    },
                  }),
                PassportElementErrorUnspecifiedSchema,
              ])
              .meta({
                description:
                  'This object represents an error in the Telegram Passport element which was submitted that should be resolved by the user. It should be one of:',
                externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerror' },
              }),
          ),
        )
        .meta({ description: 'A JSON-serialized array describing the errors' }),
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'User identifier' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
