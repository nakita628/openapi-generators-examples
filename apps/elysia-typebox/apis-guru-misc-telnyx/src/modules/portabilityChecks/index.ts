import { Elysia, t } from 'elysia'
import { PortabilityCheckDetailsSchema } from '../../components/schemas'
import { PortabilityChecksModel } from './model'

export const portabilityChecks = new Elysia()
  .model({ PortabilityCheckDetails: PortabilityCheckDetailsSchema })
  .post('/portability_checks', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortabilityChecksModel.postPortabilityCheckBody,
    response: {
      201: PortabilityChecksModel.postPortabilityCheckResponse201,
      401: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Phone Number Porting'],
      summary: 'Run a portability check',
      description: 'Runs a portability check, returning the results immediately.',
      operationId: 'postPortabilityCheck',
    },
  })
