import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NextPageSchema,
  DeprecatedPortfolioMembershipCompactSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const portfolioMembershipsHandler = new Hono()
  .get(
    '/portfolio_memberships',
    describeRoute({
      summary: 'Get multiple portfolio memberships',
      description:
        'Returns a list of portfolio memberships in compact representation. You must specify `portfolio`, `portfolio` and `user`, or `workspace` and `user`.',
      tags: ['Portfolio memberships'],
      operationId: 'getPortfolioMemberships',
      responses: {
        '200': {
          description: 'Successfully retrieved portfolio memberships.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type(DeprecatedPortfolioMembershipCompactSchema).array(),
                  'next_page?': NextPageSchema,
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator(
      'query',
      type({
        'portfolio?': 'string',
        'workspace?': 'string',
        'user?': 'string',
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': 'string',
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'access_level' | 'offset' | 'path' | 'portfolio' | 'portfolio.name' | 'portfolio.resource_subtype' | 'uri' | 'user' | 'user.name'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portfolio_memberships/:portfolio_membership_gid',
    describeRoute({
      summary: 'Get a portfolio membership',
      description: 'Returns the complete portfolio record for a single portfolio membership.',
      tags: ['Portfolio memberships'],
      operationId: 'getPortfolioMembership',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested portfolio membership.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': DeprecatedPortfolioMembershipCompactSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', type({ portfolio_membership_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'access_level' | 'portfolio' | 'portfolio.name' | 'portfolio.resource_subtype' | 'user' | 'user.name'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
