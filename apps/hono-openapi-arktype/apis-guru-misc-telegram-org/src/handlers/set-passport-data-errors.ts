import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          'application/json': { schema: resolver(type({ ok: 'boolean', result: 'boolean' })) },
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
    type({
      errors: type(PassportElementErrorSchema)
        .array()
        .describe('A JSON-serialized array describing the errors'),
      user_id: type('number.integer').describe('User identifier'),
    }),
  ),
  validator(
    'form',
    type({
      errors: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  PassportElementErrorDataFieldSchema,
                  PassportElementErrorFrontSideSchema,
                  PassportElementErrorReverseSideSchema,
                  PassportElementErrorSelfieSchema,
                  PassportElementErrorFileSchema,
                  type({
                    file_hashes: type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]')
                      .describe('List of base64-encoded file hashes'),
                    message: type('string').describe('Error message'),
                    source: type('string').describe('Error source, must be *files*'),
                    type: type(
                      "'utility_bill' | 'bank_statement' | 'rental_agreement' | 'passport_registration' | 'temporary_registration'",
                    ).describe(
                      "The section of the user's Telegram Passport which has the issue, one of “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
                    ),
                  }).describe(
                    'Represents an issue with a list of scans. The error is considered resolved when the list of files containing the scans changes.',
                  ),
                  PassportElementErrorTranslationFileSchema,
                  type({
                    file_hashes: type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]')
                      .describe('List of base64-encoded file hashes'),
                    message: type('string').describe('Error message'),
                    source: type('string').describe('Error source, must be *translation\\_files*'),
                    type: type(
                      "'passport' | 'driver_license' | 'identity_card' | 'internal_passport' | 'utility_bill' | 'bank_statement' | 'rental_agreement' | 'passport_registration' | 'temporary_registration'",
                    ).describe(
                      "Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
                    ),
                  }).describe(
                    'Represents an issue with the translated version of a document. The error is considered resolved when a file with the document translation change.',
                  ),
                  PassportElementErrorUnspecifiedSchema,
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'This object represents an error in the Telegram Passport element which was submitted that should be resolved by the user. It should be one of:',
              ),
          ).array(),
        )
        .describe('A JSON-serialized array describing the errors'),
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('User identifier'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
