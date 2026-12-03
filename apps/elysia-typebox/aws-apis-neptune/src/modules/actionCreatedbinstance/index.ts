import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatedbinstanceModel } from './model'

export const actionCreatedbinstance = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateDBInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbinstanceModel.GET_CreateDBInstanceQuery,
    headers: ActionCreatedbinstanceModel.GET_CreateDBInstanceHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
      494: t.Void(),
      495: t.Void(),
      496: t.Void(),
      497: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Creates a new DB instance.',
      operationId: 'GET_CreateDBInstance',
    },
  })
  .post('/#Action=CreateDBInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbinstanceModel.POST_CreateDBInstanceQuery,
    headers: ActionCreatedbinstanceModel.POST_CreateDBInstanceHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
      494: t.Void(),
      495: t.Void(),
      496: t.Void(),
      497: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Creates a new DB instance.',
      operationId: 'POST_CreateDBInstance',
    },
  })
