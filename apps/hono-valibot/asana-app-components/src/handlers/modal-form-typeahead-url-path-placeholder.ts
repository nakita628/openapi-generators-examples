import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TypeaheadListRequestSchema } from '../components'

export const modalFormTypeaheadUrlPathPlaceholderHandler = new Hono().get(
  '/modal_form_typeahead_url_path_placeholder',
  sValidator('json', TypeaheadListRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
