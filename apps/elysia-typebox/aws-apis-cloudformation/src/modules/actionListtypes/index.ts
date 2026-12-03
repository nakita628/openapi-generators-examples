import { Elysia, t } from 'elysia'
import { CategorySchema, PublisherIdSchema, TypeNamePrefixSchema } from '../../components/schemas'
import { ActionListtypesModel } from './model'

export const actionListtypes = new Elysia()
  .model({
    Category: CategorySchema,
    PublisherId: PublisherIdSchema,
    TypeNamePrefix: TypeNamePrefixSchema,
  })
  .get('/#Action=ListTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtypesModel.GET_ListTypesQuery,
    headers: ActionListtypesModel.GET_ListTypesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns summary information about extension that have been registered with CloudFormation.',
      operationId: 'GET_ListTypes',
    },
  })
  .post('/#Action=ListTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtypesModel.POST_ListTypesQuery,
    headers: ActionListtypesModel.POST_ListTypesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns summary information about extension that have been registered with CloudFormation.',
      operationId: 'POST_ListTypes',
    },
  })
