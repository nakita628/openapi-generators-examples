import { Elysia, t } from 'elysia'
import { AchmeainsurancecontractsModel } from './model'

export const achmeainsurancecontracts = new Elysia()
  .get('/achmeainsurancecontracts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AchmeainsurancecontractsModel.GetAchmeaInsuranceContractsByUserIdQuery,
    headers: AchmeainsurancecontractsModel.GetAchmeaInsuranceContractsByUserIdHeaders,
    response: {
      200: t.Void(),
      400: AchmeainsurancecontractsModel.GetAchmeaInsuranceContractsByUserIdResponse400,
      401: AchmeainsurancecontractsModel.GetAchmeaInsuranceContractsByUserIdResponse401,
      403: AchmeainsurancecontractsModel.GetAchmeaInsuranceContractsByUserIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Achmea'],
      summary: 'list of insurance contracts',
      description:
        '__Activity name :__ GetAchmeaInsuranceContractsByUserId\nGet a list of all Achmea insurance contracts accessible to the current user\n',
      operationId: 'GetAchmeaInsuranceContractsByUserId',
    },
  })
  .get(
    '/achmeainsurancecontracts/:achmeaInsuranceContractId/insuredwagecalculationpercentages',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: AchmeainsurancecontractsModel.GetWagePercentagesByAchmeaInsuranceContractIdParams,
      query: AchmeainsurancecontractsModel.GetWagePercentagesByAchmeaInsuranceContractIdQuery,
      headers: AchmeainsurancecontractsModel.GetWagePercentagesByAchmeaInsuranceContractIdHeaders,
      response: {
        200: t.Void(),
        400: AchmeainsurancecontractsModel.GetWagePercentagesByAchmeaInsuranceContractIdResponse400,
        401: AchmeainsurancecontractsModel.GetWagePercentagesByAchmeaInsuranceContractIdResponse401,
        403: AchmeainsurancecontractsModel.GetWagePercentagesByAchmeaInsuranceContractIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Achmea'],
        summary: 'list of wage percentages for an insurance contract',
        description:
          '__Activity name :__ GetWagePercentagesByAchmeaInsuranceContractId\n\nGet a list of all wage percentages (year-end bonus and holiday allowance percentages) for an Achmea insurance contract.\n',
        operationId: 'GetWagePercentagesByAchmeaInsuranceContractId',
      },
    },
  )
