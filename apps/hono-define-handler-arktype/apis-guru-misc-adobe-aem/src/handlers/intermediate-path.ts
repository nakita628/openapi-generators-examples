import { Hono } from 'hono'
import {
  postIntermediatePathAuthorizableIdKsHtmlHandler,
  getIntermediatePathAuthorizableIdKsJsonHandler,
  getIntermediatePathAuthorizableIdKeystoreStoreP12Handler,
} from '../routes'

export const intermediatePathHandler = new Hono()
  .post(
    '/:intermediatePath/:authorizableId.ks.html',
    postIntermediatePathAuthorizableIdKsHtmlHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:intermediatePath/:authorizableId.ks.json',
    getIntermediatePathAuthorizableIdKsJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:intermediatePath/:authorizableId/keystore/store.p12',
    getIntermediatePathAuthorizableIdKeystoreStoreP12Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
