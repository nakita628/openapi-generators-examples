import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AreaOfLawResponseSchema,
  AreaOfLawSchema,
  AttorneyRepresentationTypeResponseSchema,
  AttorneyRepresentationTypeSchema,
  AttorneyTypeResponseSchema,
  AttorneyTypeSchema,
  CaseClassResponseSchema,
  CaseClassSchema,
  CaseRelationshipTypeResponseSchema,
  CaseRelationshipTypeSchema,
  CaseStatusGroupResponseSchema,
  CaseStatusGroupSchema,
  CaseStatusResponseSchema,
  CaseStatusSchema,
  CaseTypeGroupResponseSchema,
  CaseTypeGroupSchema,
  CaseTypeResponseSchema,
  CaseTypeSchema,
  CauseOfActionAdditionalDataResponseSchema,
  CauseOfActionAdditionalDataSchema,
  CauseOfActionGroupResponseSchema,
  CauseOfActionGroupSchema,
  CauseOfActionResponseSchema,
  CauseOfActionSchema,
  ChargeAdditionalDataResponseSchema,
  ChargeAdditionalDataSchema,
  ChargeDegreeResponseSchema,
  ChargeDegreeSchema,
  ChargeGroupResponseSchema,
  ChargeGroupSchema,
  ChargeResponseSchema,
  ChargeSchema,
  ChargeSeverityResponseSchema,
  ChargeSeveritySchema,
  CourtLocationResponseSchema,
  CourtLocationSchema,
  CourtResponseSchema,
  CourtSchema,
  CourtServiceStatusResponseSchema,
  CourtServiceStatusSchema,
  CourtSystemResponseSchema,
  CourtSystemSchema,
  CourtTypeResponseSchema,
  CourtTypeSchema,
  JudgeTypeResponseSchema,
  JudgeTypeSchema,
  JurisdictionGeoResponseSchema,
  JurisdictionGeoSchema,
  PartyRoleGroupResponseSchema,
  PartyRoleGroupSchema,
  PartyRoleResponseSchema,
  PartyRoleSchema,
} from '../components'

const t = initTRPC.create()

export const masterDataRouter = t.router({
  getMasterDataAreaOfLaw: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(AreaOfLawResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAreaOfLawAreaOfLawId: t.procedure
    .input(
      type({
        areaOfLawId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(AreaOfLawSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAttorneyRepresentationType: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(AttorneyRepresentationTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeId: t.procedure
    .input(
      type({
        attorneyRepresentationTypeId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(AttorneyRepresentationTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAttorneyType: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(AttorneyTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAttorneyTypeAttorneyTypeId: t.procedure
    .input(
      type({
        attorneyTypeId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(AttorneyTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseClass: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CaseClassResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseClassCaseClassId: t.procedure
    .input(
      type({
        caseClassId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CaseClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseRelationshipType: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CaseRelationshipTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseRelationshipTypeCaseRelationshipTypeId: t.procedure
    .input(
      type({
        caseRelationshipTypeId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CaseRelationshipTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseStatus: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CaseStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseStatusCaseStatusId: t.procedure
    .input(
      type({
        caseStatusId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CaseStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseStatusGroup: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CaseStatusGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseStatusGroupCaseStatusGroupId: t.procedure
    .input(
      type({
        caseStatusGroupId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CaseStatusGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseType: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CaseTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseTypeCaseTypeId: t.procedure
    .input(
      type({
        caseTypeId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CaseTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseTypeGroup: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CaseTypeGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseTypeGroupCaseTypeGroupId: t.procedure
    .input(
      type({
        caseTypeGroupId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CaseTypeGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfAction: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CauseOfActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionCauseOfActionId: t.procedure
    .input(
      type({
        causeOfActionId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CauseOfActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionAdditionalData: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CauseOfActionAdditionalDataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataId: t.procedure
    .input(
      type({
        causeOfActionAdditionalDataId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CauseOfActionAdditionalDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionGroup: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CauseOfActionGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionGroupCauseOfActionGroupId: t.procedure
    .input(
      type({
        causeOfActionGroupId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CauseOfActionGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCharge: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(ChargeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeChargeId: t.procedure
    .input(
      type({
        chargeId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(ChargeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeAdditionalData: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(ChargeAdditionalDataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeAdditionalDataChargeAdditionalDataId: t.procedure
    .input(
      type({
        chargeAdditionalDataId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(ChargeAdditionalDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeDegree: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(ChargeDegreeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeDegreeChargeDegreeId: t.procedure
    .input(
      type({
        chargeDegreeId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(ChargeDegreeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeGroup: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(ChargeGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeGroupChargeGroupId: t.procedure
    .input(
      type({
        chargeGroupId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(ChargeGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeSeverity: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(ChargeSeverityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeSeverityChargeSeverityId: t.procedure
    .input(
      type({
        chargeSeverityId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(ChargeSeveritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourt: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CourtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtCourtId: t.procedure
    .input(
      type({
        courtId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CourtSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtCourtIdAppealCourts: t.procedure
    .input(
      type({
        courtId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CourtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtCourtIdCourtLocations: t.procedure
    .input(
      type({
        courtId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CourtLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtCourtIdJurisdictionGeo: t.procedure
    .input(
      type({
        courtId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'state'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(JurisdictionGeoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtLocation: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CourtLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtLocationCourtLocationId: t.procedure
    .input(
      type({
        courtLocationId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CourtLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtLocationCourtLocationIdCourts: t.procedure
    .input(
      type({
        courtLocationId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CourtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtServiceStatus: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CourtServiceStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtServiceStatusCourtServiceStatusId: t.procedure
    .input(
      type({
        courtServiceStatusId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CourtServiceStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtSystem: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CourtSystemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtSystemCourtSystemId: t.procedure
    .input(
      type({
        courtSystemId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CourtSystemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtType: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CourtTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtTypeCourtTypeId: t.procedure
    .input(
      type({
        courtTypeId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CourtTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJudgeType: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(JudgeTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJudgeTypeJudgeTypeId: t.procedure
    .input(
      type({
        judgeTypeId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(JudgeTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJurisdictionGeo: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'state'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(JurisdictionGeoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJurisdictionGeoJurisdictionGeoId: t.procedure
    .input(
      type({
        jurisdictionGeoId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(JurisdictionGeoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJurisdictionGeoJurisdictionGeoIdCourts: t.procedure
    .input(
      type({
        jurisdictionGeoId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CourtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataPartyRole: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(PartyRoleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataPartyRolePartyRoleId: t.procedure
    .input(
      type({
        partyRoleId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(PartyRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataPartyRoleGroup: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(PartyRoleGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataPartyRoleGroupPartyRoleGroupId: t.procedure
    .input(
      type({
        partyRoleGroupId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(PartyRoleGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
