import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  JSONWebTokenSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { GettokenModel } from './model'

export const gettoken = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    JSONWebToken: JSONWebTokenSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/getToken', ({ query }) => { throw new Error('Not implemented') }, {
    query: GettokenModel.makeToken_getToken_getQuery,
    response: { 200: 'JSONWebToken', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Authentication'],
      summary: 'Get a JWT from your API credentials',
      description:
        'This is the first function you should call. \n\nIf you are accessing our API through a third party provider they will handle authenticating to our API for you \nand you will not need call this function or retrieve a JSON Web Token. \n\nAll other functions require the JSON Web Token (JWT) from this function to \nbe incuded in their arguments. The value of the "token" field is the actual JWT and any other values in the returned JSON\nare metadata there for your convenience. Tokens are valid for a default of 1 hour (3600 seconds). If you try calling an\nAPI endpoint with a missing, invalid, or expired JWT it will return a HTTP 403 code. You would then need to call this end point\nto get a new token.',
      operationId: 'makeToken_getToken_get',
    },
  })
  .post('/getToken', ({ query }) => { throw new Error('Not implemented') }, {
    query: GettokenModel.makeToken_getToken_postQuery,
    response: { 200: 'JSONWebToken', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Authentication'],
      summary: 'Get a JWT from your API credentials',
      description:
        'This is the first function you should call. \n\nIf you are accessing our API through a third party provider they will handle authenticating to our API for you \nand you will not need call this function or retrieve a JSON Web Token. \n\nAll other functions require the JSON Web Token (JWT) from this function to \nbe incuded in their arguments. The value of the "token" field is the actual JWT and any other values in the returned JSON\nare metadata there for your convenience. Tokens are valid for a default of 1 hour (3600 seconds). If you try calling an\nAPI endpoint with a missing, invalid, or expired JWT it will return a HTTP 403 code. You would then need to call this end point\nto get a new token.',
      operationId: 'makeToken_getToken_post',
    },
  })
