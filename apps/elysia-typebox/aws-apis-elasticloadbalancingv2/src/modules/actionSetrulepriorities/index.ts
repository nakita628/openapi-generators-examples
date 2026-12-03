import { Elysia, t } from 'elysia'
import { RuleArnSchema, RulePrioritySchema, RulePriorityPairSchema } from '../../components/schemas'
import { ActionSetruleprioritiesModel } from './model'

export const actionSetrulepriorities = new Elysia()
  .model({
    RuleArn: RuleArnSchema,
    RulePriority: RulePrioritySchema,
    RulePriorityPair: RulePriorityPairSchema,
  })
  .get('/#Action=SetRulePriorities', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetruleprioritiesModel.GET_SetRulePrioritiesQuery,
    headers: ActionSetruleprioritiesModel.GET_SetRulePrioritiesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Sets the priorities of the specified rules.</p> <p>You can reorder the rules as long as there are no priority conflicts in the new order. Any existing rules that you do not specify retain their current priority.</p>',
      operationId: 'GET_SetRulePriorities',
    },
  })
  .post('/#Action=SetRulePriorities', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetruleprioritiesModel.POST_SetRulePrioritiesQuery,
    headers: ActionSetruleprioritiesModel.POST_SetRulePrioritiesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Sets the priorities of the specified rules.</p> <p>You can reorder the rules as long as there are no priority conflicts in the new order. Any existing rules that you do not specify retain their current priority.</p>',
      operationId: 'POST_SetRulePriorities',
    },
  })
