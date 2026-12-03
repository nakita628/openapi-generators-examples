import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { ReadModel } from './model'

export const read = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/read', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['remote'],
      summary: 'Remote read endpoint',
      description:
        'Prometheus remote read endpoint for federated queries. Accepts and returns Protocol Buffer encoded data.',
      operationId: 'remoteRead',
    },
  })
