import { t, type UnwrapSchema } from 'elysia'
import { DoughSchema, IngredientSchema, RatingSchema } from '../../components/schemas'

export const ApiModel = {
  getPizzaByIdParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getIngredientsByTypeParams: t.Object({
    type: t.UnionEnum(['olive_oil', 'tomato', 'mozzarella', 'topping'], { default: undefined }),
  }),
  getIngredientsByTypeResponse200: t.Object({ ingredients: t.Optional(t.Array(IngredientSchema)) }),
  getDoughsResponse200: t.Object({ doughs: t.Optional(t.Array(DoughSchema)) }),
  getToolsResponse200: t.Object({ tools: t.Optional(t.Array(t.String())) }),
  getRatingsResponse200: t.Object({ ratings: t.Optional(t.Array(RatingSchema)) }),
  getRatingByIdParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  updateRatingParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  deleteRatingParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  patchRatingParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  registerUserBody: t.Object({ username: t.String({ maxLength: 32 }), password: t.String() }),
  registerUserResponse201: t.Object({
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    username: t.Optional(t.String()),
  }),
  loginUserQuery: t.Object({ set_cookie: t.Optional(t.Boolean()) }),
  loginUserBody: t.Object({
    username: t.String(),
    password: t.String(),
    csrf: t.Optional(t.String()),
  }),
  loginUserResponse200: t.Object({ token: t.Optional(t.String()) }),
  adminLoginQuery: t.Object({ user: t.String(), password: t.String() }),
  adminLoginResponse200: t.Object({ token: t.Optional(t.String()) }),
  getQuotesResponse200: t.Object({ quotes: t.Optional(t.Array(t.String())) }),
  getNamesResponse200: t.Object({ names: t.Optional(t.Array(t.String())) }),
  getAdjectivesResponse200: t.Object({ adjectives: t.Optional(t.Array(t.String())) }),
  getConfigResponse200: t.Record(t.String(), t.String()),
  getStatusParams: t.Object({ status: t.Integer({ minimum: 100, maximum: 599 }) }),
  getBytesParams: t.Object({ n: t.Integer({ minimum: 0, maximum: 9007199254740991 }) }),
  getDelayParams: t.Object({ delay: t.String() }),
  getCookiesResponse200: t.Object({ cookies: t.Optional(t.Record(t.String(), t.String())) }),
  setCookiesQuery: t.Object({ cookieName: t.Optional(t.String()) }),
  getHeadersResponse200: t.Object({ headers: t.Optional(t.Record(t.String(), t.String())) }),
  basicAuthParams: t.Object({ username: t.String(), password: t.String() }),
  basicAuthResponse200: t.Object({
    user: t.Optional(t.String()),
    password: t.Optional(t.String()),
    authenticated: t.Optional(t.Boolean()),
  }),
  getJsonQuery: t.Object({ param: t.Optional(t.String()) }),
  getJsonResponse200: t.Record(t.String(), t.String()),
  getXmlQuery: t.Object({ param: t.Optional(t.String()) }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
