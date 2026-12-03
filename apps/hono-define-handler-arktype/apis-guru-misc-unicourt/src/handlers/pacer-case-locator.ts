import { Hono } from 'hono'
import {
  getPacerCaseLocatorCaseSearchAllCourtsHandler,
  getPacerCaseLocatorCaseSearchAppealCourtsHandler,
  getPacerCaseLocatorCaseSearchBankruptcyCourtsHandler,
  getPacerCaseLocatorCaseSearchCivilCourtsHandler,
  getPacerCaseLocatorCaseSearchCriminalCourtsHandler,
  getPacerCaseLocatorCaseSearchMultiDistrictCourtsHandler,
  getPacerCaseLocatorPartySearchAllCourtsHandler,
  getPacerCaseLocatorPartySearchAppealCourtsHandler,
  getPacerCaseLocatorPartySearchBankruptcyCourtsHandler,
  getPacerCaseLocatorPartySearchCivilCourtsHandler,
  getPacerCaseLocatorPartySearchCriminalCourtsHandler,
  getPacerCaseLocatorPartySearchMultiDistrictCourtsHandler,
} from '../routes'

export const pacerCaseLocatorHandler = new Hono()
  .get(
    '/pacerCaseLocator/caseSearch/allCourts',
    getPacerCaseLocatorCaseSearchAllCourtsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pacerCaseLocator/caseSearch/appealCourts',
    getPacerCaseLocatorCaseSearchAppealCourtsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pacerCaseLocator/caseSearch/bankruptcyCourts',
    getPacerCaseLocatorCaseSearchBankruptcyCourtsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pacerCaseLocator/caseSearch/civilCourts',
    getPacerCaseLocatorCaseSearchCivilCourtsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pacerCaseLocator/caseSearch/criminalCourts',
    getPacerCaseLocatorCaseSearchCriminalCourtsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pacerCaseLocator/caseSearch/multiDistrictCourts',
    getPacerCaseLocatorCaseSearchMultiDistrictCourtsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pacerCaseLocator/partySearch/allCourts',
    getPacerCaseLocatorPartySearchAllCourtsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pacerCaseLocator/partySearch/appealCourts',
    getPacerCaseLocatorPartySearchAppealCourtsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pacerCaseLocator/partySearch/bankruptcyCourts',
    getPacerCaseLocatorPartySearchBankruptcyCourtsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pacerCaseLocator/partySearch/civilCourts',
    getPacerCaseLocatorPartySearchCivilCourtsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pacerCaseLocator/partySearch/criminalCourts',
    getPacerCaseLocatorPartySearchCriminalCourtsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pacerCaseLocator/partySearch/multiDistrictCourts',
    getPacerCaseLocatorPartySearchMultiDistrictCourtsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
