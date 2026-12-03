import { Hono } from 'hono'
import { postUpdateMediaStorageConfigurationHandler } from '../routes'

export const updateMediaStorageConfigurationHandler = new Hono().post(
  '/updateMediaStorageConfiguration',
  postUpdateMediaStorageConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
