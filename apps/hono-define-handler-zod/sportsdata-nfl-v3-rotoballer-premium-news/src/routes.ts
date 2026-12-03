import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NewsSchema = z.object({
  Author: z.string().nullable().exactOptional(),
  Categories: z.string().nullable().exactOptional(),
  Content: z.string().nullable().exactOptional(),
  NewsID: z.int().exactOptional(),
  OriginalSource: z.string().nullable().exactOptional(),
  OriginalSourceUrl: z.string().nullable().exactOptional(),
  PlayerID: z.int().nullable().exactOptional(),
  PlayerID2: z.int().nullable().exactOptional(),
  Source: z.string().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  Team2: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  TeamID2: z.int().nullable().exactOptional(),
  TermsOfUse: z.string().nullable().exactOptional(),
  TimeAgo: z.string().nullable().exactOptional(),
  Title: z.string().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  Url: z.string().nullable().exactOptional(),
})

export type News = z.infer<typeof NewsSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatRotoBallerPremiumNewsHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(NewsSchema),
})

export const getFormatRotoBallerPremiumNewsByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
  response: z.array(NewsSchema),
})

export const getFormatRotoBallerPremiumNewsByPlayerIDPlayeridHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }),
  response: z.array(NewsSchema),
})

export const getFormatRotoBallerPremiumNewsByTeamTeamHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), team: z.string() }),
  response: z.array(NewsSchema),
})
