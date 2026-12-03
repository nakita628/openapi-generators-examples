import * as z from 'zod'

export const DeclarativeFormFieldSchema = z
  .object({
    id: z.string(),
    title: z.string(),
    description: z.string().exactOptional(),
    type: z.enum([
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
    placeholder: z.string().exactOptional(),
    label: z.string().exactOptional(),
    default: z.object({}),
    options: z
      .array(z.xor([z.string(), z.object({ name: z.string(), value: z.object({}) })]))
      .exactOptional(),
    value: z.union([
      z.string(),
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.number(),
      z.boolean(),
      z.array(z.string()),
    ]),
    sensitive: z.boolean().exactOptional(),
  })
  .meta({ ref: 'DeclarativeFormField' })

export type DeclarativeFormField = z.infer<typeof DeclarativeFormFieldSchema>

export const DeclarativeFormSchema = z
  .object({
    id: z.string(),
    priority: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    section_type: z.enum(['admin', 'personal']),
    section_id: z.string(),
    storage_type: z.enum(['internal', 'external']),
    title: z.string(),
    description: z.string().exactOptional(),
    doc_url: z.string().exactOptional(),
    app: z.string(),
    fields: z.array(DeclarativeFormFieldSchema),
  })
  .meta({ ref: 'DeclarativeForm' })

export type DeclarativeForm = z.infer<typeof DeclarativeFormSchema>

export const OCSMetaSchema = z
  .object({
    status: z.string(),
    statuscode: z.int(),
    message: z.string().exactOptional(),
    totalitems: z.string().exactOptional(),
    itemsperpage: z.string().exactOptional(),
  })
  .meta({ ref: 'OCSMeta' })

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
