import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TypeaheadListRequestSchema } from '../components'

export const resourceTypeaheadUrlPathPlaceholderHandler = new Hono().get(
  '/resource_typeahead_url_path_placeholder',
  sValidator('json', Schema.toStandardSchemaV1(TypeaheadListRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
