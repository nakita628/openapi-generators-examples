import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(
                z.object({ data: z.array(PortfolioMembershipCompactSchema).exactOptional() }),
              ),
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
      z.object({
        portfolio: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        user: z.string().exactOptional(),
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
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
              schema: resolver(
                z.object({ data: PortfolioMembershipCompactSchema.exactOptional() }),
              ),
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
    validator('param', z.object({ portfolio_membership_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
