import * as v from 'valibot'

export const ErrorFieldSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Short identifier for the error, suitable for indicating the specific error within client code',
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Human-readable, English description of the problem with the contents of the field',
        ),
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
      ),
    ),
    pathRelated: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'JSONPath referring to a field containing an error, which is referenced by `path`',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ErrorField' }),
)

export type ErrorField = v.InferOutput<typeof ErrorFieldSchema>

export const ErrorSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Short identifier for the error, suitable for indicating the specific error within client code',
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.array(ErrorFieldSchema),
        v.description('List of the specific fields, and the errors found with their contents'),
      ),
    ),
    message: v.optional(
      v.pipe(v.string(), v.description('Human-readable, English description of the error')),
    ),
  }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorLimitSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Short identifier for the error, suitable for indicating the specific error within client code',
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.array(ErrorFieldSchema),
        v.description('List of the specific fields, and the errors found with their contents'),
      ),
    ),
    message: v.optional(
      v.pipe(v.string(), v.description('Human-readable, English description of the error')),
    ),
    retryAfterSec: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of seconds to wait before attempting a similar request'),
    ),
  }),
  v.metadata({ ref: 'ErrorLimit' }),
)

export type ErrorLimit = v.InferOutput<typeof ErrorLimitSchema>

export const LegalAgreementSchema = v.pipe(
  v.object({
    agreementKey: v.pipe(v.string(), v.description('Unique identifier for the legal agreement')),
    content: v.pipe(
      v.string(),
      v.description('Contents of the legal agreement, suitable for embedding'),
    ),
    title: v.pipe(v.string(), v.description('Title of the legal agreement')),
    url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL to a page containing the legal agreement'),
      ),
    ),
  }),
  v.metadata({ ref: 'LegalAgreement' }),
)

export type LegalAgreement = v.InferOutput<typeof LegalAgreementSchema>
