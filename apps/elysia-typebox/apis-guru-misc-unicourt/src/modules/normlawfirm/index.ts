import { Elysia } from 'elysia'
import {
  AddressSchema,
  AssociatedNormAttorneySchema,
  AssociatedNormAttorneyResponseSchema,
  AssociatedNormJudgeSchema,
  AssociatedNormJudgeResponseSchema,
  AssociatedNormPartySchema,
  AssociatedNormPartyResponseSchema,
  AssociatedSoSPersonSchema,
  BarRecordPreviewSchema,
  CaseAnalyticsAPISchema,
  CaseCountAnalyticsByNormLawFirmSchema,
  CaseCountAnalyticsByNormLawFirmResponseSchema,
  CaseTimelineSchema,
  ContactSchema,
  EmailSchema,
  ExceptionSchema,
  LawFirmAnalyticsAPISchema,
  NormCorporateGroupSchema,
  NormLawFirmSchema,
  NormOrganizationSchema,
  PhoneSchema,
  SOSAssociatedNormOrganizationSchema,
  SOSDataSchema,
  SOSDataPreviewSchema,
  SOSNameChangeSchema,
} from '../../components/schemas'
import { NormlawfirmModel } from './model'

export const normlawfirm = new Elysia()
  .model({
    Address: AddressSchema,
    AssociatedNormAttorney: AssociatedNormAttorneySchema,
    AssociatedNormAttorneyResponse: AssociatedNormAttorneyResponseSchema,
    AssociatedNormJudge: AssociatedNormJudgeSchema,
    AssociatedNormJudgeResponse: AssociatedNormJudgeResponseSchema,
    AssociatedNormParty: AssociatedNormPartySchema,
    AssociatedNormPartyResponse: AssociatedNormPartyResponseSchema,
    AssociatedSoSPerson: AssociatedSoSPersonSchema,
    BarRecordPreview: BarRecordPreviewSchema,
    CaseAnalyticsAPI: CaseAnalyticsAPISchema,
    CaseCountAnalyticsByNormLawFirm: CaseCountAnalyticsByNormLawFirmSchema,
    CaseCountAnalyticsByNormLawFirmResponse: CaseCountAnalyticsByNormLawFirmResponseSchema,
    CaseTimeline: CaseTimelineSchema,
    Contact: ContactSchema,
    Email: EmailSchema,
    Exception: ExceptionSchema,
    LawFirmAnalyticsAPI: LawFirmAnalyticsAPISchema,
    NormCorporateGroup: NormCorporateGroupSchema,
    NormLawFirm: NormLawFirmSchema,
    NormOrganization: NormOrganizationSchema,
    Phone: PhoneSchema,
    SOSAssociatedNormOrganization: SOSAssociatedNormOrganizationSchema,
    SOSData: SOSDataSchema,
    SOSDataPreview: SOSDataPreviewSchema,
    SOSNameChange: SOSNameChangeSchema,
  })
  .get('/normLawFirm/:normLawFirmId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NormlawfirmModel.getNormLawFirmByIdParams,
    response: { 200: 'NormLawFirm', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Law Firm Analytics API'],
      summary: 'Norm LawFirm Details.',
      description: 'The Law Firm API allows you to look up Law Firms by normLawFirmId.\n',
      operationId: 'getNormLawFirmById',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/normLawFirm/:normLawFirmId/associatedNormAttorneys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NormlawfirmModel.getNormAttorneysAssociatedWithNormLawFirmParams,
    query: NormlawfirmModel.getNormAttorneysAssociatedWithNormLawFirmQuery,
    response: {
      200: 'AssociatedNormAttorneyResponse',
      400: 'Exception',
      404: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Law Firm Analytics API'],
      summary: 'Attorneys working for the Law Firm.',
      description:
        'Returns a list of Attorneys associated to a Law Firm.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed  |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed  |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed  |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId**  | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed  |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed  |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed  |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed  |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **caseFiledDate**  | Single Allowed |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo**  | Multiple Ids Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>        \n## Example Query\nQuery to get all attorneys associated with LawFirm with norm id NORGrPmQyLdx9NGHcT of all cases with case type id CTYPATMYyaJekdgj2c and  case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormAttorneysAssociatedWithNormLawFirm',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/normLawFirm/:normLawFirmId/associatedNormJudges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NormlawfirmModel.getNormJudgesAssociatedWithNormLawFirmParams,
    query: NormlawfirmModel.getNormJudgesAssociatedWithNormLawFirmQuery,
    response: {
      200: 'AssociatedNormJudgeResponse',
      400: 'Exception',
      404: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Law Firm Analytics API'],
      summary: 'Judges Faced By the Law Firm.',
      description:
        'Returns list of Judges faced by the Law Firm.\n<br><br>\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed  |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed  |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed  |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed  |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed  |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **caseFiledDate** | Single Allowed   |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple Ids Allowed  |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all judges associated with LawFirm with norm id NORGrPmQyLdx9NGHcT of all cases with case type id CTYPATMYyaJekdgj2c and  case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormJudgesAssociatedWithNormLawFirm',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/normLawFirm/:normLawFirmId/associatedNormParties', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NormlawfirmModel.getNormPartiesAssociatedWithNormLawFirmParams,
    query: NormlawfirmModel.getNormPartiesAssociatedWithNormLawFirmQuery,
    response: {
      200: 'AssociatedNormPartyResponse',
      400: 'Exception',
      404: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Law Firm Analytics API'],
      summary: 'Parties Represented by the Law Firm.',
      description:
        'Returns list of Parties represented by the Law Firm.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all parties associated with LawFirm with norm id NORGrPmQyLdx9NGHcT of all cases with case type id CTYPATMYyaJekdgj2c and  case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormPartiesAssociatedWithNormLawFirm',
      security: [{ bearerAuth: [] }],
    },
  })
  .get(
    '/normLawFirm/:normLawFirmId/caseCountAnalyticsByOpposingNormLawFirm',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: NormlawfirmModel.getCaseCountAnalyticsByOpposingNormLawFirmForANormLawFirmParams,
      query: NormlawfirmModel.getCaseCountAnalyticsByOpposingNormLawFirmForANormLawFirmQuery,
      response: {
        200: 'CaseCountAnalyticsByNormLawFirmResponse',
        400: 'Exception',
        404: 'Exception',
        500: 'Exception',
      },
      detail: {
        tags: ['Case Analytics API'],
        summary: 'Case Count Analytics by Opposing Norm Law Firm.',
        description:
          'Returns Case Analytics by Norm Law Firm.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **normAttorneyId** | Single Allowed  |Find Analytics for a particular norm Attorney Object. | **normAttorneyId:"NATYfwmXwRHS279WPY"** |\n| **normPartyId** | Single Allowed |Find Analytics for a particular Party Object. | **normPartyId:"NORGrPmQyLdx9NGHcT"** |\n| **normJudgeId** | Single Allowed  |Find Analytics for a particular Judge Object. | **normJudgeId:"NJUDT7jCZyFNeLGpRq"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get case count grouped by norm lawfirm with norm id NORGrPmQyLdx9NGHcT of all cases with case type id CTYPATMYyaJekdgj2c and filed between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n',
        operationId: 'getCaseCountAnalyticsByOpposingNormLawFirmForANormLawFirm',
        security: [{ bearerAuth: [] }],
      },
    },
  )
