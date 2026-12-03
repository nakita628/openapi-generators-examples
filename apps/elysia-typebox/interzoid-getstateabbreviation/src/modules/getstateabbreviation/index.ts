import { Elysia, t } from 'elysia'
import { GetstateabbreviationModel } from './model'

export const getstateabbreviation = new Elysia().get('/getstateabbreviation', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetstateabbreviationModel.getstateabbreviationQuery,
  response: {
    200: GetstateabbreviationModel.getstateabbreviationResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['State Data Standardization'],
    summary: 'Gets a two-letter abbreviation for a state or province name data',
    description:
      'Gets a two-letter abbreviation for a state or province given a permutation of state or province data.',
    operationId: 'getstateabbreviation',
  },
})
