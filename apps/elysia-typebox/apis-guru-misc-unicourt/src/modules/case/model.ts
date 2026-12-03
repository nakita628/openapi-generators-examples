import { t, type UnwrapSchema } from 'elysia'

export const CaseModel = {
  getCaseParams: t.Object({ caseId: t.String({ minLength: 18, maxLength: 18 }) }),
  getCaseAttorneysParams: t.Object({ caseId: t.String({ minLength: 18, maxLength: 18 }) }),
  getCaseAttorneysQuery: t.Object({
    isVisible: t.Optional(t.Boolean()),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getCaseDocketEntriesParams: t.Object({ caseId: t.String({ minLength: 18, maxLength: 18 }) }),
  getCaseDocketEntriesQuery: t.Object({
    docketNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sortBy: t.Optional(
      t.UnionEnum(['latest to oldest', 'oldest to latest'], { default: undefined }),
    ),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getPrimaryDocumentsForDocketEntriesParams: t.Object({
    caseId: t.String({ minLength: 18, maxLength: 18, example: 'CASEgued96d541f794' }),
  }),
  getPrimaryDocumentsForDocketEntriesQuery: t.Object({
    docketNumber: t.Integer({ maximum: 9007199254740991 }),
    inLibrary: t.Optional(t.Boolean()),
    afterFirstFetchDate: t.Optional(t.Union([t.Date(), t.Null()])),
    libraryDate: t.Optional(t.Union([t.Date(), t.Null()])),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSecondaryDocumentsForDocketEntriesParams: t.Object({
    caseId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getSecondaryDocumentsForDocketEntriesQuery: t.Object({
    docketNumber: t.Integer({ maximum: 9007199254740991 }),
    inLibrary: t.Optional(t.Boolean()),
    afterFirstFetchDate: t.Optional(t.Union([t.Date(), t.Null()])),
    libraryDate: t.Optional(t.Union([t.Date(), t.Null()])),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getCaseDocumentsParams: t.Object({ caseId: t.String({ minLength: 18, maxLength: 18 }) }),
  getCaseDocumentsQuery: t.Object({
    inLibrary: t.Optional(t.Boolean()),
    afterFirstFetchDate: t.Optional(t.Union([t.Date(), t.Null()])),
    libraryDate: t.Optional(t.Union([t.Date(), t.Null()])),
    firstFetchDate: t.Optional(t.Union([t.Date(), t.Null()])),
    sortBy: t.Optional(
      t.UnionEnum(['latest to oldest', 'oldest to latest'], { default: undefined }),
    ),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getCaseHearingsParams: t.Object({ caseId: t.String({ minLength: 18, maxLength: 18 }) }),
  getCaseHearingsQuery: t.Object({
    sortBy: t.Optional(
      t.UnionEnum(['latest to oldest', 'oldest to latest'], { default: undefined }),
    ),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getCaseJudgesParams: t.Object({ caseId: t.String({ minLength: 18, maxLength: 18 }) }),
  getCaseJudgesQuery: t.Object({
    isVisible: t.Optional(t.Boolean()),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getCasePartiesParams: t.Object({ caseId: t.String({ minLength: 18, maxLength: 18 }) }),
  getCasePartiesQuery: t.Object({
    isVisible: t.Optional(t.Boolean()),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    partyRoleId: t.Optional(t.String({ minLength: 18, maxLength: 18 })),
    partyRoleGroupId: t.Optional(t.String({ minLength: 18, maxLength: 18 })),
    attorneyRepresentationTypeId: t.Optional(t.String({ minLength: 18, maxLength: 18 })),
    partyClassificationType: t.Optional(
      t.UnionEnum(['INDIVIDUAL', 'COMPANY', 'OTHER'], { default: undefined }),
    ),
  }),
  getCaseRelatedCasesParams: t.Object({ caseId: t.String({ minLength: 18, maxLength: 18 }) }),
  getCaseRelatedCasesQuery: t.Object({
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type CaseModel = { [k in keyof typeof CaseModel]: UnwrapSchema<(typeof CaseModel)[k]> }
