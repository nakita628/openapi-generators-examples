import { Hono } from 'hono'
import { getModalFormTypeaheadUrlPathPlaceholderHandler } from '../routes'

export const modalFormTypeaheadUrlPathPlaceholderHandler = new Hono().get(
  '/modal_form_typeahead_url_path_placeholder',
  getModalFormTypeaheadUrlPathPlaceholderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
