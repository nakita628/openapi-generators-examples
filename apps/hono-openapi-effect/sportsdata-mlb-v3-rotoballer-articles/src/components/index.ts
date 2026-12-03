import { Schema } from 'effect'

export const PlayerInfoSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'PlayerInfo' })

export type PlayerInfo = Schema.Schema.Type<typeof PlayerInfoSchema>

export const ArticleSchema = Schema.Struct({
  ArticleID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Author: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Content: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Players: Schema.optionalKey(Schema.Array(PlayerInfoSchema)),
  Source: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TermsOfUse: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Url: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'Article' })

export type Article = Schema.Schema.Type<typeof ArticleSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
