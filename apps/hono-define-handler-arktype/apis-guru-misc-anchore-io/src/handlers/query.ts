import { Hono } from 'hono'
import {
  getQueryImagesByPackageHandler,
  getQueryImagesByVulnerabilityHandler,
  getQueryVulnerabilitiesHandler,
} from '../routes'

export const queryHandler = new Hono()
  .get(
    '/query/images/by_package',
    getQueryImagesByPackageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/query/images/by_vulnerability',
    getQueryImagesByVulnerabilityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/query/vulnerabilities',
    getQueryVulnerabilitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
