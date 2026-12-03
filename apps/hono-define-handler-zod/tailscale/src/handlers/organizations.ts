import { Hono } from 'hono'
import {
  getOrganizationsOrganizationTailnetsHandler,
  postOrganizationsOrganizationTailnetsHandler,
} from '../routes'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:organization/tailnets',
    getOrganizationsOrganizationTailnetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization/tailnets',
    postOrganizationsOrganizationTailnetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
