import { Hono } from 'hono'
import {
  postApiPizzaHandler,
  getApiPizzaIdHandler,
  getApiIngredientsTypeHandler,
  getApiDoughsHandler,
  getApiToolsHandler,
  getApiRatingsHandler,
  postApiRatingsHandler,
  deleteApiRatingsHandler,
  getApiRatingsIdHandler,
  putApiRatingsIdHandler,
  deleteApiRatingsIdHandler,
  patchApiRatingsIdHandler,
  postApiUsersHandler,
  postApiUsersTokenLoginHandler,
  postApiUsersTokenLogoutHandler,
  postApiAdminLoginHandler,
  postApiCsrfTokenHandler,
  getApiQuotesHandler,
  getApiNamesHandler,
  getApiAdjectivesHandler,
  getApiConfigHandler,
  getApiStatusStatusHandler,
  getApiBytesNHandler,
  getApiDelayDelayHandler,
  getApiGetHandler,
  deleteApiDeleteHandler,
  postApiPostHandler,
  putApiPutHandler,
  patchApiPatchHandler,
  getApiCookiesHandler,
  postApiCookiesHandler,
  getApiHeadersHandler,
  getApiBasicAuthUsernamePasswordHandler,
  getApiJsonHandler,
  getApiXmlHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/pizza',
    postApiPizzaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pizza/:id',
    getApiPizzaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ingredients/:type',
    getApiIngredientsTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/doughs',
    getApiDoughsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tools',
    getApiToolsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ratings',
    getApiRatingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ratings',
    postApiRatingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/ratings',
    deleteApiRatingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ratings/:id',
    getApiRatingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/ratings/:id',
    putApiRatingsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/ratings/:id',
    deleteApiRatingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/ratings/:id',
    patchApiRatingsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users',
    postApiUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/token/login',
    postApiUsersTokenLoginHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/token/logout',
    postApiUsersTokenLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/login',
    postApiAdminLoginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/csrf-token',
    postApiCsrfTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/quotes',
    getApiQuotesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/names',
    getApiNamesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/adjectives',
    getApiAdjectivesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/config',
    getApiConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/status/:status',
    getApiStatusStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/bytes/:n',
    getApiBytesNHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/delay/:delay',
    getApiDelayDelayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/get',
    getApiGetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/delete',
    deleteApiDeleteHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/post',
    postApiPostHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/put',
    putApiPutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/patch',
    patchApiPatchHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cookies',
    getApiCookiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cookies',
    postApiCookiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/headers',
    getApiHeadersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/basic-auth/:username/:password',
    getApiBasicAuthUsernamePasswordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/json',
    getApiJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/xml',
    getApiXmlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
