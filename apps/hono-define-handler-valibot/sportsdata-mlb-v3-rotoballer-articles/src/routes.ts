import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PlayerInfoSchema = v.partial(
  v.object({
    Name: v.nullable(v.string()),
    PlayerID: v.pipe(v.number(), v.integer()),
    Position: v.nullable(v.string()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type PlayerInfo = v.InferOutput<typeof PlayerInfoSchema>

export const ArticleSchema = v.partial(
  v.object({
    ArticleID: v.pipe(v.number(), v.integer()),
    Author: v.nullable(v.string()),
    Content: v.nullable(v.string()),
    Players: v.array(PlayerInfoSchema),
    Source: v.nullable(v.string()),
    TermsOfUse: v.nullable(v.string()),
    Title: v.nullable(v.string()),
    Updated: v.nullable(v.string()),
    Url: v.nullable(v.string()),
  }),
)

export type Article = v.InferOutput<typeof ArticleSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatRotoBallerArticlesHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(ArticleSchema),
})

export const getFormatRotoBallerArticlesByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }),
  response: v.array(ArticleSchema),
})

export const getFormatRotoBallerArticlesByPlayerIDPlayeridHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
  response: v.array(ArticleSchema),
})
