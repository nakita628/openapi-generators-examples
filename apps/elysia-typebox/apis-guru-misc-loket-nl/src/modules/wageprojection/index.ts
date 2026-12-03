import { Elysia, t } from 'elysia'
import { WageprojectionModel } from './model'

export const wageprojection = new Elysia()
  .get('/wageprojection/cladata/:collectiveLaborAgreementId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: WageprojectionModel.GetClaDataForWageProjectionByCollectiveLaborAgreementIdParams,
    query: WageprojectionModel.GetClaDataForWageProjectionByCollectiveLaborAgreementIdQuery,
    headers: WageprojectionModel.GetClaDataForWageProjectionByCollectiveLaborAgreementIdHeaders,
    response: {
      200: t.Void(),
      400: WageprojectionModel.GetClaDataForWageProjectionByCollectiveLaborAgreementIdResponse400,
      401: WageprojectionModel.GetClaDataForWageProjectionByCollectiveLaborAgreementIdResponse401,
      403: WageprojectionModel.GetClaDataForWageProjectionByCollectiveLaborAgreementIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Wage projection'],
      summary: 'Wage projection Collective labor agreements defaults',
      description:
        '__Activity name :__ GetClaDataForWageProjectionByCollectiveLaborAgreementId\n\nGet de configuration of a specific Collective labor agreement. This configuration (data) can then be used (as input) to perform a wage calculation or wage projection with.\n',
      operationId: 'GetClaDataForWageProjectionByCollectiveLaborAgreementId',
    },
  })
  .get('/wageprojection/collectivelaboragreements', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WageprojectionModel.GetCollectiveLaborAgreementsByUserIdQuery,
    headers: WageprojectionModel.GetCollectiveLaborAgreementsByUserIdHeaders,
    response: {
      200: t.Void(),
      400: WageprojectionModel.GetCollectiveLaborAgreementsByUserIdResponse400,
      401: WageprojectionModel.GetCollectiveLaborAgreementsByUserIdResponse401,
      403: WageprojectionModel.GetCollectiveLaborAgreementsByUserIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Wage projection'],
      summary: 'List of collective labor agreements (CLA)',
      description:
        '__Activity name :__ GetCollectiveLaborAgreementsByUserId\n\nGet a list of all collective labor agreements (CLA) accessible to the current user\n',
      operationId: 'GetCollectiveLaborAgreementsByUserId',
    },
  })
