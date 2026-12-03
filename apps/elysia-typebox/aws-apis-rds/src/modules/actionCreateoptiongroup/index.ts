import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreateoptiongroupModel } from './model'

export const actionCreateoptiongroup = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateOptionGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateoptiongroupModel.GET_CreateOptionGroupQuery,
    headers: ActionCreateoptiongroupModel.GET_CreateOptionGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Creates a new option group. You can create up to 20 option groups.</p> <p>This command doesn't apply to RDS Custom.</p>",
      operationId: 'GET_CreateOptionGroup',
    },
  })
  .post('/#Action=CreateOptionGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateoptiongroupModel.POST_CreateOptionGroupQuery,
    headers: ActionCreateoptiongroupModel.POST_CreateOptionGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Creates a new option group. You can create up to 20 option groups.</p> <p>This command doesn't apply to RDS Custom.</p>",
      operationId: 'POST_CreateOptionGroup',
    },
  })
