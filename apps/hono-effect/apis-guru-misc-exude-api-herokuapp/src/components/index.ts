import { Schema } from 'effect'

export const ExudeBeanSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.String),
  links: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ExudeBean = Schema.Schema.Type<typeof ExudeBeanSchema>

export const ExudeResponseBeanSchema = Schema.Struct({ data: Schema.optionalKey(Schema.String) })

export type ExudeResponseBean = Schema.Schema.Type<typeof ExudeResponseBeanSchema>
