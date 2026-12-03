import { t, type UnwrapSchema } from 'elysia'

export const LmModel = {
  getFamilyDetailsQuery: t.Object({ id: t.Optional(t.String({ example: '{family_id}' })) }),
  getFamilyDetailsHeaders: t.Object({
    'ocp-apim-subscription-key': t.Optional(t.String({ example: '{{apiKey}}' })),
  }),
  getFamilyDetailsResponse200: t.Object({
    definition: t.Optional(
      t.String({
        example:
          'a literary technique that introduces a radical change in the direction or expected outcome of the plot in a work of fiction',
      }),
    ),
    description: t.Optional(t.String({ example: 'plot twist' })),
    hypernyms: t.Optional(
      t.Array(t.Array(t.Number({ example: 49398 }), { example: [49398, 1] }), {
        example: [
          [49398, 1],
          [50078, 1],
          [49393, 2],
          [50079, 2],
          [49327, 3],
          [10295, 4],
        ],
      }),
    ),
    permId: t.Optional(t.String({ example: '' })),
    requestId: t.Optional(t.String({ example: 'd67becb4-bf42-4ab8-854d-9442d956e43b' })),
    wikidata: t.Optional(t.String({ example: 'Q1321123' })),
    wordnet30: t.Optional(t.String({ example: '' })),
  }),
} as const

export type LmModel = { [k in keyof typeof LmModel]: UnwrapSchema<(typeof LmModel)[k]> }
