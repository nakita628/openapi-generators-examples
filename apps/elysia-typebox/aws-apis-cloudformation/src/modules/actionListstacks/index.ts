import { Elysia, t } from 'elysia'
import { ActionListstacksModel } from './model'

export const actionListstacks = new Elysia()
  .get('/#Action=ListStacks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListstacksModel.GET_ListStacksQuery,
    headers: ActionListstacksModel.GET_ListStacksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns the summary information for stacks whose status matches the specified StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days after the stack is deleted. If no StackStatusFilter is specified, summary information for all stacks is returned (including existing stacks and stacks that have been deleted).',
      operationId: 'GET_ListStacks',
    },
  })
  .post('/#Action=ListStacks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListstacksModel.POST_ListStacksQuery,
    headers: ActionListstacksModel.POST_ListStacksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns the summary information for stacks whose status matches the specified StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days after the stack is deleted. If no StackStatusFilter is specified, summary information for all stacks is returned (including existing stacks and stacks that have been deleted).',
      operationId: 'POST_ListStacks',
    },
  })
