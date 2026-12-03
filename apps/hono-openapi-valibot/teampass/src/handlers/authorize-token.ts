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

export const authorizeTokenHandler = new Hono().post(
  '/authorizeToken',
  describeRoute({
    operationId: 'authorizeToken',
    summary: 'Get a JWT from a Personal Access Token (OAuth2/SSO users)',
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
    v.object({ login: v.string(), token: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)) }),
  ),
  validator(
    'form',
    v.object({ login: v.string(), token: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
