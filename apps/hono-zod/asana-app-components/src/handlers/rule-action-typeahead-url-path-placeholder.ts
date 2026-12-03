import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TypeaheadListRequestSchema } from '../components'

export const ruleActionTypeaheadUrlPathPlaceholderHandler = new Hono().get(
  '/rule_action_typeahead_url_path_placeholder',
  sValidator('json', TypeaheadListRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
