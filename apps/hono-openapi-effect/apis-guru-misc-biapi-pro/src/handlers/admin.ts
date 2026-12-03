import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const adminHandler = new Hono().post(
  '/admin/jwt',
  describeRoute({
    description:
      'This endpoint generates a new jwt manage token. It requires an admin manage token to be used<br><br>',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(Schema.Struct({}), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ]).check(
                  Schema.makeFilter((input) =>
                    ['jwt_token', 'payload'].every((key) => key in input),
                  ),
                ),
              ),
            ),
          },
          jwt_token: {
            examples: {
              response: {
                value:
                  'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE1Mzg1OTUwODYsInR5cGUiOiJtYW5hZ2VfdG9rZW4iLCJhdWQiOiJsb2NhbGhvc3Q6MzE1OCIsImV4cCI6MTUzODU5NTE0Niwic2NvcGUiOiJjb25maWcifQ.Z-ygtorGB3yitd2MNias9r3dPojPh4yxFKO5uVM0NhEty5UhnwkqSZA29JKZKmTc7mUSDc30THFIL-VkHBOu2gfxv3fjrZ9R35jo29H_TEYpxiOxxl0m5jLxDn4KEoWpDCiuwkoEdklVJCOMFGC_Sp3uZ89C82OZ_-7CDExnA99FPKbJpVVHaIQdlmOAATHG-KvRJKJu7j2wIUSpIZ3flIqav9dBtaHbjaI-K0WTSC-a13gdzHJKhHmReKWNL8cOMIziPrUx4zv57_DSLWSI2e2FJ_SKbiEAgHcfEmnwktPwTeAdJhgUq5UVH1EP71NkpTQQL4SzHi3tlKmsG3SCbg',
              },
            },
          },
          payload: {
            examples: {
              response: {
                value: {
                  aud: 'localhost:3158',
                  exp: 1538595146,
                  iat: 1538595086,
                  scope: 'config',
                  type: 'manage_token',
                },
              },
            },
          },
        },
        description: '',
      },
    },
    summary: 'Generate a jwt manage token',
    tags: ['Authentication'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        duration: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                "number of minute before the token expiration (0 for token that won't expire unless the client application is deleted) (default: 1)",
            }),
        ),
        scope: Schema.optionalKey(
          Schema.String.annotate({
            description: 'scope requested for the token (default: config)',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
