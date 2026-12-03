import { Hono } from 'hono'
import { getFormMetadataUrlPathPlaceholderHandler } from '../routes'

export const formMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/form_metadata_url_path_placeholder',
  getFormMetadataUrlPathPlaceholderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
