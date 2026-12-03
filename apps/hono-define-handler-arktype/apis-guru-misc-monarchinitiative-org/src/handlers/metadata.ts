import { Hono } from 'hono'
import { getMetadataDatasetsHandler } from '../routes'

export const metadataHandler = new Hono().get(
  '/metadata/datasets',
  getMetadataDatasetsHandler(async (c) => { throw new Error('Not implemented') }),
)
