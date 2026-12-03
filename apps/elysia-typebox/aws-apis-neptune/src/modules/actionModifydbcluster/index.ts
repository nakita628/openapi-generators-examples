import { Elysia, t } from 'elysia'
import { DoubleOptionalSchema, LogTypeListSchema, StringSchema } from '../../components/schemas'
import { ActionModifydbclusterModel } from './model'

export const actionModifydbcluster = new Elysia()
  .model({
    DoubleOptional: DoubleOptionalSchema,
    LogTypeList: LogTypeListSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbclusterModel.GET_ModifyDBClusterQuery,
    headers: ActionModifydbclusterModel.GET_ModifyDBClusterHeaders,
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
    },
    detail: {
      tags: [],
      description:
        'Modify a setting for a DB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
      operationId: 'GET_ModifyDBCluster',
    },
  })
  .post('/#Action=ModifyDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbclusterModel.POST_ModifyDBClusterQuery,
    headers: ActionModifydbclusterModel.POST_ModifyDBClusterHeaders,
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
    },
    detail: {
      tags: [],
      description:
        'Modify a setting for a DB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
      operationId: 'POST_ModifyDBCluster',
    },
  })
