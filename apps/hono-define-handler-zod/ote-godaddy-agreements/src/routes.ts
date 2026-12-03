import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorFieldSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  message: z
    .string()
    .meta({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
    }),
  pathRelated: z
    .string()
    .meta({
      description:
        'JSONPath referring to a field containing an error, which is referenced by `path`',
    })
    .exactOptional(),
})

export type ErrorField = z.infer<typeof ErrorFieldSchema>

export const ErrorSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  fields: z
    .array(ErrorFieldSchema)
    .meta({ description: 'List of the specific fields, and the errors found with their contents' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'Human-readable, English description of the error' })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ErrorLimitSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  fields: z
    .array(ErrorFieldSchema)
    .meta({ description: 'List of the specific fields, and the errors found with their contents' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'Human-readable, English description of the error' })
    .exactOptional(),
  retryAfterSec: z
    .int()
    .meta({ description: 'Number of seconds to wait before attempting a similar request' }),
})

export type ErrorLimit = z.infer<typeof ErrorLimitSchema>

export const LegalAgreementSchema = z.object({
  agreementKey: z.string().meta({ description: 'Unique identifier for the legal agreement' }),
  content: z
    .string()
    .meta({ description: 'Contents of the legal agreement, suitable for embedding' }),
  title: z.string().meta({ description: 'Title of the legal agreement' }),
  url: z
    .url()
    .meta({ description: 'URL to a page containing the legal agreement' })
    .exactOptional(),
})

export type LegalAgreement = z.infer<typeof LegalAgreementSchema>

export const getV1AgreementsHandler = defineHandler({
  query: z.object({
    keys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  header: z.object({
    'x-private-label-id': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'x-market-id': z.string().default('en-US').exactOptional(),
  }),
  response: z.array(LegalAgreementSchema),
})
