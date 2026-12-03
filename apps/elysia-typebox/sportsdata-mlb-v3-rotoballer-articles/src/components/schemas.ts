import { t } from 'elysia'

export const PlayerInfoSchema = t.Object({
  Name: t.Optional(t.Union([t.String(), t.Null()])),
  PlayerID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Position: t.Optional(t.Union([t.String(), t.Null()])),
  Team: t.Optional(t.Union([t.String(), t.Null()])),
  TeamID: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const ArticleSchema = t.Object({
  ArticleID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Author: t.Optional(t.Union([t.String(), t.Null()])),
  Content: t.Optional(t.Union([t.String(), t.Null()])),
  Players: t.Optional(t.Array(PlayerInfoSchema)),
  Source: t.Optional(t.Union([t.String(), t.Null()])),
  TermsOfUse: t.Optional(t.Union([t.String(), t.Null()])),
  Title: t.Optional(t.Union([t.String(), t.Null()])),
  Updated: t.Optional(t.Union([t.String(), t.Null()])),
  Url: t.Optional(t.Union([t.String(), t.Null()])),
})
