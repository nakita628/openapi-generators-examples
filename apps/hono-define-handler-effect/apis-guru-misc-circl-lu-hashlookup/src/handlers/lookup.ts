import { Hono } from 'hono'
import {
  getLookupMd5Md5Handler,
  getLookupSha1Sha1Handler,
  getLookupSha256Sha256Handler,
} from '../routes'

export const lookupHandler = new Hono()
  .get(
    '/lookup/md5/:md5',
    getLookupMd5Md5Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lookup/sha1/:sha1',
    getLookupSha1Sha1Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lookup/sha256/:sha256',
    getLookupSha256Sha256Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
