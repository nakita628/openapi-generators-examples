import { t } from 'elysia'

export const NewsSchema = t.Object({
  Author: t.Optional(t.Union([t.String(), t.Null()])),
  Categories: t.Optional(t.Union([t.String(), t.Null()])),
  Content: t.Optional(t.Union([t.String(), t.Null()])),
  NewsID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  OriginalSource: t.Optional(t.Union([t.String(), t.Null()])),
  OriginalSourceUrl: t.Optional(t.Union([t.String(), t.Null()])),
  PlayerID: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  PlayerID2: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  Source: t.Optional(t.Union([t.String(), t.Null()])),
  Team: t.Optional(t.Union([t.String(), t.Null()])),
  Team2: t.Optional(t.Union([t.String(), t.Null()])),
  TeamID: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  TeamID2: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  TermsOfUse: t.Optional(t.Union([t.String(), t.Null()])),
  TimeAgo: t.Optional(t.Union([t.String(), t.Null()])),
  Title: t.Optional(t.Union([t.String(), t.Null()])),
  Updated: t.Optional(t.Union([t.String(), t.Null()])),
  Url: t.Optional(t.Union([t.String(), t.Null()])),
})
