import { Hono } from 'hono'
import { getWidgetMetadataUrlPathPlaceholderHandler } from '../routes'

export const widgetMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/widget_metadata_url_path_placeholder',
  getWidgetMetadataUrlPathPlaceholderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
