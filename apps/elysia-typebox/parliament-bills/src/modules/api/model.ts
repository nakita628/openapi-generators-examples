import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiV1BillTypesQuery: t.Object({
    Category: t.Optional(t.UnionEnum(['Public', 'Private', 'Hybrid'], { default: undefined })),
    Skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    Take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetBillsQuery: t.Object({
    SearchTerm: t.Optional(t.String()),
    Session: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    CurrentHouse: t.Optional(
      t.UnionEnum(['All', 'Commons', 'Lords', 'Unassigned'], { default: undefined }),
    ),
    OriginatingHouse: t.Optional(t.UnionEnum(['All', 'Commons', 'Lords'], { default: undefined })),
    MemberId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    DepartmentId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    BillStage: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    BillStagesExcluded: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    IsDefeated: t.Optional(t.Boolean()),
    IsWithdrawn: t.Optional(t.Boolean()),
    BillType: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    SortOrder: t.Optional(
      t.UnionEnum(
        ['TitleAscending', 'TitleDescending', 'DateUpdatedAscending', 'DateUpdatedDescending'],
        { default: undefined },
      ),
    ),
    BillIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    Skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    Take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetBillParams: t.Object({
    billId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetNewsArticlesParams: t.Object({
    billId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetNewsArticlesQuery: t.Object({
    Skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    Take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetBillPublicationParams: t.Object({
    billId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1BillsByBillIdStagesParams: t.Object({
    billId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1BillsByBillIdStagesQuery: t.Object({
    Skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    Take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetBillStageDetailsParams: t.Object({
    billId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    billStageId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetAmendmentsParams: t.Object({
    billId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    billStageId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetAmendmentsQuery: t.Object({
    SearchTerm: t.Optional(t.String()),
    Decision: t.Optional(
      t.UnionEnum(['All', 'NoDecision', 'Withdrawn', 'Disagreed', 'NotMoved', 'Agreed'], {
        default: undefined,
      }),
    ),
    MemberId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    Skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    Take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetAmendmentParams: t.Object({
    billId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    billStageId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    amendmentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1BillsByBillIdStagesByBillStageIdPublicationsParams: t.Object({
    billId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    billStageId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1PublicationTypesQuery: t.Object({
    Skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    Take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV1PublicationsByPublicationIdDocumentsByDocumentIdParams: t.Object({
    publicationId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    documentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1PublicationsByPublicationIdDocumentsByDocumentIdDownloadParams: t.Object({
    publicationId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    documentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetSittingsQuery: t.Object({
    House: t.Optional(
      t.UnionEnum(['All', 'Commons', 'Lords', 'Unassigned'], { default: undefined }),
    ),
    DateFrom: t.Optional(t.Date()),
    DateTo: t.Optional(t.Date()),
    Skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    Take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV1StagesQuery: t.Object({
    Skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    Take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
