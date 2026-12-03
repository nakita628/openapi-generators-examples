import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { Oauth2Model } from './model'

export const oauth2 = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/oauth2/:idp_name/login', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.login_oauth2__idp_name__login_getParams,
    query: Oauth2Model.login_oauth2__idp_name__login_getQuery,
    response: {
      200: Oauth2Model.login_oauth2__idp_name__login_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: { tags: [], summary: 'Login', operationId: 'login_oauth2__idp_name__login_get' },
  })
  .post('/oauth2/:idp_name/login', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.login_oauth2__idp_name__login_postParams,
    query: Oauth2Model.login_oauth2__idp_name__login_postQuery,
    response: {
      200: Oauth2Model.login_oauth2__idp_name__login_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: { tags: [], summary: 'Login', operationId: 'login_oauth2__idp_name__login_post' },
  })
  .get('/oauth2/:idp_name/tokens', ({ params, query, cookie }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.create_tokens_oauth2__idp_name__tokens_getParams,
    query: Oauth2Model.create_tokens_oauth2__idp_name__tokens_getQuery,
    cookie: Oauth2Model.create_tokens_oauth2__idp_name__tokens_getCookie,
    response: {
      200: Oauth2Model.create_tokens_oauth2__idp_name__tokens_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: [],
      summary: 'Create Tokens',
      operationId: 'create_tokens_oauth2__idp_name__tokens_get',
    },
  })
