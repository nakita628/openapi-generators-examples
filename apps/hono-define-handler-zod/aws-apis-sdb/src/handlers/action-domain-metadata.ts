import { Hono } from 'hono'
import { getActionDomainMetadataHandler, postActionDomainMetadataHandler } from '../routes'

export const actionDomainMetadataHandler = new Hono()
  .get(
    '/#Action=DomainMetadata',
    getActionDomainMetadataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DomainMetadata',
    postActionDomainMetadataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
