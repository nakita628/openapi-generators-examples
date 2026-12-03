import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HTTPValidationErrorSchema, JSONWebTokenSchema } from '../components'

export const getTokenHandler = new Hono()
  .get(
    '/getToken',
    describeRoute({
      description:
        'This is the first function you should call. \n\nIf you are accessing our API through a third party provider they will handle authenticating to our API for you \nand you will not need call this function or retrieve a JSON Web Token. \n\nAll other functions require the JSON Web Token (JWT) from this function to \nbe incuded in their arguments. The value of the "token" field is the actual JWT and any other values in the returned JSON\nare metadata there for your convenience. Tokens are valid for a default of 1 hour (3600 seconds). If you try calling an\nAPI endpoint with a missing, invalid, or expired JWT it will return a HTTP 403 code. You would then need to call this end point\nto get a new token.',
      operationId: 'makeToken_getToken_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JSONWebTokenSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Get a JWT from your API credentials',
      tags: ['Authentication'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String, apiKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getToken',
    describeRoute({
      description:
        'This is the first function you should call. \n\nIf you are accessing our API through a third party provider they will handle authenticating to our API for you \nand you will not need call this function or retrieve a JSON Web Token. \n\nAll other functions require the JSON Web Token (JWT) from this function to \nbe incuded in their arguments. The value of the "token" field is the actual JWT and any other values in the returned JSON\nare metadata there for your convenience. Tokens are valid for a default of 1 hour (3600 seconds). If you try calling an\nAPI endpoint with a missing, invalid, or expired JWT it will return a HTTP 403 code. You would then need to call this end point\nto get a new token.',
      operationId: 'makeToken_getToken_post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JSONWebTokenSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Get a JWT from your API credentials',
      tags: ['Authentication'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String, apiKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
