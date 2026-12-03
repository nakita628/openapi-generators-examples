import { Schema } from 'effect'

export const ErrorFieldSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: Schema.String.annotate({
    description:
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  }),
  pathRelated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSONPath referring to a field containing an error, which is referenced by `path`',
    }),
  ),
}).annotate({ identifier: 'ErrorField' })

export type ErrorField = Schema.Schema.Type<typeof ErrorFieldSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorLimitSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
  retryAfterSec: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of seconds to wait before attempting a similar request',
  }),
}).annotate({ identifier: 'ErrorLimit' })

export type ErrorLimit = Schema.Schema.Type<typeof ErrorLimitSchema>

export const LegalAgreementSchema = Schema.Struct({
  agreementKey: Schema.String.annotate({
    description: 'Unique identifier for the legal agreement',
  }),
  content: Schema.String.annotate({
    description: 'Contents of the legal agreement, suitable for embedding',
  }),
  title: Schema.String.annotate({ description: 'Title of the legal agreement' }),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL to a page containing the legal agreement',
    }),
  ),
}).annotate({ identifier: 'LegalAgreement' })

export type LegalAgreement = Schema.Schema.Type<typeof LegalAgreementSchema>
