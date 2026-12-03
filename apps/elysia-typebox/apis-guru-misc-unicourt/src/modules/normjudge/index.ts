import { Elysia } from 'elysia'
import {
  AddressSchema,
  AssociatedNormAttorneySchema,
  AssociatedNormAttorneyResponseSchema,
  AssociatedNormLawFirmSchema,
  AssociatedNormLawFirmResponseSchema,
  AssociatedNormPartySchema,
  AssociatedNormPartyResponseSchema,
  BarRecordPreviewSchema,
  CaseAnalyticsAPISchema,
  CaseTimelineSchema,
  ContactSchema,
  EmailSchema,
  ExceptionSchema,
  JudgeAnalyticsAPISchema,
  NormJudgeSchema,
  NormJudgePublicDataSchema,
  PhoneSchema,
  SOSDataPreviewSchema,
  ServiceHistorySchema,
} from '../../components/schemas'
import { NormjudgeModel } from './model'

export const normjudge = new Elysia()
  .model({
    Address: AddressSchema,
    AssociatedNormAttorney: AssociatedNormAttorneySchema,
    AssociatedNormAttorneyResponse: AssociatedNormAttorneyResponseSchema,
    AssociatedNormLawFirm: AssociatedNormLawFirmSchema,
    AssociatedNormLawFirmResponse: AssociatedNormLawFirmResponseSchema,
    AssociatedNormParty: AssociatedNormPartySchema,
    AssociatedNormPartyResponse: AssociatedNormPartyResponseSchema,
    BarRecordPreview: BarRecordPreviewSchema,
    CaseAnalyticsAPI: CaseAnalyticsAPISchema,
    CaseTimeline: CaseTimelineSchema,
    Contact: ContactSchema,
    Email: EmailSchema,
    Exception: ExceptionSchema,
    JudgeAnalyticsAPI: JudgeAnalyticsAPISchema,
    NormJudge: NormJudgeSchema,
    NormJudgePublicData: NormJudgePublicDataSchema,
    Phone: PhoneSchema,
    SOSDataPreview: SOSDataPreviewSchema,
    ServiceHistory: ServiceHistorySchema,
  })
  .get('/normJudge/:normJudgeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NormjudgeModel.getNormJudgeByIdParams,
    response: { 200: 'NormJudge', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Judge Analytics API'],
      summary: 'Norm Judge Details.',
      description: 'The Judge API allows you to look up Judge Details by normJudgeId.\n',
      operationId: 'getNormJudgeById',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/normJudge/:normJudgeId/associatedNormAttorneys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NormjudgeModel.getNormAttorneysAssociatedWithNormJudgeParams,
    query: NormjudgeModel.getNormAttorneysAssociatedWithNormJudgeQuery,
    response: {
      200: 'AssociatedNormAttorneyResponse',
      400: 'Exception',
      404: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Judge Analytics API'],
      summary: 'Attorneys Associated with the Judge.',
      description:
        'Returns a list of attorneys associated with a judge.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtLocationId IN ("COLOOY8WTHDBLL0eWv","COLOItKA5pBVovpQSZ")**|\n| **courtId** | Multiple Ids Allowed  |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed  |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed  |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed  |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed  |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **caseFiledDate** | Single Allowed |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple Ids Allowed  |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all attorneys associated with judge with norm id NJUDT7jCZyFNeLGpRq of all cases with case type id CTYPATMYyaJekdgj2c and case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormAttorneysAssociatedWithNormJudge',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/normJudge/:normJudgeId/associatedNormLawFirms', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NormjudgeModel.getNormLawFirmsAssociatedWithNormJudgeParams,
    query: NormjudgeModel.getNormLawFirmsAssociatedWithNormJudgeQuery,
    response: {
      200: 'AssociatedNormLawFirmResponse',
      400: 'Exception',
      404: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Judge Analytics API'],
      summary: 'Law Firms Associated With the Judge.',
      description:
        'Returns a list of Law Firms a Judge has heard.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtLocationId IN ("COLOOY8WTHDBLL0eWv","COLOItKA5pBVovpQSZ")**|\n| **courtId** | Multiple Ids Allowed  |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed  |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed  |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed  |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed  |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo**  | Multiple Ids Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all Law Firms associated with judge with norm id NJUDT7jCZyFNeLGpRq of all cases with case type id CTYPATMYyaJekdgj2c and case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormLawFirmsAssociatedWithNormJudge',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/normJudge/:normJudgeId/associatedNormParties', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NormjudgeModel.getNormPartiesAssociatedWithNormJudgeParams,
    query: NormjudgeModel.getNormPartiesAssociatedWithNormJudgeQuery,
    response: {
      200: 'AssociatedNormPartyResponse',
      400: 'Exception',
      404: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Judge Analytics API'],
      summary: 'Parties Associated with the Judge.',
      description:
        'Returns a list of Parties A Judge has seen.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtLocationId IN ("COLOOY8WTHDBLL0eWv","COLOItKA5pBVovpQSZ")**|\n| **courtId** | Multiple Ids Allowed  |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed  |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed  |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed  |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed  |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple Ids Allowed  |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all Parties associated with judge with norm id NJUDT7jCZyFNeLGpRq of all cases with case type id CTYPATMYyaJekdgj2c and case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormPartiesAssociatedWithNormJudge',
      security: [{ bearerAuth: [] }],
    },
  })
