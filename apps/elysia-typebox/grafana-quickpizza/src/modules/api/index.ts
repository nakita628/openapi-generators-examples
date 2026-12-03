import { Elysia, t } from 'elysia'
import {
  DoughSchema,
  IngredientSchema,
  PizzaSchema,
  PizzaRecommendationSchema,
  RatingSchema,
  RestrictionsSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Dough: DoughSchema,
    Ingredient: IngredientSchema,
    Pizza: PizzaSchema,
    PizzaRecommendation: PizzaRecommendationSchema,
    Rating: RatingSchema,
    Restrictions: RestrictionsSchema,
  })
  .post('/api/pizza', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Restrictions',
    response: { 200: 'PizzaRecommendation', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['pizza'],
      summary: 'Get a pizza recommendation',
      description: 'Returns a randomly generated pizza with ingredients, tool, and calories',
      operationId: 'getPizzaRecommendation',
      security: [{ authToken: [] }],
    },
  })
  .get('/api/pizza/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPizzaByIdParams,
    response: { 200: 'Pizza', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['pizza'],
      summary: 'Get a specific pizza recommendation',
      description: 'Returns a specific pizza recommendation by ID',
      operationId: 'getPizzaById',
      security: [{ authToken: [] }],
    },
  })
  .get('/api/ingredients/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getIngredientsByTypeParams,
    response: {
      200: ApiModel.getIngredientsByTypeResponse200,
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['pizza'],
      summary: 'Get ingredients by type',
      description:
        'Returns ingredients of a specific type (olive_oil, tomato, mozzarella, topping)',
      operationId: 'getIngredientsByType',
      security: [{ authToken: [] }],
    },
  })
  .get('/api/doughs', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getDoughsResponse200, 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['pizza'],
      summary: 'Get all doughs',
      description: 'Returns all available dough types',
      operationId: 'getDoughs',
      security: [{ authToken: [] }],
    },
  })
  .get('/api/tools', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getToolsResponse200, 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['pizza'],
      summary: 'Get all tools',
      description: 'Returns all available pizza-making tools',
      operationId: 'getTools',
      security: [{ authToken: [] }],
    },
  })
  .get('/api/ratings', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getRatingsResponse200, 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ratings'],
      summary: 'Get all ratings by user',
      description: 'Returns all ratings made by the current user',
      operationId: 'getRatings',
      security: [{ authToken: [] }],
    },
  })
  .post('/api/ratings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Rating',
    response: { 201: 'Rating', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['ratings'],
      summary: 'Create a new rating',
      description: 'Record a new pizza rating',
      operationId: 'createRating',
      security: [{ authToken: [] }],
    },
  })
  .delete('/api/ratings', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ratings'],
      summary: 'Delete all ratings',
      description: 'Delete all ratings for the current user',
      operationId: 'deleteAllRatings',
      security: [{ authToken: [] }],
    },
  })
  .get('/api/ratings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getRatingByIdParams,
    response: { 200: 'Rating', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ratings'],
      summary: 'Get a specific rating',
      description: 'Get a specific rating by ID',
      operationId: 'getRatingById',
      security: [{ authToken: [] }],
    },
  })
  .put('/api/ratings/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateRatingParams,
    body: 'Rating',
    response: { 200: 'Rating', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['ratings'],
      summary: 'Update a rating',
      description: 'Update an existing rating',
      operationId: 'updateRating',
      security: [{ authToken: [] }],
    },
  })
  .delete('/api/ratings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteRatingParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['ratings'],
      summary: 'Delete a rating',
      description: 'Delete a rating by ID',
      operationId: 'deleteRating',
      security: [{ authToken: [] }],
    },
  })
  .patch('/api/ratings/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchRatingParams,
    body: 'Rating',
    response: { 200: 'Rating', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['ratings'],
      summary: 'Partially update a rating',
      description: 'Partially update an existing rating',
      operationId: 'patchRating',
      security: [{ authToken: [] }],
    },
  })
  .post('/api/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.registerUserBody,
    response: { 201: ApiModel.registerUserResponse201, 400: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Register a new user',
      description: 'Create a new user account',
      operationId: 'registerUser',
    },
  })
  .post('/api/users/token/login', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.loginUserQuery,
    body: ApiModel.loginUserBody,
    response: { 200: ApiModel.loginUserResponse200, 401: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'User login',
      description: 'Authenticate a user and receive an auth token',
      operationId: 'loginUser',
    },
  })
  .post('/api/users/token/logout', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'User logout',
      description: 'Invalidate the user token cookie',
      operationId: 'logoutUser',
      security: [{ authToken: [] }],
    },
  })
  .post('/api/admin/login', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.adminLoginQuery,
    response: { 200: ApiModel.adminLoginResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Admin login',
      description: 'Login as an administrator',
      operationId: 'adminLogin',
    },
  })
  .post('/api/csrf-token', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Get CSRF token',
      description: 'Get a CSRF token for form submissions',
      operationId: 'getCsrfToken',
    },
  })
  .get('/api/quotes', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getQuotesResponse200, 500: t.Void() },
    detail: {
      tags: ['pizza-text'],
      summary: 'Get pizza quotes',
      description: 'Returns a list of pizza-related quotes',
      operationId: 'getQuotes',
    },
  })
  .get('/api/names', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getNamesResponse200, 500: t.Void() },
    detail: {
      tags: ['pizza-text'],
      summary: 'Get classical names',
      description: 'Returns a list of classical names for pizza naming',
      operationId: 'getNames',
    },
  })
  .get('/api/adjectives', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getAdjectivesResponse200, 500: t.Void() },
    detail: {
      tags: ['pizza-text'],
      summary: 'Get adjectives',
      description: 'Returns a list of adjectives for pizza naming',
      operationId: 'getAdjectives',
    },
  })
  .get('/api/config', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getConfigResponse200, 500: t.Void() },
    detail: {
      tags: ['system'],
      summary: 'Get application configuration',
      description: 'Get the current application configuration',
      operationId: 'getConfig',
    },
  })
  .get('/api/status/:status', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getStatusParams,
    response: { default: t.Void() },
    detail: {
      tags: ['httptesting'],
      summary: 'Return specific status code',
      description:
        'Returns the specified HTTP status code. The status code must be between 100 and 599 (inclusive). Any values outside this range will result in a 400 Bad Request response.',
      operationId: 'getStatus',
    },
  })
  .get('/api/bytes/:n', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBytesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['httptesting'],
      summary: 'Get random bytes',
      description: 'Returns n random bytes',
      operationId: 'getBytes',
    },
  })
  .get('/api/delay/:delay', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDelayParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['httptesting'],
      summary: 'Delayed response',
      description: 'Delays the response for the specified time',
      operationId: 'getDelay',
    },
  })
  .get('/api/get', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['httptesting'],
      summary: 'Simple GET endpoint',
      description: 'Test endpoint for GET requests',
      operationId: 'httpGet',
    },
  })
  .delete('/api/delete', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['httptesting'],
      summary: 'Simple DELETE endpoint',
      description: 'Test endpoint for DELETE requests',
      operationId: 'httpDelete',
    },
  })
  .post('/api/post', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['httptesting'],
      summary: 'Echo POST data',
      description: 'Returns the POSTed data back in the response',
      operationId: 'httpPost',
    },
  })
  .put('/api/put', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['httptesting'],
      summary: 'Echo PUT data',
      description: 'Returns the PUT data back in the response',
      operationId: 'httpPut',
    },
  })
  .patch('/api/patch', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['httptesting'],
      summary: 'Echo PATCH data',
      description: 'Returns the PATCH data back in the response',
      operationId: 'httpPatch',
    },
  })
  .get('/api/cookies', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getCookiesResponse200 },
    detail: {
      tags: ['httptesting'],
      summary: 'Get cookies',
      description: 'Returns all the cookies sent with the request',
      operationId: 'getCookies',
    },
  })
  .post('/api/cookies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.setCookiesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['httptesting'],
      summary: 'Set cookies',
      description: 'Sets cookies according to query parameters',
      operationId: 'setCookies',
    },
  })
  .get('/api/headers', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getHeadersResponse200 },
    detail: {
      tags: ['httptesting'],
      summary: 'Get request headers',
      description: 'Returns the headers sent with the request',
      operationId: 'getHeaders',
    },
  })
  .get('/api/basic-auth/:username/:password', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.basicAuthParams,
    response: { 200: ApiModel.basicAuthResponse200 },
    detail: {
      tags: ['httptesting'],
      summary: 'Basic auth test',
      description: 'Test endpoint for basic auth',
      operationId: 'basicAuth',
    },
  })
  .get('/api/json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getJsonQuery,
    response: { 200: ApiModel.getJsonResponse200 },
    detail: {
      tags: ['httptesting'],
      summary: 'Query params as JSON',
      description: 'Returns the query parameters as JSON',
      operationId: 'getJson',
    },
  })
  .get('/api/xml', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getXmlQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['httptesting'],
      summary: 'Query params as XML',
      description: 'Returns the query parameters as XML',
      operationId: 'getXml',
    },
  })
