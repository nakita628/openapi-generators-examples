import { Hono } from 'hono'
import {
  getCommitteeHandler,
  getCommitteeChamberHandler,
  getCommitteeCongressHandler,
  getCommitteeCongressChamberHandler,
  getCommitteeChamberCommitteeCodeHandler,
  getCommitteeCongressChamberCommitteeCodeHandler,
  getCommitteeChamberCommitteeCodeBillsHandler,
  getCommitteeChamberCommitteeCodeReportsHandler,
  getCommitteeChamberCommitteeCodeNominationsHandler,
  getCommitteeChamberCommitteeCodeHouseCommunicationHandler,
  getCommitteeChamberCommitteeCodeSenateCommunicationHandler,
} from '../routes'

export const committeeHandler = new Hono()
  .get(
    '/committee',
    getCommitteeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:chamber',
    getCommitteeChamberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:congress',
    getCommitteeCongressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:congress/:chamber',
    getCommitteeCongressChamberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:chamber/:committeeCode',
    getCommitteeChamberCommitteeCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:congress/:chamber/:committeeCode',
    getCommitteeCongressChamberCommitteeCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:chamber/:committeeCode/bills',
    getCommitteeChamberCommitteeCodeBillsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:chamber/:committeeCode/reports',
    getCommitteeChamberCommitteeCodeReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:chamber/:committeeCode/nominations',
    getCommitteeChamberCommitteeCodeNominationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:chamber/:committeeCode/house-communication',
    getCommitteeChamberCommitteeCodeHouseCommunicationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:chamber/:committeeCode/senate-communication',
    getCommitteeChamberCommitteeCodeSenateCommunicationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
