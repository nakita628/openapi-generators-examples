import { Hono } from 'hono'
import {
  getAchmeainsurancecontractsHandler,
  getAchmeainsurancecontractsAchmeaInsuranceContractIdInsuredwagecalculationpercentagesHandler,
} from '../routes'

export const achmeainsurancecontractsHandler = new Hono()
  .get(
    '/achmeainsurancecontracts',
    getAchmeainsurancecontractsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/achmeainsurancecontracts/:achmeaInsuranceContractId/insuredwagecalculationpercentages',
    getAchmeainsurancecontractsAchmeaInsuranceContractIdInsuredwagecalculationpercentagesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
