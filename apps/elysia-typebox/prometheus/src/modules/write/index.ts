import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { WriteModel } from './model'

export const write = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/write', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['remote'],
      summary: 'Remote write endpoint',
      description:
        'Prometheus remote write endpoint for sending metrics. Accepts Protocol Buffer encoded write requests.',
      operationId: 'remoteWrite',
    },
  })
