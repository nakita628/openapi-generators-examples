import { Type, type Static } from 'typebox'

export const PlayerInfoSchema = Type.Object(
  {
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerID: Type.Optional(Type.Integer()),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'PlayerInfo' },
)

export type PlayerInfo = Static<typeof PlayerInfoSchema>

export const ArticleSchema = Type.Object(
  {
    ArticleID: Type.Optional(Type.Integer()),
    Author: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Players: Type.Optional(Type.Array(PlayerInfoSchema)),
    Source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TermsOfUse: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Article' },
)

export type Article = Static<typeof ArticleSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
