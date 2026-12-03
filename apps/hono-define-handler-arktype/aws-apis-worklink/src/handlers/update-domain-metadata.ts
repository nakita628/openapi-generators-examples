import { Hono } from 'hono'
import { postUpdateDomainMetadataHandler } from '../routes'

export const updateDomainMetadataHandler = new Hono().post(
  '/updateDomainMetadata',
  postUpdateDomainMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
