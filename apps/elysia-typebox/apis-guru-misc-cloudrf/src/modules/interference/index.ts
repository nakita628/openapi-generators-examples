import { Elysia, t } from 'elysia'
import { InterferenceModel } from './model'

export const interference = new Elysia().get('/interference', ({ query }) => { throw new Error('Not implemented') }, {
  query: InterferenceModel.interferenceQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Analyse'],
    summary: 'Find the best server for overlapping coverage',
    description:
      'Merge and analyse sites within a network channel to determine the best server at a given location. Each site will be dynamically allocated a monochrome colour from a palette and the strongest signal promoted at a given location.',
    operationId: 'interference',
    security: [{ ApiKeyAuth: [] }],
  },
})
