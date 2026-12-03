import { Elysia } from 'elysia'
import {
  AddressSchema,
  AssociatedNormAttorneySchema,
  AssociatedNormAttorneyResponseSchema,
  AssociatedNormJudgeSchema,
  AssociatedNormJudgeResponseSchema,
  AssociatedNormLawFirmSchema,
  AssociatedNormLawFirmResponseSchema,
  AssociatedSoSPersonSchema,
  BarRecordPreviewSchema,
  CaseAnalyticsAPISchema,
  CaseCountAnalyticsByNormPartySchema,
  CaseCountAnalyticsByNormPartyResponseSchema,
  CaseTimelineSchema,
  ContactSchema,
  EmailSchema,
  ExceptionSchema,
  NormCorporateGroupSchema,
  NormOrganizationSchema,
  NormPartySchema,
  PartyAnalyticsAPISchema,
  PhoneSchema,
  RelatedNormPartySchema,
  SOSAssociatedNormOrganizationSchema,
  SOSDataSchema,
  SOSDataPreviewSchema,
  SOSNameChangeSchema,
} from '../../components/schemas'
import { NormpartyModel } from './model'

export const normparty = new Elysia()
  .model({
    Address: AddressSchema,
    AssociatedNormAttorney: AssociatedNormAttorneySchema,
    AssociatedNormAttorneyResponse: AssociatedNormAttorneyResponseSchema,
    AssociatedNormJudge: AssociatedNormJudgeSchema,
    AssociatedNormJudgeResponse: AssociatedNormJudgeResponseSchema,
    AssociatedNormLawFirm: AssociatedNormLawFirmSchema,
    AssociatedNormLawFirmResponse: AssociatedNormLawFirmResponseSchema,
    AssociatedSoSPerson: AssociatedSoSPersonSchema,
    BarRecordPreview: BarRecordPreviewSchema,
    CaseAnalyticsAPI: CaseAnalyticsAPISchema,
    CaseCountAnalyticsByNormParty: CaseCountAnalyticsByNormPartySchema,
    CaseCountAnalyticsByNormPartyResponse: CaseCountAnalyticsByNormPartyResponseSchema,
    CaseTimeline: CaseTimelineSchema,
    Contact: ContactSchema,
    Email: EmailSchema,
    Exception: ExceptionSchema,
    NormCorporateGroup: NormCorporateGroupSchema,
    NormOrganization: NormOrganizationSchema,
    NormParty: NormPartySchema,
    PartyAnalyticsAPI: PartyAnalyticsAPISchema,
    Phone: PhoneSchema,
    RelatedNormParty: RelatedNormPartySchema,
    SOSAssociatedNormOrganization: SOSAssociatedNormOrganizationSchema,
    SOSData: SOSDataSchema,
    SOSDataPreview: SOSDataPreviewSchema,
    SOSNameChange: SOSNameChangeSchema,
  })
  .get('/normParty/:normPartyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NormpartyModel.getNormPartyByIdParams,
    response: { 200: 'NormParty', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Party Analytics API'],
      summary: 'Norm Party Details.',
      description: 'The Party Details API allows you to look up Parties by normPartyId.\n',
      operationId: 'getNormPartyById',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/normParty/:normPartyId/associatedNormAttorneys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NormpartyModel.getNormAttorneysAssociatedWithNormPartyParams,
    query: NormpartyModel.getNormAttorneysAssociatedWithNormPartyQuery,
    response: {
      200: 'AssociatedNormAttorneyResponse',
      400: 'Exception',
      404: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Party Analytics API'],
      summary: 'Attorneys that represented the Party.',
      description:
        'Returns a list of  Attorneys the Party has been represented by.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTqrgr5iFOXfIBmk")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all attorneys associated with Party with norm id NORGrPmQyLdx9NGHcT of all cases with case type id CTYPATMYyaJekdgj2c and  case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormAttorneysAssociatedWithNormParty',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/normParty/:normPartyId/associatedNormJudges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NormpartyModel.getNormJudgesAssociatedWithNormPartyParams,
    query: NormpartyModel.getNormJudgesAssociatedWithNormPartyQuery,
    response: {
      200: 'AssociatedNormJudgeResponse',
      400: 'Exception',
      404: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Party Analytics API'],
      summary: 'Judges Faced By the Party.',
      description:
        'Returns a list of Judges the party has faced.\n<br><br>\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTqrgr5iFOXfIBmk")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all judges associated with Party with norm id NORGrPmQyLdx9NGHcT of all cases with case type id CTYPATMYyaJekdgj2c and  case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormJudgesAssociatedWithNormParty',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/normParty/:normPartyId/associatedNormLawFirms', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NormpartyModel.getNormLawFirmsAssociatedWithNormPartyParams,
    query: NormpartyModel.getNormLawFirmsAssociatedWithNormPartyQuery,
    response: {
      200: 'AssociatedNormLawFirmResponse',
      400: 'Exception',
      404: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Party Analytics API'],
      summary: 'Law Firms that represented the Party.',
      description:
        'Returns a list of Law Firms the Party has been represented by.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTqrgr5iFOXfIBmk")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **caseFiledDate** | Single Allowed |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all lawfirms associated with Party with norm id NORGrPmQyLdx9NGHcT of all cases with case type id CTYPATMYyaJekdgj2c and  case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n',
      operationId: 'getNormLawFirmsAssociatedWithNormParty',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/normParty/:normPartyId/caseCountAnalyticsByOpposingNormParty', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NormpartyModel.getCaseCountAnalyticsByOpposingNormPartyForANormPartyParams,
    query: NormpartyModel.getCaseCountAnalyticsByOpposingNormPartyForANormPartyQuery,
    response: {
      200: 'CaseCountAnalyticsByNormPartyResponse',
      400: 'Exception',
      404: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Case Analytics API'],
      summary: 'Case Count Analytics by Opposing Norm Party.',
      description:
        'Returns Case Analytics by Opposing Norm Party.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **normAttorneyId** | Single Allowed  |Find Analytics for a particular norm Attorney Object. | **normAttorneyId:"NATYfwmXwRHS279WPY"** |\n| **normLawFirmId** | Single Allowed |Find Analytics for a particular Norm LawFirm Object. | **normLawFirmId:"NORGrPmQyLdx9NGHcT"** |\n| **normJudgeId** | Single Allowed  |Find Analytics for a particular Judge Object. | **normJudgeId:"NJUDT7jCZyFNeLGpRq"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get case count grouped by norm party with norm id NORGrPmQyLdx9NGHcT of all cases with case type id CTYPATMYyaJekdgj2c and filed between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n',
      operationId: 'getCaseCountAnalyticsByOpposingNormPartyForANormParty',
      security: [{ bearerAuth: [] }],
    },
  })
