import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TypeaheadListRequestSchema } from '../components'

export const ruleActionTypeaheadUrlPathPlaceholderHandler = new Hono().get(
  '/rule_action_typeahead_url_path_placeholder',
  tbValidator('json', TypeaheadListRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
