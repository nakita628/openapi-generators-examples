import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  JwtTokenResponse,
  BadRequestResponse,
  UnauthorizedResponse,
  MethodNotAllowedResponse,
  InternalErrorResponse,
  ApiDisabledResponse,
  HttpsRequiredResponse,
} from '../components'

export const authorizeHandler = new Hono().post(
  '/authorize',
  describeRoute({
    operationId: 'authorize',
    summary: 'Get a JWT from login + password + API key',
    security: [],
    responses: {
      '200': JwtTokenResponse,
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': HttpsRequiredResponse,
      '405': MethodNotAllowedResponse,
      '500': InternalErrorResponse,
      '503': ApiDisabledResponse,
    },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({ login: Schema.String, password: Schema.String, apikey: Schema.String }),
    ),
  ),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({ login: Schema.String, password: Schema.String, apikey: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
