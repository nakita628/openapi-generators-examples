import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, ListDescriptionSchema } from '../components'

export const listsHandler = new Hono().get(
  '/lists/',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                listDescriptions: z
                  .object({
                    basic: ListDescriptionSchema.exactOptional(),
                    bestOf: ListDescriptionSchema.exactOptional(),
                    chineseTraditional: ListDescriptionSchema.exactOptional(),
                    default: ListDescriptionSchema.exactOptional(),
                    french: ListDescriptionSchema.exactOptional(),
                    html: ListDescriptionSchema.exactOptional(),
                    japaneseTraditional: ListDescriptionSchema.exactOptional(),
                    leCorbusier: ListDescriptionSchema.exactOptional(),
                    nbsIscc: ListDescriptionSchema.exactOptional(),
                    ntc: ListDescriptionSchema.exactOptional(),
                    osxcrayons: ListDescriptionSchema.exactOptional(),
                    ral: ListDescriptionSchema.exactOptional(),
                    ridgway: ListDescriptionSchema.exactOptional(),
                    risograph: ListDescriptionSchema.exactOptional(),
                    sanzoWadaI: ListDescriptionSchema.exactOptional(),
                    thesaurus: ListDescriptionSchema.exactOptional(),
                    werner: ListDescriptionSchema.exactOptional(),
                    wikipedia: ListDescriptionSchema.exactOptional(),
                    windows: ListDescriptionSchema.exactOptional(),
                    x11: ListDescriptionSchema.exactOptional(),
                    xkcd: ListDescriptionSchema.exactOptional(),
                  })
                  .exactOptional(),
                localAvailableColorNameLists: z.array(z.string()).exactOptional(),
              }),
            ),
          },
        },
        description: 'OK',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'NOT FOUND',
      },
    },
    summary: 'Get all colors of the default color name list',
  }),
  (c) => { throw new Error('Not implemented') },
)
