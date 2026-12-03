import { Elysia, t } from 'elysia'
import {
  AnsweringBodySchema,
  BiographyExperienceSchema,
  BiographyExperienceListItemSchema,
  BiographyItemSchema,
  ConstituencySchema,
  ConstituencyItemSchema,
  ConstituencyMembersServiceSearchResultSchema,
  ConstituencyRepresentationSchema,
  ConstituencyRepresentationListItemSchema,
  ContactInformationSchema,
  ContactInformationListItemSchema,
  DebateContributionSchema,
  DebateContributionItemSchema,
  DebateContributionMembersServiceSearchResultSchema,
  EarlyDayMotionSchema,
  EarlyDayMotionItemSchema,
  EarlyDayMotionMembersServiceSearchResultSchema,
  ElectionCandidateSchema,
  ElectionResultSchema,
  ElectionResultItemSchema,
  ElectionResultListItemSchema,
  GenericReferenceDataSchema,
  GovernmentDepartmentSchema,
  GovernmentOppositionPostSchema,
  GovernmentOppositionPostHolderSchema,
  GovernmentOppositionPostItemSchema,
  GovernmentTypeSchema,
  GroupedQuestionSchema,
  HouseSchema,
  HouseMembershipSchema,
  HouseMembershipStatusSchema,
  LinkSchema,
  LocationSchema,
  LocationContextSchema,
  LocationItemSchema,
  LocationTypeSchema,
  LordsByTypeSchema,
  LordsByTypeItemSchema,
  LordsByTypeMembersServiceSearchResultSchema,
  MemberSchema,
  MemberBiographySchema,
  MemberBiographyItemSchema,
  MemberFocusSchema,
  MemberFocusListItemSchema,
  MemberHistorySchema,
  MemberHistoryItemSchema,
  MemberItemSchema,
  MemberMembersServiceSearchResultSchema,
  MemberNameSchema,
  MemberPartySchema,
  MemberStatusSchema,
  MembersInterestsSchema,
  MembersInterestsItemSchema,
  MembersInterestsMembersServiceSearchResultSchema,
  MembersStaffSchema,
  MembersStaffItemSchema,
  MembersStaffMembersServiceSearchResultSchema,
  PartySchema,
  PartyItemSchema,
  PartyMembersServiceSearchResultSchema,
  PartySeatCountSchema,
  PartySeatCountItemSchema,
  PartySeatCountMembersServiceSearchResultSchema,
  PostTypeSchema,
  RegisteredInterestSchema,
  RegisteredInterestCategorySchema,
  RegisteredInterestCategoryListItemSchema,
  StaffSchema,
  StaffListItemSchema,
  StringItemSchema,
  VoteSchema,
  VoteItemSchema,
  VoteMembersServiceSearchResultSchema,
  WrittenQuestionSchema,
  WrittenQuestionItemSchema,
  WrittenQuestionMembersServiceSearchResultSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AnsweringBody: AnsweringBodySchema,
    BiographyExperience: BiographyExperienceSchema,
    BiographyExperienceListItem: BiographyExperienceListItemSchema,
    BiographyItem: BiographyItemSchema,
    Constituency: ConstituencySchema,
    ConstituencyItem: ConstituencyItemSchema,
    ConstituencyMembersServiceSearchResult: ConstituencyMembersServiceSearchResultSchema,
    ConstituencyRepresentation: ConstituencyRepresentationSchema,
    ConstituencyRepresentationListItem: ConstituencyRepresentationListItemSchema,
    ContactInformation: ContactInformationSchema,
    ContactInformationListItem: ContactInformationListItemSchema,
    DebateContribution: DebateContributionSchema,
    DebateContributionItem: DebateContributionItemSchema,
    DebateContributionMembersServiceSearchResult:
      DebateContributionMembersServiceSearchResultSchema,
    EarlyDayMotion: EarlyDayMotionSchema,
    EarlyDayMotionItem: EarlyDayMotionItemSchema,
    EarlyDayMotionMembersServiceSearchResult: EarlyDayMotionMembersServiceSearchResultSchema,
    ElectionCandidate: ElectionCandidateSchema,
    ElectionResult: ElectionResultSchema,
    ElectionResultItem: ElectionResultItemSchema,
    ElectionResultListItem: ElectionResultListItemSchema,
    GenericReferenceData: GenericReferenceDataSchema,
    GovernmentDepartment: GovernmentDepartmentSchema,
    GovernmentOppositionPost: GovernmentOppositionPostSchema,
    GovernmentOppositionPostHolder: GovernmentOppositionPostHolderSchema,
    GovernmentOppositionPostItem: GovernmentOppositionPostItemSchema,
    GovernmentType: GovernmentTypeSchema,
    GroupedQuestion: GroupedQuestionSchema,
    House: HouseSchema,
    HouseMembership: HouseMembershipSchema,
    HouseMembershipStatus: HouseMembershipStatusSchema,
    Link: LinkSchema,
    Location: LocationSchema,
    LocationContext: LocationContextSchema,
    LocationItem: LocationItemSchema,
    LocationType: LocationTypeSchema,
    LordsByType: LordsByTypeSchema,
    LordsByTypeItem: LordsByTypeItemSchema,
    LordsByTypeMembersServiceSearchResult: LordsByTypeMembersServiceSearchResultSchema,
    Member: MemberSchema,
    MemberBiography: MemberBiographySchema,
    MemberBiographyItem: MemberBiographyItemSchema,
    MemberFocus: MemberFocusSchema,
    MemberFocusListItem: MemberFocusListItemSchema,
    MemberHistory: MemberHistorySchema,
    MemberHistoryItem: MemberHistoryItemSchema,
    MemberItem: MemberItemSchema,
    MemberMembersServiceSearchResult: MemberMembersServiceSearchResultSchema,
    MemberName: MemberNameSchema,
    MemberParty: MemberPartySchema,
    MemberStatus: MemberStatusSchema,
    MembersInterests: MembersInterestsSchema,
    MembersInterestsItem: MembersInterestsItemSchema,
    MembersInterestsMembersServiceSearchResult: MembersInterestsMembersServiceSearchResultSchema,
    MembersStaff: MembersStaffSchema,
    MembersStaffItem: MembersStaffItemSchema,
    MembersStaffMembersServiceSearchResult: MembersStaffMembersServiceSearchResultSchema,
    Party: PartySchema,
    PartyItem: PartyItemSchema,
    PartyMembersServiceSearchResult: PartyMembersServiceSearchResultSchema,
    PartySeatCount: PartySeatCountSchema,
    PartySeatCountItem: PartySeatCountItemSchema,
    PartySeatCountMembersServiceSearchResult: PartySeatCountMembersServiceSearchResultSchema,
    PostType: PostTypeSchema,
    RegisteredInterest: RegisteredInterestSchema,
    RegisteredInterestCategory: RegisteredInterestCategorySchema,
    RegisteredInterestCategoryListItem: RegisteredInterestCategoryListItemSchema,
    Staff: StaffSchema,
    StaffListItem: StaffListItemSchema,
    StringItem: StringItemSchema,
    Vote: VoteSchema,
    VoteItem: VoteItemSchema,
    VoteMembersServiceSearchResult: VoteMembersServiceSearchResultSchema,
    WrittenQuestion: WrittenQuestionSchema,
    WrittenQuestionItem: WrittenQuestionItemSchema,
    WrittenQuestionMembersServiceSearchResult: WrittenQuestionMembersServiceSearchResultSchema,
  })
  .get('/api/Location/Browse/:locationType/:locationName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiLocationBrowseByLocationTypeByLocationNameParams,
    response: { 200: 'LocationItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Location'],
      summary: 'Returns a list of locations, both parent and child',
      operationId: 'getApiLocationBrowseByLocationTypeByLocationName',
    },
  })
  .get('/api/Location/Constituency/Search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLocationConstituencySearchQuery,
    response: { 200: 'ConstituencyMembersServiceSearchResult', 400: t.Void() },
    detail: {
      tags: ['Location'],
      summary: 'Returns a list of constituencies',
      operationId: 'getApiLocationConstituencySearch',
    },
  })
  .get('/api/Location/Constituency/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiLocationConstituencyByIdParams,
    response: { 200: 'ConstituencyItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Location'],
      summary: 'Returns a constituency by ID',
      operationId: 'getApiLocationConstituencyById',
    },
  })
  .get('/api/Location/Constituency/:id/ElectionResult/Latest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiLocationConstituencyByIdElectionResultLatestParams,
    response: { 200: 'ElectionResultItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Location'],
      summary: 'Returns latest election result by constituency id',
      operationId: 'getApiLocationConstituencyByIdElectionResultLatest',
    },
  })
  .get('/api/Location/Constituency/:id/ElectionResult/:electionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiLocationConstituencyByIdElectionResultByElectionIdParams,
    response: { 200: 'ElectionResultItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Location'],
      summary: 'Returns an election result by constituency and election id',
      operationId: 'getApiLocationConstituencyByIdElectionResultByElectionId',
    },
  })
  .get('/api/Location/Constituency/:id/ElectionResults', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiLocationConstituencyByIdElectionResultsParams,
    response: { 200: 'ElectionResultListItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Location'],
      summary: 'Returns a list of election results by constituency ID',
      operationId: 'getApiLocationConstituencyByIdElectionResults',
    },
  })
  .get('/api/Location/Constituency/:id/Geometry', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiLocationConstituencyByIdGeometryParams,
    response: { 200: 'StringItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Location'],
      summary: 'Returns geometry by constituency ID',
      operationId: 'getApiLocationConstituencyByIdGeometry',
    },
  })
  .get('/api/Location/Constituency/:id/Representations', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiLocationConstituencyByIdRepresentationsParams,
    response: { 200: 'ConstituencyRepresentationListItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Location'],
      summary: 'Returns a list of representations by constituency ID',
      operationId: 'getApiLocationConstituencyByIdRepresentations',
    },
  })
  .get('/api/Location/Constituency/:id/Synopsis', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiLocationConstituencyByIdSynopsisParams,
    response: { 200: 'StringItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Location'],
      summary: 'Returns a synopsis by constituency ID',
      operationId: 'getApiLocationConstituencyByIdSynopsis',
    },
  })
  .get('/api/LordsInterests/Register', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLordsInterestsRegisterQuery,
    response: { 200: 'MembersInterestsMembersServiceSearchResult', 400: t.Void() },
    detail: {
      tags: ['LordsInterests'],
      summary: 'Returns a list of registered interests',
      operationId: 'getApiLordsInterestsRegister',
    },
  })
  .get('/api/LordsInterests/Staff', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLordsInterestsStaffQuery,
    response: { 200: 'MembersStaffMembersServiceSearchResult', 400: t.Void() },
    detail: {
      tags: ['LordsInterests'],
      summary: 'Returns a list of staff',
      operationId: 'getApiLordsInterestsStaff',
    },
  })
  .get('/api/Members/History', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiMembersHistoryQuery,
    response: { 200: ApiModel.getApiMembersHistoryResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return members by ID with list of their historical names, parties and memberships',
      operationId: 'getApiMembersHistory',
    },
  })
  .get('/api/Members/Search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiMembersSearchQuery,
    response: { 200: 'MemberMembersServiceSearchResult', 400: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Returns a list of current members of the Commons or Lords',
      operationId: 'getApiMembersSearch',
    },
  })
  .get('/api/Members/SearchHistorical', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiMembersSearchHistoricalQuery,
    response: { 200: 'MemberMembersServiceSearchResult', 400: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Returns a list of members of the Commons or Lords',
      operationId: 'getApiMembersSearchHistorical',
    },
  })
  .get('/api/Members/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdParams,
    query: ApiModel.getApiMembersByIdQuery,
    response: { 200: 'MemberItem', 400: t.Void(), 404: t.Void() },
    detail: { tags: ['Members'], summary: 'Return member by ID', operationId: 'getApiMembersById' },
  })
  .get('/api/Members/:id/Biography', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdBiographyParams,
    response: { 200: 'MemberBiographyItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return biography of member by ID',
      operationId: 'getApiMembersByIdBiography',
    },
  })
  .get('/api/Members/:id/Contact', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdContactParams,
    response: { 200: 'ContactInformationListItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return list of contact details of member by ID',
      operationId: 'getApiMembersByIdContact',
    },
  })
  .get('/api/Members/:id/ContributionSummary', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdContributionSummaryParams,
    query: ApiModel.getApiMembersByIdContributionSummaryQuery,
    response: { 200: 'DebateContributionMembersServiceSearchResult', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return contribution summary of member by ID',
      operationId: 'getApiMembersByIdContributionSummary',
    },
  })
  .get('/api/Members/:id/Edms', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdEdmsParams,
    query: ApiModel.getApiMembersByIdEdmsQuery,
    response: { 200: 'EarlyDayMotionMembersServiceSearchResult', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return list of early day motions of member by ID',
      operationId: 'getApiMembersByIdEdms',
    },
  })
  .get('/api/Members/:id/Experience', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdExperienceParams,
    response: { 200: 'BiographyExperienceListItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return experience of member by ID',
      operationId: 'getApiMembersByIdExperience',
    },
  })
  .get('/api/Members/:id/Focus', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdFocusParams,
    response: { 200: 'MemberFocusListItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return list of areas of focus of member by ID',
      operationId: 'getApiMembersByIdFocus',
    },
  })
  .get('/api/Members/:id/LatestElectionResult', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdLatestElectionResultParams,
    response: { 200: 'ElectionResultItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return latest election result of member by ID',
      operationId: 'getApiMembersByIdLatestElectionResult',
    },
  })
  .get('/api/Members/:id/Portrait', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdPortraitParams,
    query: ApiModel.getApiMembersByIdPortraitQuery,
    response: { 200: t.Void(), 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return portrait of member by ID',
      operationId: 'getApiMembersByIdPortrait',
    },
  })
  .get('/api/Members/:id/PortraitUrl', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdPortraitUrlParams,
    response: { 200: 'StringItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return portrait url of member by ID',
      operationId: 'getApiMembersByIdPortraitUrl',
    },
  })
  .get('/api/Members/:id/RegisteredInterests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdRegisteredInterestsParams,
    query: ApiModel.getApiMembersByIdRegisteredInterestsQuery,
    response: { 200: 'RegisteredInterestCategoryListItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return list of registered interests of member by ID',
      operationId: 'getApiMembersByIdRegisteredInterests',
    },
  })
  .get('/api/Members/:id/Staff', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdStaffParams,
    response: { 200: 'StaffListItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return list of staff of member by ID',
      operationId: 'getApiMembersByIdStaff',
    },
  })
  .get('/api/Members/:id/Synopsis', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdSynopsisParams,
    response: { 200: 'StringItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return synopsis of member by ID',
      operationId: 'getApiMembersByIdSynopsis',
    },
  })
  .get('/api/Members/:id/Thumbnail', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdThumbnailParams,
    response: { 200: t.Void(), 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return thumbnail of member by ID',
      operationId: 'getApiMembersByIdThumbnail',
    },
  })
  .get('/api/Members/:id/ThumbnailUrl', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdThumbnailUrlParams,
    response: { 200: 'StringItem', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return thumbnail url of member by ID',
      operationId: 'getApiMembersByIdThumbnailUrl',
    },
  })
  .get('/api/Members/:id/Voting', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdVotingParams,
    query: ApiModel.getApiMembersByIdVotingQuery,
    response: { 200: 'VoteMembersServiceSearchResult', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return list of votes by member by ID',
      operationId: 'getApiMembersByIdVoting',
    },
  })
  .get('/api/Members/:id/WrittenQuestions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMembersByIdWrittenQuestionsParams,
    query: ApiModel.getApiMembersByIdWrittenQuestionsQuery,
    response: { 200: 'WrittenQuestionMembersServiceSearchResult', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Return list of written questions by member by ID',
      operationId: 'getApiMembersByIdWrittenQuestions',
    },
  })
  .get('/api/Parties/GetActive/:house', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPartiesGetActiveByHouseParams,
    response: { 200: 'PartyMembersServiceSearchResult', 400: t.Void() },
    detail: {
      tags: ['Parties'],
      summary: 'Returns a list of current parties with at least one active member.',
      operationId: 'getApiPartiesGetActiveByHouse',
    },
  })
  .get('/api/Parties/LordsByType/:forDate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPartiesLordsByTypeByForDateParams,
    response: { 200: 'LordsByTypeMembersServiceSearchResult', 400: t.Void() },
    detail: {
      tags: ['Parties'],
      summary: 'Returns the composition of the House of Lords by peerage type.',
      operationId: 'getApiPartiesLordsByTypeByForDate',
    },
  })
  .get('/api/Parties/StateOfTheParties/:house/:forDate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPartiesStateOfThePartiesByHouseByForDateParams,
    response: { 200: 'PartySeatCountMembersServiceSearchResult', 400: t.Void() },
    detail: {
      tags: ['Parties'],
      summary: 'Returns current state of parties',
      operationId: 'getApiPartiesStateOfThePartiesByHouseByForDate',
    },
  })
  .get('/api/Posts/Departments/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPostsDepartmentsByTypeParams,
    response: { 200: ApiModel.getApiPostsDepartmentsByTypeResponse200, 404: t.Void() },
    detail: {
      tags: ['Posts'],
      summary: 'Returns a list of departments.',
      operationId: 'getApiPostsDepartmentsByType',
    },
  })
  .get('/api/Posts/GovernmentPosts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPostsGovernmentPostsQuery,
    response: { 200: ApiModel.getApiPostsGovernmentPostsResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Posts'],
      summary: 'Returns a list of government posts.',
      operationId: 'getApiPostsGovernmentPosts',
    },
  })
  .get('/api/Posts/OppositionPosts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPostsOppositionPostsQuery,
    response: { 200: ApiModel.getApiPostsOppositionPostsResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Posts'],
      summary: 'Returns a list of opposition posts.',
      operationId: 'getApiPostsOppositionPosts',
    },
  })
  .get('/api/Posts/SpeakerAndDeputies/:forDate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPostsSpeakerAndDeputiesByForDateParams,
    response: {
      200: ApiModel.getApiPostsSpeakerAndDeputiesByForDateResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Posts'],
      summary: 'Returns a list containing the speaker and deputy speakers.',
      operationId: 'getApiPostsSpeakerAndDeputiesByForDate',
    },
  })
  .get('/api/Posts/Spokespersons', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPostsSpokespersonsQuery,
    response: { 200: ApiModel.getApiPostsSpokespersonsResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Posts'],
      summary: 'Returns a list of spokespersons.',
      operationId: 'getApiPostsSpokespersons',
    },
  })
  .get('/api/Reference/AnsweringBodies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReferenceAnsweringBodiesQuery,
    response: { 200: ApiModel.getApiReferenceAnsweringBodiesResponse200, 400: t.Void() },
    detail: {
      tags: ['Reference'],
      summary: 'Returns a list of answering bodies.',
      operationId: 'getApiReferenceAnsweringBodies',
    },
  })
  .get('/api/Reference/Departments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReferenceDepartmentsQuery,
    response: { 200: ApiModel.getApiReferenceDepartmentsResponse200, 400: t.Void() },
    detail: {
      tags: ['Reference'],
      summary: 'Returns a list of departments.',
      operationId: 'getApiReferenceDepartments',
    },
  })
  .get('/api/Reference/Departments/:id/Logo', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiReferenceDepartmentsByIdLogoParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Reference'],
      summary: 'Returns department logo.',
      operationId: 'getApiReferenceDepartmentsByIdLogo',
    },
  })
  .get('/api/Reference/PolicyInterests', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiReferencePolicyInterestsResponse200 },
    detail: {
      tags: ['Reference'],
      summary: 'Returns a list of policy interest.',
      operationId: 'getApiReferencePolicyInterests',
    },
  })
