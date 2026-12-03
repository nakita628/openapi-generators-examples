import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProblemDetailResponseSchema, TokenRequestSchema, TokenResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const oauth2Handler = new Hono().post(
  '/oauth2/api/v1/token',
  describeRoute({
    tags: ['Authorization Token'],
    summary: 'Create Access Token',
    description: 'Generate OAuth 2.0 access tokens based on request parameters.',
    operationId: 'generateToken',
    responses: {
      '200': {
        description: 'Returns a token response.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TokenResponseSchema)),
            examples: {
              'Token Response': {
                description: 'Token Response',
                value: {
                  access_token:
                    'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6IjM0MDk5YjQxYThkZTY1ZTJmNTAwMzQ3MmQ0M2Q5ZDBhZjI2MWIzN2IifQ.eyJpc3MiOiIvdG9rZW4iLCJzdWIiOiJwcm9kdGVzdGVyIiwiZXhwIjoxNzA5NzczMjgyLCJpYXQiOjE3MDk2ODY4ODIsInNjb3BlIjoiZWNoby5yZWFkIGVjaG8ud3JpdGUiLCJjc2lkIjoicHJvZHRlc3RlciIsImFjY291bnRJZCI6IlU0NjM3NyJ9.HDfltwI2xOYYnCRgjefujhU2h5lcQCvuvtNuCVSeq26IydAvMiv_QccmcBvsMSHKYjH6nvA1r_5f7R3Jsc46_d1YMArcFfE33mj_qj9GYml-B_8634vLdD104abB-DU2J4a7yW1YwN61hYwPGWueps_UsnKnxf-Iaj6ELxtPBRl4NOEC8vJZ9nfhL81t4L5N_f-skXbpcLcArZaBtxqXvI1z4ClJd9L1-9pJ_3DPUp0s3VHnDCnx2wBkLY_pPEcnP52Ms_gppSHLXn_x5OLL82kbxWSlhbX9fvogj0AtHJDvhWNwTFk8Az57MSsPBAZMf4rsx-LY1ZK9bNSlQNb2W-BuqotDwwPwIZNB9en_6p0KoJFFEQu0dTSJAxGjfMeADQc6ZduHFzyNeOTpnh2oPfRK7JrsLGuGvbQ_M7taKEiDV49gpYzjJqVtfuNDAzLARLbj8WPGcUbckSF4pJH5Ipm1FbYhp0DzEgo5VEjZlQU5ChlQGakF4nf9NEIz5Aed',
                  token_type: 'Bearer',
                  scope: 'echo.read echo.write',
                  expires_in: 86399,
                },
              },
            },
          },
        },
      },
      '400': {
        description:
          'Returns a [Problem detail](https://datatracker.ietf.org/doc/html/rfc9457) instance representing a bad request.',
        content: {
          'application/problem+json': {
            schema: resolver(toStandardSchemaV1(ProblemDetailResponseSchema)),
            examples: {
              'Bad request': {
                description: 'Bad request',
                value: { type: '/simple', title: 'Bad Request', status: 400 },
              },
            },
          },
        },
      },
      '500': {
        description:
          'Returns a [Problem detail](https://datatracker.ietf.org/doc/html/rfc9457) instance representing an internal server error.',
        content: {
          'application/problem+json': {
            schema: resolver(toStandardSchemaV1(ProblemDetailResponseSchema)),
            examples: {
              'Internal Server Error': {
                description: 'Internal Server Error',
                value: { type: '/simple', title: 'Internal Server Error', status: 500 },
              },
            },
          },
        },
      },
    },
    security: [{ ssoBearer: [] }],
  }),
  validator('form', toStandardSchemaV1(TokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
