import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, ListDescriptionSchema } from '../components'

export const listsHandler = new Hono().get(
  '/lists/',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'listDescriptions?': type({
                  'basic?': ListDescriptionSchema,
                  'bestOf?': ListDescriptionSchema,
                  'chineseTraditional?': ListDescriptionSchema,
                  'default?': ListDescriptionSchema,
                  'french?': ListDescriptionSchema,
                  'html?': ListDescriptionSchema,
                  'japaneseTraditional?': ListDescriptionSchema,
                  'leCorbusier?': ListDescriptionSchema,
                  'nbsIscc?': ListDescriptionSchema,
                  'ntc?': ListDescriptionSchema,
                  'osxcrayons?': ListDescriptionSchema,
                  'ral?': ListDescriptionSchema,
                  'ridgway?': ListDescriptionSchema,
                  'risograph?': ListDescriptionSchema,
                  'sanzoWadaI?': ListDescriptionSchema,
                  'thesaurus?': ListDescriptionSchema,
                  'werner?': ListDescriptionSchema,
                  'wikipedia?': ListDescriptionSchema,
                  'windows?': ListDescriptionSchema,
                  'x11?': ListDescriptionSchema,
                  'xkcd?': ListDescriptionSchema,
                }),
                'localAvailableColorNameLists?': 'string[]',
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
