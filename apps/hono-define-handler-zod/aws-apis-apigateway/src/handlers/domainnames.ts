import { Hono } from 'hono'
import {
  getDomainnamesDomainNameBasepathmappingsHandler,
  postDomainnamesDomainNameBasepathmappingsHandler,
  getDomainnamesHandler,
  postDomainnamesHandler,
  getDomainnamesDomainNameBasepathmappingsBasePathHandler,
  deleteDomainnamesDomainNameBasepathmappingsBasePathHandler,
  patchDomainnamesDomainNameBasepathmappingsBasePathHandler,
  getDomainnamesDomainNameHandler,
  deleteDomainnamesDomainNameHandler,
  patchDomainnamesDomainNameHandler,
} from '../routes'

export const domainnamesHandler = new Hono()
  .get(
    '/domainnames/:domain_name/basepathmappings',
    getDomainnamesDomainNameBasepathmappingsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domainnames/:domain_name/basepathmappings',
    postDomainnamesDomainNameBasepathmappingsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domainnames',
    getDomainnamesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domainnames',
    postDomainnamesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domainnames/:domain_name/basepathmappings/:base_path',
    getDomainnamesDomainNameBasepathmappingsBasePathHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/domainnames/:domain_name/basepathmappings/:base_path',
    deleteDomainnamesDomainNameBasepathmappingsBasePathHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/domainnames/:domain_name/basepathmappings/:base_path',
    patchDomainnamesDomainNameBasepathmappingsBasePathHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/domainnames/:domain_name',
    getDomainnamesDomainNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/domainnames/:domain_name',
    deleteDomainnamesDomainNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/domainnames/:domain_name',
    patchDomainnamesDomainNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
