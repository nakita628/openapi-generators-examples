import { Hono } from 'hono'
import { getResourceTypeaheadUrlPathPlaceholderHandler } from '../routes'

export const resourceTypeaheadUrlPathPlaceholderHandler = new Hono().get(
  '/resource_typeahead_url_path_placeholder',
  getResourceTypeaheadUrlPathPlaceholderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
