import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatecustomdbengineversionModel } from './model'

export const actionCreatecustomdbengineversion = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateCustomDBEngineVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatecustomdbengineversionModel.GET_CreateCustomDBEngineVersionQuery,
    headers: ActionCreatecustomdbengineversionModel.GET_CreateCustomDBEngineVersionHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Creates a custom DB engine version (CEV).',
      operationId: 'GET_CreateCustomDBEngineVersion',
    },
  })
  .post('/#Action=CreateCustomDBEngineVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatecustomdbengineversionModel.POST_CreateCustomDBEngineVersionQuery,
    headers: ActionCreatecustomdbengineversionModel.POST_CreateCustomDBEngineVersionHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Creates a custom DB engine version (CEV).',
      operationId: 'POST_CreateCustomDBEngineVersion',
    },
  })
