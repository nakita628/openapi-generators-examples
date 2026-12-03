import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TypeaheadListRequestSchema } from '../components'

export const ruleActionTypeaheadUrlPathPlaceholderHandler = new Hono().get(
  '/rule_action_typeahead_url_path_placeholder',
  sValidator('json', Schema.toStandardSchemaV1(TypeaheadListRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
