import * as v from 'valibot'

export const PlayerInfoSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.nullable(v.string()),
      PlayerID: v.pipe(v.number(), v.integer()),
      Position: v.nullable(v.string()),
      Team: v.nullable(v.string()),
      TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'PlayerInfo' }),
)

export type PlayerInfo = v.InferOutput<typeof PlayerInfoSchema>

export const ArticleSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Article' }),
)

export type Article = v.InferOutput<typeof ArticleSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
