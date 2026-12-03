import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LoginSchema,
  TokenBodySchema,
  BadRequestErrorResponse,
  InternalServerErrorResponse,
  TokenResponse,
} from '../components'

export const enterpriseHandler = new Hono()
  .post(
    '/enterprise/auth/obtain/',
    describeRoute({
      description:
        'The received token should be used for authenticated requests by including in the Authorization header as `Authorization: JWT <token>`.\n',
      responses: {
        '200': TokenResponse,
        '400': BadRequestErrorResponse,
        '500': InternalServerErrorResponse,
      },
      security: [],
      summary: 'Enterprise user authentication',
      tags: ['Login'],
    }),
    validator('json', Schema.toStandardSchemaV1(LoginSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprise/auth/refresh/',
    describeRoute({
      responses: {
        '200': TokenResponse,
        '400': BadRequestErrorResponse,
        '500': InternalServerErrorResponse,
      },
      security: [],
      summary: 'Enterprise token refresh',
      tags: ['Login'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenBodySchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprise/auth/revoke/',
    describeRoute({
      responses: {
        '200': TokenResponse,
        '400': BadRequestErrorResponse,
        '500': InternalServerErrorResponse,
      },
      security: [],
      summary: 'Enterprise token revokation',
      tags: ['Login'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenBodySchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprise/auth/verify/',
    describeRoute({
      description: 'Check for the validity of a user token.\n',
      responses: {
        '200': TokenResponse,
        '400': BadRequestErrorResponse,
        '500': InternalServerErrorResponse,
      },
      security: [],
      summary: 'Enterprise token verification',
      tags: ['Login'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenBodySchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
