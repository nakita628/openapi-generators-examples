import { Type, type Static } from 'typebox'

export const NewsSchema = Type.Object(
  {
    Author: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Categories: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    NewsID: Type.Optional(Type.Integer()),
    OriginalSource: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OriginalSourceUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlayerID2: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Team2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamID2: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TermsOfUse: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TimeAgo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'News' },
)

export type News = Static<typeof NewsSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
