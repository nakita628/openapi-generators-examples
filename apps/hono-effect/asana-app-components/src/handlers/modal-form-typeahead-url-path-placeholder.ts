import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TypeaheadListRequestSchema } from '../components'

export const modalFormTypeaheadUrlPathPlaceholderHandler = new Hono().get(
  '/modal_form_typeahead_url_path_placeholder',
  sValidator('json', Schema.toStandardSchemaV1(TypeaheadListRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
