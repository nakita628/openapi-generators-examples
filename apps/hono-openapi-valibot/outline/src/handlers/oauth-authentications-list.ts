import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PaginationSchema,
  OAuthAuthenticationSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const oauthAuthenticationsListHandler = new Hono().post(
  '/oauthAuthentications.list',
  describeRoute({
    tags: ['OAuthAuthentications'],
    summary: 'List accessible OAuth authentications',
    description:
      'List all OAuth authentications for the current user. These represent the third-party applications that the user has authorized to access their account.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  data: v.array(OAuthAuthenticationSchema),
                  policies: v.array(PolicySchema),
                  pagination: PaginationSchema,
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'oauthAuthenticationsList',
  }),
  validator('json', PaginationSchema),
  (c) => { throw new Error('Not implemented') },
)
