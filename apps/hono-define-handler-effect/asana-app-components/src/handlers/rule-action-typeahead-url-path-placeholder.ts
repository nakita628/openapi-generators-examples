import { Hono } from 'hono'
import { getRuleActionTypeaheadUrlPathPlaceholderHandler } from '../routes'

export const ruleActionTypeaheadUrlPathPlaceholderHandler = new Hono().get(
  '/rule_action_typeahead_url_path_placeholder',
  getRuleActionTypeaheadUrlPathPlaceholderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
