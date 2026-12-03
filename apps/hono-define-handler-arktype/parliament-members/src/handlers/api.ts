import { Hono } from 'hono'
import {
  getApiLocationBrowseLocationTypeLocationNameHandler,
  getApiLocationConstituencySearchHandler,
  getApiLocationConstituencyIdHandler,
  getApiLocationConstituencyIdElectionResultLatestHandler,
  getApiLocationConstituencyIdElectionResultElectionIdHandler,
  getApiLocationConstituencyIdElectionResultsHandler,
  getApiLocationConstituencyIdGeometryHandler,
  getApiLocationConstituencyIdRepresentationsHandler,
  getApiLocationConstituencyIdSynopsisHandler,
  getApiLordsInterestsRegisterHandler,
  getApiLordsInterestsStaffHandler,
  getApiMembersHistoryHandler,
  getApiMembersSearchHandler,
  getApiMembersSearchHistoricalHandler,
  getApiMembersIdHandler,
  getApiMembersIdBiographyHandler,
  getApiMembersIdContactHandler,
  getApiMembersIdContributionSummaryHandler,
  getApiMembersIdEdmsHandler,
  getApiMembersIdExperienceHandler,
  getApiMembersIdFocusHandler,
  getApiMembersIdLatestElectionResultHandler,
  getApiMembersIdPortraitHandler,
  getApiMembersIdPortraitUrlHandler,
  getApiMembersIdRegisteredInterestsHandler,
  getApiMembersIdStaffHandler,
  getApiMembersIdSynopsisHandler,
  getApiMembersIdThumbnailHandler,
  getApiMembersIdThumbnailUrlHandler,
  getApiMembersIdVotingHandler,
  getApiMembersIdWrittenQuestionsHandler,
  getApiPartiesGetActiveHouseHandler,
  getApiPartiesLordsByTypeForDateHandler,
  getApiPartiesStateOfThePartiesHouseForDateHandler,
  getApiPostsDepartmentsTypeHandler,
  getApiPostsGovernmentPostsHandler,
  getApiPostsOppositionPostsHandler,
  getApiPostsSpeakerAndDeputiesForDateHandler,
  getApiPostsSpokespersonsHandler,
  getApiReferenceAnsweringBodiesHandler,
  getApiReferenceDepartmentsHandler,
  getApiReferenceDepartmentsIdLogoHandler,
  getApiReferencePolicyInterestsHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/Location/Browse/:locationType/:locationName',
    getApiLocationBrowseLocationTypeLocationNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Location/Constituency/Search',
    getApiLocationConstituencySearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Location/Constituency/:id',
    getApiLocationConstituencyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Location/Constituency/:id/ElectionResult/Latest',
    getApiLocationConstituencyIdElectionResultLatestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Location/Constituency/:id/ElectionResult/:electionId',
    getApiLocationConstituencyIdElectionResultElectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Location/Constituency/:id/ElectionResults',
    getApiLocationConstituencyIdElectionResultsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Location/Constituency/:id/Geometry',
    getApiLocationConstituencyIdGeometryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Location/Constituency/:id/Representations',
    getApiLocationConstituencyIdRepresentationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Location/Constituency/:id/Synopsis',
    getApiLocationConstituencyIdSynopsisHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/LordsInterests/Register',
    getApiLordsInterestsRegisterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/LordsInterests/Staff',
    getApiLordsInterestsStaffHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/History',
    getApiMembersHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/Search',
    getApiMembersSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/SearchHistorical',
    getApiMembersSearchHistoricalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id',
    getApiMembersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id/Biography',
    getApiMembersIdBiographyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id/Contact',
    getApiMembersIdContactHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id/ContributionSummary',
    getApiMembersIdContributionSummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id/Edms',
    getApiMembersIdEdmsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id/Experience',
    getApiMembersIdExperienceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id/Focus',
    getApiMembersIdFocusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id/LatestElectionResult',
    getApiMembersIdLatestElectionResultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id/Portrait',
    getApiMembersIdPortraitHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id/PortraitUrl',
    getApiMembersIdPortraitUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id/RegisteredInterests',
    getApiMembersIdRegisteredInterestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id/Staff',
    getApiMembersIdStaffHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id/Synopsis',
    getApiMembersIdSynopsisHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id/Thumbnail',
    getApiMembersIdThumbnailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id/ThumbnailUrl',
    getApiMembersIdThumbnailUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id/Voting',
    getApiMembersIdVotingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Members/:id/WrittenQuestions',
    getApiMembersIdWrittenQuestionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Parties/GetActive/:house',
    getApiPartiesGetActiveHouseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Parties/LordsByType/:forDate',
    getApiPartiesLordsByTypeForDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Parties/StateOfTheParties/:house/:forDate',
    getApiPartiesStateOfThePartiesHouseForDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Posts/Departments/:type',
    getApiPostsDepartmentsTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Posts/GovernmentPosts',
    getApiPostsGovernmentPostsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Posts/OppositionPosts',
    getApiPostsOppositionPostsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Posts/SpeakerAndDeputies/:forDate',
    getApiPostsSpeakerAndDeputiesForDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Posts/Spokespersons',
    getApiPostsSpokespersonsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reference/AnsweringBodies',
    getApiReferenceAnsweringBodiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reference/Departments',
    getApiReferenceDepartmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reference/Departments/:id/Logo',
    getApiReferenceDepartmentsIdLogoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reference/PolicyInterests',
    getApiReferencePolicyInterestsHandler(async (c) => { throw new Error('Not implemented') }),
  )
