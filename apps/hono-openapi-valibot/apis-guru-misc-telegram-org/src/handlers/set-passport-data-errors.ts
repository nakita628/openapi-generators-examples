import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({
                ok: v.optional(v.boolean(), true),
                result: v.optional(v.boolean(), true),
              }),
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
    v.object({
      errors: v.pipe(
        v.array(PassportElementErrorSchema),
        v.description('A JSON-serialized array describing the errors'),
      ),
      user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User identifier')),
    }),
  ),
  validator(
    'form',
    v.object({
      errors: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.union([
                PassportElementErrorDataFieldSchema,
                PassportElementErrorFrontSideSchema,
                PassportElementErrorReverseSideSchema,
                PassportElementErrorSelfieSchema,
                PassportElementErrorFileSchema,
                v.pipe(
                  v.object({
                    file_hashes: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      v.description('List of base64-encoded file hashes'),
                    ),
                    message: v.pipe(v.string(), v.description('Error message')),
                    source: v.pipe(v.string(), v.description('Error source, must be *files*')),
                    type: v.pipe(
                      v.picklist([
                        'utility_bill',
                        'bank_statement',
                        'rental_agreement',
                        'passport_registration',
                        'temporary_registration',
                      ]),
                      v.description(
                        "The section of the user's Telegram Passport which has the issue, one of “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
                      ),
                    ),
                  }),
                  v.description(
                    'Represents an issue with a list of scans. The error is considered resolved when the list of files containing the scans changes.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#passportelementerrorfiles',
                    },
                  }),
                ),
                PassportElementErrorTranslationFileSchema,
                v.pipe(
                  v.object({
                    file_hashes: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      v.description('List of base64-encoded file hashes'),
                    ),
                    message: v.pipe(v.string(), v.description('Error message')),
                    source: v.pipe(
                      v.string(),
                      v.description('Error source, must be *translation\\_files*'),
                    ),
                    type: v.pipe(
                      v.picklist([
                        'passport',
                        'driver_license',
                        'identity_card',
                        'internal_passport',
                        'utility_bill',
                        'bank_statement',
                        'rental_agreement',
                        'passport_registration',
                        'temporary_registration',
                      ]),
                      v.description(
                        "Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
                      ),
                    ),
                  }),
                  v.description(
                    'Represents an issue with the translated version of a document. The error is considered resolved when a file with the document translation change.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#passportelementerrortranslationfiles',
                    },
                  }),
                ),
                PassportElementErrorUnspecifiedSchema,
              ]),
              v.description(
                'This object represents an error in the Telegram Passport element which was submitted that should be resolved by the user. It should be one of:',
              ),
              v.metadata({
                externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerror' },
              }),
            ),
          ),
        ),
        v.description('A JSON-serialized array describing the errors'),
      ),
      user_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('User identifier'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
