import { t, type UnwrapSchema } from 'elysia'
import {
  AnsweringBodySchema,
  GenericReferenceDataSchema,
  GovernmentDepartmentSchema,
  GovernmentOppositionPostItemSchema,
  MemberHistoryItemSchema,
  MemberItemSchema,
} from '../../components/schemas'

export const ApiModel = {
  getApiLocationBrowseByLocationTypeByLocationNameParams: t.Object({
    locationType: t
      .Transform(
        t.Union([
          t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3')]),
          t.UnionEnum([0, 1, 2, 3], { default: undefined }),
        ]),
      )
      .Decode((v): 0 | 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    locationName: t.String(),
  }),
  getApiLocationConstituencySearchQuery: t.Object({
    searchText: t.Optional(t.String()),
    skip: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    take: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
  }),
  getApiLocationConstituencyByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiLocationConstituencyByIdElectionResultLatestParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiLocationConstituencyByIdElectionResultByElectionIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    electionId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiLocationConstituencyByIdElectionResultsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiLocationConstituencyByIdGeometryParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiLocationConstituencyByIdRepresentationsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiLocationConstituencyByIdSynopsisParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiLordsInterestsRegisterQuery: t.Object({
    searchTerm: t.Optional(t.String()),
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    includeDeleted: t.Optional(t.Boolean({ default: false })),
  }),
  getApiLordsInterestsStaffQuery: t.Object({
    searchTerm: t.Optional(t.String()),
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiMembersHistoryQuery: t.Object({
    ids: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
  }),
  getApiMembersHistoryResponse200: t.Array(MemberHistoryItemSchema),
  getApiMembersSearchQuery: t.Object({
    Name: t.Optional(t.String()),
    Location: t.Optional(t.String()),
    PostTitle: t.Optional(t.String()),
    PartyId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    House: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2')]),
            t.UnionEnum([1, 2], { default: undefined }),
          ]),
        )
        .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    ConstituencyId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    NameStartsWith: t.Optional(t.String()),
    Gender: t.Optional(t.String()),
    MembershipStartedSince: t.Optional(t.Date()),
    'MembershipEnded.MembershipEndedSince': t.Optional(t.Date()),
    'MembershipEnded.MembershipEndReasonIds': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    'MembershipInDateRange.WasMemberOnOrAfter': t.Optional(t.Date()),
    'MembershipInDateRange.WasMemberOnOrBefore': t.Optional(t.Date()),
    'MembershipInDateRange.WasMemberOfHouse': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2')]),
            t.UnionEnum([1, 2], { default: undefined }),
          ]),
        )
        .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    IsEligible: t.Optional(t.Boolean()),
    IsCurrentMember: t.Optional(t.Boolean()),
    PolicyInterestId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Experience: t.Optional(t.String()),
    skip: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    take: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
  }),
  getApiMembersSearchHistoricalQuery: t.Object({
    name: t.Optional(t.String()),
    dateToSearchFor: t.Optional(t.Date()),
    skip: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    take: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
  }),
  getApiMembersByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdQuery: t.Object({ detailsForDate: t.Optional(t.Date()) }),
  getApiMembersByIdBiographyParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdContactParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdContributionSummaryParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdContributionSummaryQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiMembersByIdEdmsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdEdmsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiMembersByIdExperienceParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdFocusParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdLatestElectionResultParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdPortraitParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdPortraitQuery: t.Object({
    cropType: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3')]),
            t.UnionEnum([0, 1, 2, 3], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    webVersion: t.Optional(t.Boolean({ default: true })),
  }),
  getApiMembersByIdPortraitUrlParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdRegisteredInterestsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdRegisteredInterestsQuery: t.Object({
    house: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2')]),
            t.UnionEnum([1, 2], { default: undefined }),
          ]),
        )
        .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  getApiMembersByIdStaffParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdSynopsisParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdThumbnailParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdThumbnailUrlParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdVotingParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdVotingQuery: t.Object({
    house: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2')]),
          t.UnionEnum([1, 2], { default: undefined }),
        ]),
      )
      .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiMembersByIdWrittenQuestionsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiMembersByIdWrittenQuestionsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiPartiesGetActiveByHouseParams: t.Object({
    house: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2')]),
          t.UnionEnum([1, 2], { default: undefined }),
        ]),
      )
      .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  getApiPartiesLordsByTypeByForDateParams: t.Object({ forDate: t.Date() }),
  getApiPartiesStateOfThePartiesByHouseByForDateParams: t.Object({
    house: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2')]),
          t.UnionEnum([1, 2], { default: undefined }),
        ]),
      )
      .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    forDate: t.Date(),
  }),
  getApiPostsDepartmentsByTypeParams: t.Object({
    type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2')]),
          t.UnionEnum([0, 1, 2], { default: undefined }),
        ]),
      )
      .Decode((v): 0 | 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  getApiPostsDepartmentsByTypeResponse200: t.Array(GovernmentDepartmentSchema),
  getApiPostsGovernmentPostsQuery: t.Object({
    departmentId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiPostsGovernmentPostsResponse200: t.Array(GovernmentOppositionPostItemSchema),
  getApiPostsOppositionPostsQuery: t.Object({
    departmentId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiPostsOppositionPostsResponse200: t.Array(GovernmentOppositionPostItemSchema),
  getApiPostsSpeakerAndDeputiesByForDateParams: t.Object({ forDate: t.Date() }),
  getApiPostsSpeakerAndDeputiesByForDateResponse200: t.Array(MemberItemSchema),
  getApiPostsSpokespersonsQuery: t.Object({
    partyId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiPostsSpokespersonsResponse200: t.Array(GovernmentOppositionPostItemSchema),
  getApiReferenceAnsweringBodiesQuery: t.Object({
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    nameContains: t.Optional(t.String()),
  }),
  getApiReferenceAnsweringBodiesResponse200: t.Array(AnsweringBodySchema),
  getApiReferenceDepartmentsQuery: t.Object({
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    nameContains: t.Optional(t.String()),
  }),
  getApiReferenceDepartmentsResponse200: t.Array(GovernmentDepartmentSchema),
  getApiReferenceDepartmentsByIdLogoParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiReferencePolicyInterestsResponse200: t.Array(GenericReferenceDataSchema),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
