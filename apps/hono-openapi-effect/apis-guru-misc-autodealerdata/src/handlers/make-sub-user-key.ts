import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  EndpointListSchema,
  HTTPValidationErrorSchema,
  SubUserJSONWebTokenSchema,
} from '../components'

export const makeSubUserKeyHandler = new Hono().post(
  '/makeSubUserKey',
  describeRoute({
    description:
      'This endpoint is only fully available to users with a paid plan. Users on Basic or Trial plans may only create keys valid on the "localhost" domain.\nThis endpoint creates an API key that can be embedded in frontend applications such as web pages that allow your users to directly make API calls. \nThe "endpoints" value is an array of strings that name the allowed endpoints that may be called using the Sub User Key. Passing a "*" value in the array will allow\nall endpoints that require a JWT (JSON Web Token) to be called by the Sub User Key. The keys are valid for as long as your account is valid or you revoke the Sub User Key.\nAll API calls made by the Sub User Keys are billed to your account. Additionally you should not call this endpoint or the /revokeSubUserKey endpoint at a combined rate \nhigher than once per second. ',
    operationId: 'makeSubUserKey_makeSubUserKey_post',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SubUserJSONWebTokenSchema)),
          },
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
    summary:
      'Generate a Sub User Key that can be used by your users to make API calls in frontend applications.',
    tags: ['Authentication'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        apiID: Schema.String,
        apiKey: Schema.String,
        siteName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('localhost'))),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(EndpointListSchema)),
  (c) => { throw new Error('Not implemented') },
)
