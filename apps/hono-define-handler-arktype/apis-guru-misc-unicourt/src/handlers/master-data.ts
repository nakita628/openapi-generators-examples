import { Hono } from 'hono'
import {
  getMasterDataAreaOfLawHandler,
  getMasterDataAreaOfLawAreaOfLawIdHandler,
  getMasterDataAttorneyRepresentationTypeHandler,
  getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdHandler,
  getMasterDataAttorneyTypeHandler,
  getMasterDataAttorneyTypeAttorneyTypeIdHandler,
  getMasterDataCaseClassHandler,
  getMasterDataCaseClassCaseClassIdHandler,
  getMasterDataCaseRelationshipTypeHandler,
  getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdHandler,
  getMasterDataCaseStatusHandler,
  getMasterDataCaseStatusCaseStatusIdHandler,
  getMasterDataCaseStatusGroupHandler,
  getMasterDataCaseStatusGroupCaseStatusGroupIdHandler,
  getMasterDataCaseTypeHandler,
  getMasterDataCaseTypeCaseTypeIdHandler,
  getMasterDataCaseTypeGroupHandler,
  getMasterDataCaseTypeGroupCaseTypeGroupIdHandler,
  getMasterDataCauseOfActionHandler,
  getMasterDataCauseOfActionCauseOfActionIdHandler,
  getMasterDataCauseOfActionAdditionalDataHandler,
  getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdHandler,
  getMasterDataCauseOfActionGroupHandler,
  getMasterDataCauseOfActionGroupCauseOfActionGroupIdHandler,
  getMasterDataChargeHandler,
  getMasterDataChargeChargeIdHandler,
  getMasterDataChargeAdditionalDataHandler,
  getMasterDataChargeAdditionalDataChargeAdditionalDataIdHandler,
  getMasterDataChargeDegreeHandler,
  getMasterDataChargeDegreeChargeDegreeIdHandler,
  getMasterDataChargeGroupHandler,
  getMasterDataChargeGroupChargeGroupIdHandler,
  getMasterDataChargeSeverityHandler,
  getMasterDataChargeSeverityChargeSeverityIdHandler,
  getMasterDataCourtHandler,
  getMasterDataCourtCourtIdHandler,
  getMasterDataCourtCourtIdAppealCourtsHandler,
  getMasterDataCourtCourtIdCourtLocationsHandler,
  getMasterDataCourtCourtIdJurisdictionGeoHandler,
  getMasterDataCourtLocationHandler,
  getMasterDataCourtLocationCourtLocationIdHandler,
  getMasterDataCourtLocationCourtLocationIdCourtsHandler,
  getMasterDataCourtServiceStatusHandler,
  getMasterDataCourtServiceStatusCourtServiceStatusIdHandler,
  getMasterDataCourtSystemHandler,
  getMasterDataCourtSystemCourtSystemIdHandler,
  getMasterDataCourtTypeHandler,
  getMasterDataCourtTypeCourtTypeIdHandler,
  getMasterDataJudgeTypeHandler,
  getMasterDataJudgeTypeJudgeTypeIdHandler,
  getMasterDataJurisdictionGeoHandler,
  getMasterDataJurisdictionGeoJurisdictionGeoIdHandler,
  getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsHandler,
  getMasterDataPartyRoleHandler,
  getMasterDataPartyRolePartyRoleIdHandler,
  getMasterDataPartyRoleGroupHandler,
  getMasterDataPartyRoleGroupPartyRoleGroupIdHandler,
} from '../routes'

export const masterDataHandler = new Hono()
  .get(
    '/masterData/areaOfLaw',
    getMasterDataAreaOfLawHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/areaOfLaw/:areaOfLawId',
    getMasterDataAreaOfLawAreaOfLawIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/attorneyRepresentationType',
    getMasterDataAttorneyRepresentationTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/attorneyRepresentationType/:attorneyRepresentationTypeId',
    getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/masterData/attorneyType',
    getMasterDataAttorneyTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/attorneyType/:attorneyTypeId',
    getMasterDataAttorneyTypeAttorneyTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/caseClass',
    getMasterDataCaseClassHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/caseClass/:caseClassId',
    getMasterDataCaseClassCaseClassIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/caseRelationshipType',
    getMasterDataCaseRelationshipTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/caseRelationshipType/:caseRelationshipTypeId',
    getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/caseStatus',
    getMasterDataCaseStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/caseStatus/:caseStatusId',
    getMasterDataCaseStatusCaseStatusIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/caseStatusGroup',
    getMasterDataCaseStatusGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/caseStatusGroup/:caseStatusGroupId',
    getMasterDataCaseStatusGroupCaseStatusGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/caseType',
    getMasterDataCaseTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/caseType/:caseTypeId',
    getMasterDataCaseTypeCaseTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/caseTypeGroup',
    getMasterDataCaseTypeGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/caseTypeGroup/:caseTypeGroupId',
    getMasterDataCaseTypeGroupCaseTypeGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/causeOfAction',
    getMasterDataCauseOfActionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/causeOfAction/:causeOfActionId',
    getMasterDataCauseOfActionCauseOfActionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/causeOfActionAdditionalData',
    getMasterDataCauseOfActionAdditionalDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/causeOfActionAdditionalData/:causeOfActionAdditionalDataId',
    getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/masterData/causeOfActionGroup',
    getMasterDataCauseOfActionGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/causeOfActionGroup/:causeOfActionGroupId',
    getMasterDataCauseOfActionGroupCauseOfActionGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/charge',
    getMasterDataChargeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/charge/:chargeId',
    getMasterDataChargeChargeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/chargeAdditionalData',
    getMasterDataChargeAdditionalDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/chargeAdditionalData/:chargeAdditionalDataId',
    getMasterDataChargeAdditionalDataChargeAdditionalDataIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/chargeDegree',
    getMasterDataChargeDegreeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/chargeDegree/:chargeDegreeId',
    getMasterDataChargeDegreeChargeDegreeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/chargeGroup',
    getMasterDataChargeGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/chargeGroup/:chargeGroupId',
    getMasterDataChargeGroupChargeGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/chargeSeverity',
    getMasterDataChargeSeverityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/chargeSeverity/:chargeSeverityId',
    getMasterDataChargeSeverityChargeSeverityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/court',
    getMasterDataCourtHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/court/:courtId',
    getMasterDataCourtCourtIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/court/:courtId/appealCourts',
    getMasterDataCourtCourtIdAppealCourtsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/court/:courtId/courtLocations',
    getMasterDataCourtCourtIdCourtLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/court/:courtId/jurisdictionGeo',
    getMasterDataCourtCourtIdJurisdictionGeoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/courtLocation',
    getMasterDataCourtLocationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/courtLocation/:courtLocationId',
    getMasterDataCourtLocationCourtLocationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/courtLocation/:courtLocationId/courts',
    getMasterDataCourtLocationCourtLocationIdCourtsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/courtServiceStatus',
    getMasterDataCourtServiceStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/courtServiceStatus/:courtServiceStatusId',
    getMasterDataCourtServiceStatusCourtServiceStatusIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/courtSystem',
    getMasterDataCourtSystemHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/courtSystem/:courtSystemId',
    getMasterDataCourtSystemCourtSystemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/courtType',
    getMasterDataCourtTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/courtType/:courtTypeId',
    getMasterDataCourtTypeCourtTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/judgeType',
    getMasterDataJudgeTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/judgeType/:judgeTypeId',
    getMasterDataJudgeTypeJudgeTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/jurisdictionGeo',
    getMasterDataJurisdictionGeoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/jurisdictionGeo/:jurisdictionGeoId',
    getMasterDataJurisdictionGeoJurisdictionGeoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/jurisdictionGeo/:jurisdictionGeoId/courts',
    getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/partyRole',
    getMasterDataPartyRoleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/partyRole/:partyRoleId',
    getMasterDataPartyRolePartyRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/partyRoleGroup',
    getMasterDataPartyRoleGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/masterData/partyRoleGroup/:partyRoleGroupId',
    getMasterDataPartyRoleGroupPartyRoleGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
