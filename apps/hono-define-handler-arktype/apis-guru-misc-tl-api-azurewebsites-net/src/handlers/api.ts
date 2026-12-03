import { Hono } from 'hono'
import {
  putApiArticleHandler,
  postApiArticleHandler,
  deleteApiArticleHandler,
  putApiArticleArticleGymDetailsHandler,
  getApiArticleGetAddonsHandler,
  getApiArticleGymArticleArticleIdGymIdHandler,
  postApiArticleMeasureUnitHandler,
  getApiArticleMeasureUnitsHandler,
  getApiArticleRevenueAccountsHandler,
  getApiArticleSearchHandler,
  putApiArticleUpdateStatusHandler,
  getApiArticleArticleIDHandler,
  postApiAuthLoginHandler,
  getApiGymGymIDHandler,
  getApiMembershipHandler,
  postApiMembershipHandler,
  getApiPackageHandler,
  putApiPackageHandler,
  postApiPackageHandler,
  deleteApiPackageHandler,
  getApiPackageSearchHandler,
  putApiPackageUpdateStatusHandler,
  getApiStatusHandler,
  getApiTestHandler,
  getApiUserHandler,
  postApiUserRegisterUserHandler,
  putApiUserUpdateuserHandler,
} from '../routes'

export const apiHandler = new Hono()
  .put(
    '/api/Article',
    putApiArticleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Article',
    postApiArticleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Article',
    deleteApiArticleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/Article/ArticleGymDetails',
    putApiArticleArticleGymDetailsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Article/GetAddons',
    getApiArticleGetAddonsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Article/GymArticle/:articleId/:gymId',
    getApiArticleGymArticleArticleIdGymIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Article/MeasureUnit',
    postApiArticleMeasureUnitHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Article/MeasureUnits',
    getApiArticleMeasureUnitsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Article/RevenueAccounts',
    getApiArticleRevenueAccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Article/Search',
    getApiArticleSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/Article/UpdateStatus',
    putApiArticleUpdateStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Article/:articleID',
    getApiArticleArticleIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Auth/login',
    postApiAuthLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Gym/:gymID',
    getApiGymGymIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Membership',
    getApiMembershipHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Membership',
    postApiMembershipHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Package',
    getApiPackageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/Package',
    putApiPackageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Package',
    postApiPackageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Package',
    deleteApiPackageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Package/Search',
    getApiPackageSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/Package/UpdateStatus',
    putApiPackageUpdateStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Status',
    getApiStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Test',
    getApiTestHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/User',
    getApiUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/User/registerUser',
    postApiUserRegisterUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/User/updateuser',
    putApiUserUpdateuserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
