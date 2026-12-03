import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DeclarativeFormFieldSchema = v.object({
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
})

export type DeclarativeFormField = v.InferOutput<typeof DeclarativeFormFieldSchema>

export const DeclarativeFormSchema = v.object({
  id: v.string(),
  priority: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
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
})

export type DeclarativeForm = v.InferOutput<typeof DeclarativeFormSchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpSettingsAdminLogDownloadHandler = defineHandler({})

export const postOcsV2PhpSettingsApiDeclarativeValueHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    app: v.pipe(v.string(), v.description('ID of the app')),
    formId: v.pipe(v.string(), v.description('ID of the form')),
    fieldId: v.pipe(v.string(), v.description('ID of the field')),
    value: v.pipe(v.object({}), v.description('Value to be saved')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpSettingsApiDeclarativeValueSensitiveHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    app: v.pipe(v.string(), v.description('ID of the app')),
    formId: v.pipe(v.string(), v.description('ID of the form')),
    fieldId: v.pipe(v.string(), v.description('ID of the field')),
    value: v.pipe(v.object({}), v.description('Value to be saved')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const getOcsV2PhpSettingsApiDeclarativeFormsHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(DeclarativeFormSchema) }),
  }),
})
