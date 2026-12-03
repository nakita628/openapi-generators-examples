import { Hono } from 'hono'
import { getActionMetadataUrlPathPlaceholderHandler } from '../routes'

export const actionMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/action.metadata_url_path_placeholder',
  getActionMetadataUrlPathPlaceholderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
