import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'DeclarativeFormField' })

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
}).configure({ ref: 'DeclarativeForm' })

export type DeclarativeForm = typeof DeclarativeFormSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
}).configure({ ref: 'OCSMeta' })

export type OCSMeta = typeof OCSMetaSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
