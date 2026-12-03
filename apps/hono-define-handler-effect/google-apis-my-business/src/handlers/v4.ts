import { Hono } from 'hono'
import {
  getV4AccountsHandler,
  postV4AccountsHandler,
  getV4AttributesHandler,
  getV4CategoriesHandler,
  getV4CategoriesBatchGetHandler,
  getV4ChainsSearchHandler,
  postV4GoogleLocationsSearchHandler,
  getV4NameHandler,
  putV4NameHandler,
  deleteV4NameHandler,
  patchV4NameHandler,
  postV4NameLocalPostsReportInsightsHandler,
  postV4NameLocationsBatchGetHandler,
  postV4NameLocationsBatchGetReviewsHandler,
  postV4NameLocationsReportInsightsHandler,
  putV4NameReplyHandler,
  deleteV4NameReplyHandler,
  postV4NameAcceptHandler,
  postV4NameAssociateHandler,
  postV4NameClearAssociationHandler,
  postV4NameCompleteHandler,
  postV4NameDeclineHandler,
  postV4NameFetchVerificationOptionsHandler,
  postV4NameFindMatchesHandler,
  postV4NameGenerateAccountNumberHandler,
  getV4NameGetGoogleUpdatedHandler,
  getV4NameGoogleUpdatedHandler,
  getV4NameRecommendGoogleLocationsHandler,
  postV4NameReportHandler,
  postV4NameTransferHandler,
  postV4NameVerifyHandler,
  getV4ParentAdminsHandler,
  postV4ParentAdminsHandler,
  getV4ParentAnswersHandler,
  deleteV4ParentAnswersDeleteHandler,
  postV4ParentAnswersUpsertHandler,
  getV4ParentInsuranceNetworksHandler,
  getV4ParentInvitationsHandler,
  getV4ParentLocalPostsHandler,
  postV4ParentLocalPostsHandler,
  getV4ParentLocationsHandler,
  postV4ParentLocationsHandler,
  getV4ParentMediaHandler,
  postV4ParentMediaHandler,
  getV4ParentMediaCustomersHandler,
  postV4ParentMediaStartUploadHandler,
  getV4ParentQuestionsHandler,
  postV4ParentQuestionsHandler,
  getV4ParentReviewsHandler,
  getV4ParentVerificationsHandler,
} from '../routes'

export const v4Handler = new Hono()
  .get(
    '/v4/accounts',
    getV4AccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/accounts',
    postV4AccountsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/attributes',
    getV4AttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/categories',
    getV4CategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/categories:batchGet',
    getV4CategoriesBatchGetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/chains:search',
    getV4ChainsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/googleLocations:search',
    postV4GoogleLocationsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/:name',
    getV4NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/:name',
    putV4NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/:name',
    deleteV4NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v4/:name',
    patchV4NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:name/localPosts:reportInsights',
    postV4NameLocalPostsReportInsightsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:name/locations:batchGet',
    postV4NameLocationsBatchGetHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:name/locations:batchGetReviews',
    postV4NameLocationsBatchGetReviewsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:name/locations:reportInsights',
    postV4NameLocationsReportInsightsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/:name/reply',
    putV4NameReplyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/:name/reply',
    deleteV4NameReplyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:name:accept',
    postV4NameAcceptHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:name:associate',
    postV4NameAssociateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:name:clearAssociation',
    postV4NameClearAssociationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:name:complete',
    postV4NameCompleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:name:decline',
    postV4NameDeclineHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:name:fetchVerificationOptions',
    postV4NameFetchVerificationOptionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:name:findMatches',
    postV4NameFindMatchesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:name:generateAccountNumber',
    postV4NameGenerateAccountNumberHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/:name:getGoogleUpdated',
    getV4NameGetGoogleUpdatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/:name:googleUpdated',
    getV4NameGoogleUpdatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/:name:recommendGoogleLocations',
    getV4NameRecommendGoogleLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:name:report',
    postV4NameReportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:name:transfer',
    postV4NameTransferHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:name:verify',
    postV4NameVerifyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/:parent/admins',
    getV4ParentAdminsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:parent/admins',
    postV4ParentAdminsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/:parent/answers',
    getV4ParentAnswersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/:parent/answers:delete',
    deleteV4ParentAnswersDeleteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:parent/answers:upsert',
    postV4ParentAnswersUpsertHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/:parent/insuranceNetworks',
    getV4ParentInsuranceNetworksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/:parent/invitations',
    getV4ParentInvitationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/:parent/localPosts',
    getV4ParentLocalPostsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:parent/localPosts',
    postV4ParentLocalPostsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/:parent/locations',
    getV4ParentLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:parent/locations',
    postV4ParentLocationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/:parent/media',
    getV4ParentMediaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:parent/media',
    postV4ParentMediaHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/:parent/media/customers',
    getV4ParentMediaCustomersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:parent/media:startUpload',
    postV4ParentMediaStartUploadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/:parent/questions',
    getV4ParentQuestionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/:parent/questions',
    postV4ParentQuestionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/:parent/reviews',
    getV4ParentReviewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/:parent/verifications',
    getV4ParentVerificationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
