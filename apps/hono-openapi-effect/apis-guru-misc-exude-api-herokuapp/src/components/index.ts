import { Schema } from 'effect'

export const ExudeBeanSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.String),
  links: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'ExudeBean' })

export type ExudeBean = Schema.Schema.Type<typeof ExudeBeanSchema>

export const ExudeResponseBeanSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ExudeResponseBean' })

export type ExudeResponseBean = Schema.Schema.Type<typeof ExudeResponseBeanSchema>
