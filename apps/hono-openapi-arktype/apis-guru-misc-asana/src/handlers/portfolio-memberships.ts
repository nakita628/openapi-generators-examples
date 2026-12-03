import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PortfolioMembershipCompactSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const portfolioMembershipsHandler = new Hono()
  .get(
    '/portfolio_memberships',
    describeRoute({
      description:
        'Returns a list of portfolio memberships in compact representation. You must specify `portfolio`, `portfolio` and `user`, or `workspace` and `user`.',
      operationId: 'getPortfolioMemberships',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': type(PortfolioMembershipCompactSchema).array() })),
            },
          },
          description: 'Successfully retrieved portfolio memberships.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get multiple portfolio memberships',
      tags: ['Portfolio memberships'],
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
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portfolio_memberships/:portfolio_membership_gid',
    describeRoute({
      description: 'Returns the complete portfolio record for a single portfolio membership.',
      operationId: 'getPortfolioMembership',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': PortfolioMembershipCompactSchema })),
            },
          },
          description: 'Successfully retrieved the requested portfolio membership.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get a portfolio membership',
      tags: ['Portfolio memberships'],
    }),
    validator('param', type({ portfolio_membership_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
