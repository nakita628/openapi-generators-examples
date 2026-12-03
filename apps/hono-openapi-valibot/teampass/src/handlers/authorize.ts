import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('json', v.object({ login: v.string(), password: v.string(), apikey: v.string() })),
  validator('form', v.object({ login: v.string(), password: v.string(), apikey: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
