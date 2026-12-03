import { Elysia, t } from 'elysia'
import { ActionDeletechangesetModel } from './model'

export const actionDeletechangeset = new Elysia()
  .get('/#Action=DeleteChangeSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletechangesetModel.GET_DeleteChangeSetQuery,
    headers: ActionDeletechangesetModel.GET_DeleteChangeSetHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified change set. Deleting change sets ensures that no one executes the wrong change set.</p> <p>If the call successfully completes, CloudFormation successfully deleted the change set.</p> <p>If <code>IncludeNestedStacks</code> specifies <code>True</code> during the creation of the nested change set, then <code>DeleteChangeSet</code> will delete all change sets that belong to the stacks hierarchy and will also delete all change sets for nested stacks with the status of <code>REVIEW_IN_PROGRESS</code>.</p>',
      operationId: 'GET_DeleteChangeSet',
    },
  })
  .post('/#Action=DeleteChangeSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletechangesetModel.POST_DeleteChangeSetQuery,
    headers: ActionDeletechangesetModel.POST_DeleteChangeSetHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified change set. Deleting change sets ensures that no one executes the wrong change set.</p> <p>If the call successfully completes, CloudFormation successfully deleted the change set.</p> <p>If <code>IncludeNestedStacks</code> specifies <code>True</code> during the creation of the nested change set, then <code>DeleteChangeSet</code> will delete all change sets that belong to the stacks hierarchy and will also delete all change sets for nested stacks with the status of <code>REVIEW_IN_PROGRESS</code>.</p>',
      operationId: 'POST_DeleteChangeSet',
    },
  })
