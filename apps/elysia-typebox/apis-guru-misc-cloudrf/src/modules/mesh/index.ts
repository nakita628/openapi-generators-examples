import { Elysia, t } from 'elysia'
import { MeshModel } from './model'

export const mesh = new Elysia().get('/mesh', ({ query }) => { throw new Error('Not implemented') }, {
  query: MeshModel.meshQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Analyse'],
    summary: 'Merge sites into a super layer.',
    description:
      "A merge of 'area' calculations for a network to create a single super layer. Stronger signals are promoted over weaker ones. The same colour key must be used.",
    operationId: 'mesh',
    security: [{ ApiKeyAuth: [] }],
  },
})
