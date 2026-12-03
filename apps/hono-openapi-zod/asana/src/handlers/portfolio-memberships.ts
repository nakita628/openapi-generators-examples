import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  data: z.array(DeprecatedPortfolioMembershipCompactSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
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
      z.object({
        portfolio: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        user: z.string().exactOptional(),
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'access_level',
                'offset',
                'path',
                'portfolio',
                'portfolio.name',
                'portfolio.resource_subtype',
                'uri',
                'user',
                'user.name',
              ]),
            ),
          )
          .exactOptional(),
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
              schema: resolver(
                z.object({ data: DeprecatedPortfolioMembershipCompactSchema.exactOptional() }),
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
    validator('param', z.object({ portfolio_membership_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'access_level',
                'portfolio',
                'portfolio.name',
                'portfolio.resource_subtype',
                'user',
                'user.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
