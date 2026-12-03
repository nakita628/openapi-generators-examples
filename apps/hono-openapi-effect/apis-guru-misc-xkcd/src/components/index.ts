import { Schema } from 'effect'

export const ComicSchema = Schema.Struct({
  alt: Schema.optionalKey(Schema.String),
  day: Schema.optionalKey(Schema.String),
  img: Schema.optionalKey(Schema.String),
  link: Schema.optionalKey(Schema.String),
  month: Schema.optionalKey(Schema.String),
  news: Schema.optionalKey(Schema.String),
  num: Schema.optionalKey(Schema.Number),
  safe_title: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  transcript: Schema.optionalKey(Schema.String),
  year: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'comic' })

export type Comic = Schema.Schema.Type<typeof ComicSchema>
