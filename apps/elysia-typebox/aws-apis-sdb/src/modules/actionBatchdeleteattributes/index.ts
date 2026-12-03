import { Elysia, t } from 'elysia'
import {
  DeletableAttributeSchema,
  DeletableAttributeListSchema,
  DeletableItemSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionBatchdeleteattributesModel } from './model'

export const actionBatchdeleteattributes = new Elysia()
  .model({
    DeletableAttribute: DeletableAttributeSchema,
    DeletableAttributeList: DeletableAttributeListSchema,
    DeletableItem: DeletableItemSchema,
    String: StringSchema,
  })
  .get('/#Action=BatchDeleteAttributes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionBatchdeleteattributesModel.GET_BatchDeleteAttributesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p> Performs multiple DeleteAttributes operations in a single call, which reduces round trips and latencies. This enables Amazon SimpleDB to optimize requests, which generally yields better throughput. </p> <note> <p> If you specify BatchDeleteAttributes without attributes or values, all the attributes for the item are deleted. </p> <p> BatchDeleteAttributes is an idempotent operation; running it multiple times on the same item or attribute doesn't result in an error. </p> <p> The BatchDeleteAttributes operation succeeds or fails in its entirety. There are no partial deletes. You can execute multiple BatchDeleteAttributes operations and other operations in parallel. However, large numbers of concurrent BatchDeleteAttributes calls can result in Service Unavailable (503) responses. </p> <p> This operation is vulnerable to exceeding the maximum URL size when making a REST request using the HTTP GET method. </p> <p> This operation does not support conditions using Expected.X.Name, Expected.X.Value, or Expected.X.Exists. </p> </note> <p> The following limitations are enforced for this operation: <ul> <li>1 MB request size</li> <li>25 item limit per BatchDeleteAttributes operation</li> </ul> </p>",
      operationId: 'GET_BatchDeleteAttributes',
    },
  })
  .post('/#Action=BatchDeleteAttributes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionBatchdeleteattributesModel.POST_BatchDeleteAttributesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p> Performs multiple DeleteAttributes operations in a single call, which reduces round trips and latencies. This enables Amazon SimpleDB to optimize requests, which generally yields better throughput. </p> <note> <p> If you specify BatchDeleteAttributes without attributes or values, all the attributes for the item are deleted. </p> <p> BatchDeleteAttributes is an idempotent operation; running it multiple times on the same item or attribute doesn't result in an error. </p> <p> The BatchDeleteAttributes operation succeeds or fails in its entirety. There are no partial deletes. You can execute multiple BatchDeleteAttributes operations and other operations in parallel. However, large numbers of concurrent BatchDeleteAttributes calls can result in Service Unavailable (503) responses. </p> <p> This operation is vulnerable to exceeding the maximum URL size when making a REST request using the HTTP GET method. </p> <p> This operation does not support conditions using Expected.X.Name, Expected.X.Value, or Expected.X.Exists. </p> </note> <p> The following limitations are enforced for this operation: <ul> <li>1 MB request size</li> <li>25 item limit per BatchDeleteAttributes operation</li> </ul> </p>",
      operationId: 'POST_BatchDeleteAttributes',
    },
  })
