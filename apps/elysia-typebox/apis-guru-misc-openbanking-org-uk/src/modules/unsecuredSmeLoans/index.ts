import { Elysia, t } from 'elysia'
import { UnsecuredSmeLoansModel } from './model'

export const unsecuredSmeLoans = new Elysia()
  .get('/unsecured-sme-loans', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UnsecuredSmeLoansModel.getUnsecuredSmeLoansHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      408: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['SME'],
      description: 'Gets a list of all `Unsercured SME Lending` objects.',
      operationId: 'getUnsecuredSmeLoans',
    },
  })
  .head('/unsecured-sme-loans', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UnsecuredSmeLoansModel.headUnsecuredSmeLoansHeaders,
    response: { default: t.Void() },
    detail: {
      tags: ['SME'],
      description: 'Gets header information on the current set of `Unsercured SME Lending` data',
      operationId: 'headUnsecuredSmeLoans',
    },
  })
