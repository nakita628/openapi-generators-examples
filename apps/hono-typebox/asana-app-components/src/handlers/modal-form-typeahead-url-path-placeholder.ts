import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TypeaheadListRequestSchema } from '../components'

export const modalFormTypeaheadUrlPathPlaceholderHandler = new Hono().get(
  '/modal_form_typeahead_url_path_placeholder',
  tbValidator('json', TypeaheadListRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
