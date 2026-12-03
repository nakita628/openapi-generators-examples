import { Hono } from 'hono'
import {
  getTeamsCurrentCustomDomainsHandler,
  postTeamsCurrentCustomDomainsHandler,
  deleteTeamsCurrentCustomDomainsDomainIdHandler,
} from '../routes'

export const teamsHandler = new Hono()
  .get(
    '/teams/current/custom_domains',
    getTeamsCurrentCustomDomainsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams/current/custom_domains',
    postTeamsCurrentCustomDomainsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teams/current/custom_domains/:domain_id',
    deleteTeamsCurrentCustomDomainsDomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
