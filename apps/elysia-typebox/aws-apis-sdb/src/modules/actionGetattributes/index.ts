import { Elysia, t } from 'elysia'
import { ActionGetattributesModel } from './model'

export const actionGetattributes = new Elysia()
  .get('/#Action=GetAttributes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionGetattributesModel.GET_GetAttributesQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: [],
      description:
        '<p> Returns all of the attributes associated with the specified item. Optionally, the attributes returned can be limited to one or more attributes by specifying an attribute name parameter. </p> <p> If the item does not exist on the replica that was accessed for this operation, an empty set is returned. The system does not return an error as it cannot guarantee the item does not exist on other replicas. </p> <note> If GetAttributes is called without being passed any attribute names, all the attributes for the item are returned. </note>',
      operationId: 'GET_GetAttributes',
    },
  })
  .post('/#Action=GetAttributes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionGetattributesModel.POST_GetAttributesQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: [],
      description:
        '<p> Returns all of the attributes associated with the specified item. Optionally, the attributes returned can be limited to one or more attributes by specifying an attribute name parameter. </p> <p> If the item does not exist on the replica that was accessed for this operation, an empty set is returned. The system does not return an error as it cannot guarantee the item does not exist on other replicas. </p> <note> If GetAttributes is called without being passed any attribute names, all the attributes for the item are returned. </note>',
      operationId: 'POST_GetAttributes',
    },
  })
