import * as z from 'zod'

export const PlayerInfoSchema = z
  .object({
    Name: z.string().nullable().exactOptional(),
    PlayerID: z.int().exactOptional(),
    Position: z.string().nullable().exactOptional(),
    Team: z.string().nullable().exactOptional(),
    TeamID: z.int().nullable().exactOptional(),
  })
  .meta({ ref: 'PlayerInfo' })

export type PlayerInfo = z.infer<typeof PlayerInfoSchema>

export const ArticleSchema = z
  .object({
    ArticleID: z.int().exactOptional(),
    Author: z.string().nullable().exactOptional(),
    Content: z.string().nullable().exactOptional(),
    Players: z.array(PlayerInfoSchema).exactOptional(),
    Source: z.string().nullable().exactOptional(),
    TermsOfUse: z.string().nullable().exactOptional(),
    Title: z.string().nullable().exactOptional(),
    Updated: z.string().nullable().exactOptional(),
    Url: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Article' })

export type Article = z.infer<typeof ArticleSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
