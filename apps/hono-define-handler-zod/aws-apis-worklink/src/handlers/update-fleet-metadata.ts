import { Hono } from 'hono'
import { postUpdateFleetMetadataHandler } from '../routes'

export const updateFleetMetadataHandler = new Hono().post(
  '/UpdateFleetMetadata',
  postUpdateFleetMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
