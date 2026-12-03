import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCopyoptiongroupModel } from './model'

export const actionCopyoptiongroup = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CopyOptionGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCopyoptiongroupModel.GET_CopyOptionGroupQuery,
    headers: ActionCopyoptiongroupModel.GET_CopyOptionGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Copies the specified option group.',
      operationId: 'GET_CopyOptionGroup',
    },
  })
  .post('/#Action=CopyOptionGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCopyoptiongroupModel.POST_CopyOptionGroupQuery,
    headers: ActionCopyoptiongroupModel.POST_CopyOptionGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Copies the specified option group.',
      operationId: 'POST_CopyOptionGroup',
    },
  })
