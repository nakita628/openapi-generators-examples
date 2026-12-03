import { Elysia } from 'elysia'
import {
  AdditionalLevelsSchema,
  CaseSearchResultSchema,
  CaseStatusSchema,
  CaseTypeSchema,
  CourtSchema,
  CourtLocationSchema,
  ExceptionSchema,
  MatchedObjectSchema,
  PACERCaseSearchContentSchema,
  PACERCaseSearchResultsSchema,
  PACERPartySearchContentSchema,
  PACERPartySearchResultsSchema,
  PACERSearchPageInfoSchema,
  PACERSearchReceiptSchema,
  PCLCaseSchema,
  PCLPartySchema,
} from '../../components/schemas'
import { PacercaselocatorModel } from './model'

export const pacercaselocator = new Elysia()
  .model({
    AdditionalLevels: AdditionalLevelsSchema,
    CaseSearchResult: CaseSearchResultSchema,
    CaseStatus: CaseStatusSchema,
    CaseType: CaseTypeSchema,
    Court: CourtSchema,
    CourtLocation: CourtLocationSchema,
    Exception: ExceptionSchema,
    MatchedObject: MatchedObjectSchema,
    PACERCaseSearchContent: PACERCaseSearchContentSchema,
    PACERCaseSearchResults: PACERCaseSearchResultsSchema,
    PACERPartySearchContent: PACERPartySearchContentSchema,
    PACERPartySearchResults: PACERPartySearchResultsSchema,
    PACERSearchPageInfo: PACERSearchPageInfoSchema,
    PACERSearchReceipt: PACERSearchReceiptSchema,
    PCLCase: PCLCaseSchema,
    PCLParty: PCLPartySchema,
  })
  .get('/pacerCaseLocator/caseSearch/allCourts', ({ query }) => { throw new Error('Not implemented') }, {
    query: PacercaselocatorModel.AllCourtsPacerCaseLocatorCaseSearchQuery,
    response: { 200: 'PCLCase', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER API'],
      summary: 'PACER Case Locator Search API for All Courts.',
      description: 'PACER Case Locator Case Search API for All Courts.',
      operationId: 'AllCourtsPacerCaseLocatorCaseSearch',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/pacerCaseLocator/caseSearch/appealCourts', ({ query }) => { throw new Error('Not implemented') }, {
    query: PacercaselocatorModel.AppealCourtsPacerCaseLocatorCaseSearchQuery,
    response: { 200: 'PCLCase', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER API'],
      summary: 'PACER Case Locator Search API for All Courts.',
      description: 'PACER Case Locator Case Search API for Appeal Courts.',
      operationId: 'AppealCourtsPacerCaseLocatorCaseSearch',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/pacerCaseLocator/caseSearch/bankruptcyCourts', ({ query }) => { throw new Error('Not implemented') }, {
    query: PacercaselocatorModel.BankruptcyCourtsPacerCaseLocatorCaseSearchQuery,
    response: { 200: 'PCLCase', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER API'],
      summary: 'PACER Case Locator Search API for Bankruptcy Courts.',
      description: 'PACER Case Locator Case Search API for Bankruptcy Courts.',
      operationId: 'BankruptcyCourtsPacerCaseLocatorCaseSearch',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/pacerCaseLocator/caseSearch/civilCourts', ({ query }) => { throw new Error('Not implemented') }, {
    query: PacercaselocatorModel.CivilCourtsPacerCaseLocatorCaseSearchQuery,
    response: { 200: 'PCLCase', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER API'],
      summary: 'PACER Case Locator Search API for All Courts.',
      description: 'PACER Case Locator Case Search API for Civil Courts.',
      operationId: 'CivilCourtsPacerCaseLocatorCaseSearch',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/pacerCaseLocator/caseSearch/criminalCourts', ({ query }) => { throw new Error('Not implemented') }, {
    query: PacercaselocatorModel.CriminalCourtsPacerCaseLocatorCaseSearchQuery,
    response: { 200: 'PCLCase', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER API'],
      summary: 'PACER Case Locator Search API for All Courts.',
      description: 'PACER Case Locator Case Search API for Criminal Courts.',
      operationId: 'CriminalCourtsPacerCaseLocatorCaseSearch',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/pacerCaseLocator/caseSearch/multiDistrictCourts', ({ query }) => { throw new Error('Not implemented') }, {
    query: PacercaselocatorModel.MultiDistrictCourtsPacerCaseLocatorCaseSearchQuery,
    response: { 200: 'PCLCase', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER API'],
      summary: 'PACER Case Locator Search API for All Courts.',
      description: 'PACER Case Locator Case Search API for MultiDistrict Courts.',
      operationId: 'MultiDistrictCourtsPacerCaseLocatorCaseSearch',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/pacerCaseLocator/partySearch/allCourts', ({ query }) => { throw new Error('Not implemented') }, {
    query: PacercaselocatorModel.AllCourtsPacerCaseLocatorPartySearchQuery,
    response: { 200: 'PCLParty', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER API'],
      summary: 'PACER Case Locator Search API for All Courts.',
      description: 'PACER Case Locator Search API for All Courts.',
      operationId: 'AllCourtsPacerCaseLocatorPartySearch',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/pacerCaseLocator/partySearch/appealCourts', ({ query }) => { throw new Error('Not implemented') }, {
    query: PacercaselocatorModel.AppealCourtsPacerCaseLocatorPartySearchQuery,
    response: { 200: 'PCLParty', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER API'],
      summary: 'PACER Case Locator Search API for All Courts.',
      description: 'PACER Case Locator Party Search API for Appeal Courts.',
      operationId: 'AppealCourtsPacerCaseLocatorPartySearch',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/pacerCaseLocator/partySearch/bankruptcyCourts', ({ query }) => { throw new Error('Not implemented') }, {
    query: PacercaselocatorModel.BankruptcyCourtsPacerCaseLocatorPartySearchQuery,
    response: { 200: 'PCLParty', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER API'],
      summary: 'PACER Case Locator Search API for All Courts.',
      description: 'PACER Case Locator Party Search API for Bankruptcy Courts.',
      operationId: 'BankruptcyCourtsPacerCaseLocatorPartySearch',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/pacerCaseLocator/partySearch/civilCourts', ({ query }) => { throw new Error('Not implemented') }, {
    query: PacercaselocatorModel.CivilCourtsPacerCaseLocatorPartySearchQuery,
    response: { 200: 'PCLParty', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER API'],
      summary: 'PACER Case Locator Search API for All Courts.',
      description: 'PACER Case Locator Party Search API for Civil Courts.',
      operationId: 'CivilCourtsPacerCaseLocatorPartySearch',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/pacerCaseLocator/partySearch/criminalCourts', ({ query }) => { throw new Error('Not implemented') }, {
    query: PacercaselocatorModel.CriminalCourtsPacerCaseLocatorPartySearchQuery,
    response: { 200: 'PCLParty', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER API'],
      summary: 'PACER Case Locator Search API for All Courts.',
      description: 'PACER Case Locator Party Search API for Criminal Courts.',
      operationId: 'CriminalCourtsPacerCaseLocatorPartySearch',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/pacerCaseLocator/partySearch/multiDistrictCourts', ({ query }) => { throw new Error('Not implemented') }, {
    query: PacercaselocatorModel.MultiDistrictCourtsPacerCaseLocatorPartySearchQuery,
    response: { 200: 'PCLParty', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER API'],
      summary: 'PACER Case Locator Search API for All Courts.',
      description: 'PACER Case Locator Party Search API for MultiDistrict Courts.',
      operationId: 'MultiDistrictCourtsPacerCaseLocatorPartySearch',
      security: [{ bearerAuth: [] }],
    },
  })
