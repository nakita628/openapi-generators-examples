import { Elysia, t } from 'elysia'
import { EcSchema } from '../../components/schemas'
import { EcModel } from './model'

export const ec = new Elysia()
  .model({ Ec: EcSchema })
  .get('/ec', ({ query }) => { throw new Error('Not implemented') }, {
    query: EcModel.getEcQuery,
    response: { 200: 'Ec', 400: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: [],
      summary:
        'The entropy calculator - alias ec -, analyzes a password and calculates its entropy.\n\nEntropy calculator requests are billed.\n',
      operationId: 'getEc',
    },
  })
