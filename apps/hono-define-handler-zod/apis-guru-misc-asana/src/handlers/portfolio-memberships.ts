import { Hono } from 'hono'
import {
  getPortfolioMembershipsHandler,
  getPortfolioMembershipsPortfolioMembershipGidHandler,
} from '../routes'

export const portfolioMembershipsHandler = new Hono()
  .get(
    '/portfolio_memberships',
    getPortfolioMembershipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/portfolio_memberships/:portfolio_membership_gid',
    getPortfolioMembershipsPortfolioMembershipGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
