import { Hono } from 'hono'
import {
  getIdentifierMapperSourceTargetIndexHandler,
  getIdentifierPrefixesIndexHandler,
  getIdentifierPrefixesContractUriHandler,
  getIdentifierPrefixesExpandIdHandler,
} from '../routes'

export const identifierHandler = new Hono()
  .get(
    '/identifier/mapper/:source/:target/',
    getIdentifierMapperSourceTargetIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/identifier/prefixes/',
    getIdentifierPrefixesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/identifier/prefixes/contract/:uri',
    getIdentifierPrefixesContractUriHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/identifier/prefixes/expand/:id',
    getIdentifierPrefixesExpandIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
