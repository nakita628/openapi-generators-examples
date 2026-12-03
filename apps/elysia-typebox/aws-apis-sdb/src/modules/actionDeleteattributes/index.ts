import { Elysia, t } from 'elysia'
import { BooleanSchema, DeletableAttributeSchema, StringSchema } from '../../components/schemas'
import { ActionDeleteattributesModel } from './model'

export const actionDeleteattributes = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DeletableAttribute: DeletableAttributeSchema,
    String: StringSchema,
  })
  .get('/#Action=DeleteAttributes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteattributesModel.GET_DeleteAttributesQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description:
        '<p> Deletes one or more attributes associated with an item. If all attributes of the item are deleted, the item is deleted. </p> <note> If <code>DeleteAttributes</code> is called without being passed any attributes or values specified, all the attributes for the item are deleted. </note> <p> <code>DeleteAttributes</code> is an idempotent operation; running it multiple times on the same item or attribute does not result in an error response. </p> <p> Because Amazon SimpleDB makes multiple copies of item data and uses an eventual consistency update model, performing a <a>GetAttributes</a> or <a>Select</a> operation (read) immediately after a <code>DeleteAttributes</code> or <a>PutAttributes</a> operation (write) might not return updated item data. </p>',
      operationId: 'GET_DeleteAttributes',
    },
  })
  .post('/#Action=DeleteAttributes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteattributesModel.POST_DeleteAttributesQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description:
        '<p> Deletes one or more attributes associated with an item. If all attributes of the item are deleted, the item is deleted. </p> <note> If <code>DeleteAttributes</code> is called without being passed any attributes or values specified, all the attributes for the item are deleted. </note> <p> <code>DeleteAttributes</code> is an idempotent operation; running it multiple times on the same item or attribute does not result in an error response. </p> <p> Because Amazon SimpleDB makes multiple copies of item data and uses an eventual consistency update model, performing a <a>GetAttributes</a> or <a>Select</a> operation (read) immediately after a <code>DeleteAttributes</code> or <a>PutAttributes</a> operation (write) might not return updated item data. </p>',
      operationId: 'POST_DeleteAttributes',
    },
  })
