import { Elysia, t } from 'elysia'
import { LogTypeListSchema, StringSchema } from '../../components/schemas'
import { ActionModifydbinstanceModel } from './model'

export const actionModifydbinstance = new Elysia()
  .model({ LogTypeList: LogTypeListSchema, String: StringSchema })
  .get('/#Action=ModifyDBInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbinstanceModel.GET_ModifyDBInstanceQuery,
    headers: ActionModifydbinstanceModel.GET_ModifyDBInstanceHeaders,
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
    },
    detail: {
      tags: [],
      description:
        'Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call <a>DescribeValidDBInstanceModifications</a> before you call <a>ModifyDBInstance</a>.',
      operationId: 'GET_ModifyDBInstance',
    },
  })
  .post('/#Action=ModifyDBInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbinstanceModel.POST_ModifyDBInstanceQuery,
    headers: ActionModifydbinstanceModel.POST_ModifyDBInstanceHeaders,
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
    },
    detail: {
      tags: [],
      description:
        'Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call <a>DescribeValidDBInstanceModifications</a> before you call <a>ModifyDBInstance</a>.',
      operationId: 'POST_ModifyDBInstance',
    },
  })
