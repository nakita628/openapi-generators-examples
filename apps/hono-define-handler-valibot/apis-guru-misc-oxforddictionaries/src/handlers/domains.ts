import { Hono } from 'hono'
import {
  getDomainsSourceDomainsLanguageTargetDomainsLanguageHandler,
  getDomainsSourceLanguageHandler,
} from '../routes'

export const domainsHandler = new Hono()
  .get(
    '/domains/:source_domains_language/:target_domains_language',
    getDomainsSourceDomainsLanguageTargetDomainsLanguageHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:source_language',
    getDomainsSourceLanguageHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
