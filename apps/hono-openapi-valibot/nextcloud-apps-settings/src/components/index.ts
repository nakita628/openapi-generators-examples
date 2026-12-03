import * as v from 'valibot'

export const DeclarativeFormFieldSchema = v.pipe(
  v.object({
    id: v.string(),
    title: v.string(),
    description: v.optional(v.string()),
    type: v.picklist([
      'text',
      'password',
      'email',
      'tel',
      'url',
      'number',
      'checkbox',
      'multi-checkbox',
      'radio',
      'select',
      'multi-select',
    ]),
    placeholder: v.optional(v.string()),
    label: v.optional(v.string()),
    default: v.object({}),
    options: v.optional(
      v.array(v.union([v.string(), v.object({ name: v.string(), value: v.object({}) })])),
    ),
    value: v.union([
      v.string(),
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.number(),
      v.boolean(),
      v.array(v.string()),
    ]),
    sensitive: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'DeclarativeFormField' }),
)

export type DeclarativeFormField = v.InferOutput<typeof DeclarativeFormFieldSchema>

export const DeclarativeFormSchema = v.pipe(
  v.object({
    id: v.string(),
    priority: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    section_type: v.picklist(['admin', 'personal']),
    section_id: v.string(),
    storage_type: v.picklist(['internal', 'external']),
    title: v.string(),
    description: v.optional(v.string()),
    doc_url: v.optional(v.string()),
    app: v.string(),
    fields: v.array(DeclarativeFormFieldSchema),
  }),
  v.metadata({ ref: 'DeclarativeForm' }),
)

export type DeclarativeForm = v.InferOutput<typeof DeclarativeFormSchema>

export const OCSMetaSchema = v.pipe(
  v.object({
    status: v.string(),
    statuscode: v.pipe(v.number(), v.integer()),
    message: v.optional(v.string()),
    totalitems: v.optional(v.string()),
    itemsperpage: v.optional(v.string()),
  }),
  v.metadata({ ref: 'OCSMeta' }),
)

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
