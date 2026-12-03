import { t, type UnwrapSchema } from 'elysia'

export const MasterdataModel = {
  getAreasOfLawQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getAreaOfLawParams: t.Object({ areaOfLawId: t.String({ minLength: 18, maxLength: 18 }) }),
  getAttorneyRepresentationTypesQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getAttorneyRepresentationTypeParams: t.Object({
    attorneyRepresentationTypeId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getAttorneyTypesQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getAttorneyTypeParams: t.Object({ attorneyTypeId: t.String({ minLength: 18, maxLength: 18 }) }),
  getCasesClassQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCaseClassParams: t.Object({ caseClassId: t.String({ minLength: 18, maxLength: 18 }) }),
  getCaseRelationshipTypesQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCaseRelationshipTypeParams: t.Object({
    caseRelationshipTypeId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getCasesStatusQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCaseStatusParams: t.Object({ caseStatusId: t.String({ minLength: 18, maxLength: 18 }) }),
  getCaseStatusGroupsQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCaseStatusGroupParams: t.Object({
    caseStatusGroupId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getCaseTypesQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCaseTypeParams: t.Object({ caseTypeId: t.String({ minLength: 18, maxLength: 18 }) }),
  getCaseTypeGroupsQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCaseTypeGroupParams: t.Object({ caseTypeGroupId: t.String({ minLength: 18, maxLength: 18 }) }),
  getCausesOfActionQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCauseOfActionParams: t.Object({ causeOfActionId: t.String({ minLength: 18, maxLength: 18 }) }),
  getCausesOfActionAdditionalDataQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCauseOfActionAdditionalDataParams: t.Object({
    causeOfActionAdditionalDataId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getCausesOfActionGroupQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCauseOfActionGroupParams: t.Object({
    causeOfActionGroupId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getChargesQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getChargeParams: t.Object({ chargeId: t.String({ minLength: 18, maxLength: 18 }) }),
  getChargesAdditionalDataQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getChargeAdditionalDataParams: t.Object({
    chargeAdditionalDataId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getChargesDegreeQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getChargeDegreeParams: t.Object({ chargeDegreeId: t.String({ minLength: 18, maxLength: 18 }) }),
  getChargeGroupsQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getChargeGroupParams: t.Object({ chargeGroupId: t.String({ minLength: 18, maxLength: 18 }) }),
  getChargesSeverityQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getChargeSeverityParams: t.Object({
    chargeSeverityId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getCourtsQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCourtParams: t.Object({ courtId: t.String({ minLength: 18, maxLength: 18 }) }),
  getAppealCourtsForCourtParams: t.Object({ courtId: t.String({ minLength: 18, maxLength: 18 }) }),
  getAppealCourtsForCourtQuery: t.Object({
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCourtLocationsForCourtParams: t.Object({
    courtId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getCourtLocationsForCourtQuery: t.Object({
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getJurisdictionGeoForCourtParams: t.Object({
    courtId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getJurisdictionGeoForCourtQuery: t.Object({
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('state', { example: 'state', default: 'state' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCourtLocationsQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCourtLocationParams: t.Object({ courtLocationId: t.String({ minLength: 18, maxLength: 18 }) }),
  getCourtsForCourtLocationParams: t.Object({
    courtLocationId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getCourtsForCourtLocationQuery: t.Object({
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCourtsServiceStatusQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCourtServiceStatusParams: t.Object({
    courtServiceStatusId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getCourtSystemsQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCourtSystemParams: t.Object({ courtSystemId: t.String({ minLength: 18, maxLength: 18 }) }),
  getCourtTypesQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getCourtTypeParams: t.Object({ courtTypeId: t.String({ minLength: 18, maxLength: 18 }) }),
  getJudgeTypesQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getJudgeTypeParams: t.Object({ judgeTypeId: t.String({ minLength: 18, maxLength: 18 }) }),
  getJurisdictionsGeoQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('state', { example: 'state', default: 'state' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getJurisdictionGeoParams: t.Object({
    jurisdictionGeoId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getCourtsForJurisdictionGeoParams: t.Object({
    jurisdictionGeoId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getCourtsForJurisdictionGeoQuery: t.Object({
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getPartyRolesQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getPartyRoleParams: t.Object({ partyRoleId: t.String({ minLength: 18, maxLength: 18 }) }),
  getPartyRoleGroupsQuery: t.Object({
    q: t.Optional(t.String({ minLength: 3, maxLength: 2000 })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 1 })),
    sort: t.Optional(t.Literal('name', { example: 'name', default: 'name' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: 'asc' })),
  }),
  getPartyRoleGroupParams: t.Object({
    partyRoleGroupId: t.String({ minLength: 18, maxLength: 18 }),
  }),
} as const

export type MasterdataModel = {
  [k in keyof typeof MasterdataModel]: UnwrapSchema<(typeof MasterdataModel)[k]>
}
