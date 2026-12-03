import { Elysia } from 'elysia'
import {
  DeprecatedPortfolioMembershipCompactSchema,
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  PortfolioCompactSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { PortfolioMembershipsModel } from './model'

export const portfolioMemberships = new Elysia()
  .model({
    DeprecatedPortfolioMembershipCompact: DeprecatedPortfolioMembershipCompactSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    PortfolioCompact: PortfolioCompactSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/portfolio_memberships', ({ query }) => { throw new Error('Not implemented') }, {
    query: PortfolioMembershipsModel.getPortfolioMembershipsQuery,
    response: {
      200: PortfolioMembershipsModel.getPortfolioMembershipsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Portfolio memberships'],
      summary: 'Get multiple portfolio memberships',
      description:
        'Returns a list of portfolio memberships in compact representation. You must specify `portfolio`, `portfolio` and `user`, or `workspace` and `user`.',
      operationId: 'getPortfolioMemberships',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/portfolio_memberships/:portfolio_membership_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortfolioMembershipsModel.getPortfolioMembershipParams,
    query: PortfolioMembershipsModel.getPortfolioMembershipQuery,
    response: {
      200: PortfolioMembershipsModel.getPortfolioMembershipResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Portfolio memberships'],
      summary: 'Get a portfolio membership',
      description: 'Returns the complete portfolio record for a single portfolio membership.',
      operationId: 'getPortfolioMembership',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
