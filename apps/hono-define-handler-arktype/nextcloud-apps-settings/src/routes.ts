import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DeclarativeFormFieldSchema = type({
  id: 'string',
  title: 'string',
  'description?': 'string',
  type: "'text' | 'password' | 'email' | 'tel' | 'url' | 'number' | 'checkbox' | 'multi-checkbox' | 'radio' | 'select' | 'multi-select'",
  'placeholder?': 'string',
  'label?': 'string',
  default: type({}),
  'options?': type(type('string').or(type({ name: 'string', value: type({}) }))).array(),
  value: type(
    type(
      type(
        type('string').or(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ),
      ).or('number'),
    ).or('boolean'),
  ).or('string[]'),
  'sensitive?': 'boolean',
})

export type DeclarativeFormField = typeof DeclarativeFormFieldSchema.infer

export const DeclarativeFormSchema = type({
  id: 'string',
  priority: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  section_type: "'admin' | 'personal'",
  section_id: 'string',
  storage_type: "'internal' | 'external'",
  title: 'string',
  'description?': 'string',
  'doc_url?': 'string',
  app: 'string',
  fields: type(DeclarativeFormFieldSchema).array(),
})

export type DeclarativeForm = typeof DeclarativeFormSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMeta = typeof OCSMetaSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpSettingsAdminLogDownloadHandler = defineHandler({})

export const postOcsV2PhpSettingsApiDeclarativeValueHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      app: type('string').describe('ID of the app'),
      formId: type('string').describe('ID of the form'),
      fieldId: type('string').describe('ID of the field'),
      value: type({}).describe('Value to be saved'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpSettingsApiDeclarativeValueSensitiveHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      app: type('string').describe('ID of the app'),
      formId: type('string').describe('ID of the form'),
      fieldId: type('string').describe('ID of the field'),
      value: type({}).describe('Value to be saved'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const getOcsV2PhpSettingsApiDeclarativeFormsHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(DeclarativeFormSchema).array() }),
    })['~standard'],
  },
})
