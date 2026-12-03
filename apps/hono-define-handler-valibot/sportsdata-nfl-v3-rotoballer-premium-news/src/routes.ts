import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NewsSchema = v.partial(
  v.object({
    Author: v.nullable(v.string()),
    Categories: v.nullable(v.string()),
    Content: v.nullable(v.string()),
    NewsID: v.pipe(v.number(), v.integer()),
    OriginalSource: v.nullable(v.string()),
    OriginalSourceUrl: v.nullable(v.string()),
    PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    PlayerID2: v.nullable(v.pipe(v.number(), v.integer())),
    Source: v.nullable(v.string()),
    Team: v.nullable(v.string()),
    Team2: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    TeamID2: v.nullable(v.pipe(v.number(), v.integer())),
    TermsOfUse: v.nullable(v.string()),
    TimeAgo: v.nullable(v.string()),
    Title: v.nullable(v.string()),
    Updated: v.nullable(v.string()),
    Url: v.nullable(v.string()),
  }),
)

export type News = v.InferOutput<typeof NewsSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatRotoBallerPremiumNewsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(NewsSchema),
})

export const getFormatRotoBallerPremiumNewsByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }),
  response: v.array(NewsSchema),
})

export const getFormatRotoBallerPremiumNewsByPlayerIDPlayeridHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
  response: v.array(NewsSchema),
})

export const getFormatRotoBallerPremiumNewsByTeamTeamHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), team: v.string() }),
  response: v.array(NewsSchema),
})
