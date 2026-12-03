import { Elysia } from 'elysia'
import { PreflightModel } from './model'

export const preflight = new Elysia().put(
  '/preflight/autocheckin/:ticketnumber',
  ({ params, query, headers }) => { throw new Error('Not implemented') },
  {
    params: PreflightModel.AutoCheckInParams,
    query: PreflightModel.AutoCheckInQuery,
    headers: PreflightModel.AutoCheckInHeaders,
    response: { 200: PreflightModel.AutoCheckInResponse200 },
    detail: {
      tags: ['Preflight'],
      summary: 'Auto Check-In',
      description:
        'Trigger an automatic check-in given a ticket number. This service is only accessible for LH privileged partners',
      operationId: 'Auto Check-In',
      security: [{ auth: [] }],
    },
  },
)
