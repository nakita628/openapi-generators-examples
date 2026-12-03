import { Elysia, t } from 'elysia'
import {
  ApiCredentialsSchema,
  ApiKeySchema,
  CountOfSchema,
  CurrentKeySchema,
  ExpirySchema,
  FindCredentialsSchema,
  KeyViewSchema,
  ProductCreateModifySchema,
  ProductViewSchema,
  SubscriptionCreateModifySchema,
  SubscriptionViewSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ApiCredentials: ApiCredentialsSchema,
    ApiKey: ApiKeySchema,
    CountOf: CountOfSchema,
    CurrentKey: CurrentKeySchema,
    Expiry: ExpirySchema,
    FindCredentials: FindCredentialsSchema,
    KeyView: KeyViewSchema,
    ProductCreateModify: ProductCreateModifySchema,
    ProductView: ProductViewSchema,
    SubscriptionCreateModify: SubscriptionCreateModifySchema,
    SubscriptionView: SubscriptionViewSchema,
  })
  .get('/v1/KeysApi/Current/:serial', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.KeysApi_CurrentParams,
    response: { 200: V1Model.KeysApi_CurrentResponse200 },
    detail: { tags: ['KeysApi'], operationId: 'KeysApi_Current' },
  })
  .get('/v1/KeysApi/Custom/:serial', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.KeysApi_CustomParams,
    response: { 200: t.Void() },
    detail: { tags: ['KeysApi'], operationId: 'KeysApi_Custom' },
  })
  .get('/v1/KeysApi/Expiry/:serial', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.KeysApi_ExpiryParams,
    response: { 200: V1Model.KeysApi_ExpiryResponse200 },
    detail: { tags: ['KeysApi'], operationId: 'KeysApi_Expiry' },
  })
  .get('/v1/KeysApi/Find/:serial', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.KeysApi_FindParams,
    response: { 200: V1Model.KeysApi_FindResponse200 },
    detail: { tags: ['KeysApi'], operationId: 'KeysApi_Find' },
  })
  .post('/v1/ProductsApi', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.ProductsApi_PatchProduct2Body,
    response: { 204: t.Void() },
    detail: { tags: ['ProductsApi'], operationId: 'ProductsApi_PatchProduct2' },
  })
  .patch('/v1/ProductsApi', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.ProductsApi_PatchProductBody,
    response: { 204: t.Void() },
    detail: { tags: ['ProductsApi'], operationId: 'ProductsApi_PatchProduct' },
  })
  .post('/v1/ProductsApi/Count', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.ProductsApi_CountBody,
    response: { 200: V1Model.ProductsApi_CountResponse200 },
    detail: { tags: ['ProductsApi'], operationId: 'ProductsApi_Count' },
  })
  .post('/v1/ProductsApi/Find', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.ProductsApi_FindQuery,
    body: V1Model.ProductsApi_FindBody,
    response: { 200: V1Model.ProductsApi_FindResponse200 },
    detail: { tags: ['ProductsApi'], operationId: 'ProductsApi_Find' },
  })
  .post('/v1/ProductsApi/List', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.ProductsApi_ListQuery,
    body: V1Model.ProductsApi_ListBody,
    response: { 200: V1Model.ProductsApi_ListResponse200 },
    detail: { tags: ['ProductsApi'], operationId: 'ProductsApi_List' },
  })
  .post('/v1/ProductsApi/Save', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.ProductsApi_SaveBody,
    response: { 201: V1Model.ProductsApi_SaveResponse201 },
    detail: { tags: ['ProductsApi'], operationId: 'ProductsApi_Save' },
  })
  .post('/v1/ProductsApi/:serial', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.ProductsApi_DeleteProduct2Params,
    headers: V1Model.ProductsApi_DeleteProduct2Headers,
    response: { 204: t.Void() },
    detail: { tags: ['ProductsApi'], operationId: 'ProductsApi_DeleteProduct2' },
  })
  .delete('/v1/ProductsApi/:serial', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.ProductsApi_DeleteProductParams,
    headers: V1Model.ProductsApi_DeleteProductHeaders,
    response: { 204: t.Void() },
    detail: { tags: ['ProductsApi'], operationId: 'ProductsApi_DeleteProduct' },
  })
  .put('/v1/SubscriptionsApi', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.SubscriptionsApi_PutSubscriptionBody,
    response: { 204: t.Void() },
    detail: { tags: ['SubscriptionsApi'], operationId: 'SubscriptionsApi_PutSubscription' },
  })
  .post('/v1/SubscriptionsApi', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.SubscriptionsApi_PutSubscription2Body,
    response: { 204: t.Void() },
    detail: { tags: ['SubscriptionsApi'], operationId: 'SubscriptionsApi_PutSubscription2' },
  })
  .post('/v1/SubscriptionsApi/Count', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.SubscriptionsApi_CountBody,
    response: { 200: V1Model.SubscriptionsApi_CountResponse200 },
    detail: { tags: ['SubscriptionsApi'], operationId: 'SubscriptionsApi_Count' },
  })
  .post('/v1/SubscriptionsApi/Disable', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.SubscriptionsApi_Disable2Body,
    response: { 204: t.Void() },
    detail: { tags: ['SubscriptionsApi'], operationId: 'SubscriptionsApi_Disable2' },
  })
  .patch('/v1/SubscriptionsApi/Disable', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.SubscriptionsApi_DisableBody,
    response: { 204: t.Void() },
    detail: { tags: ['SubscriptionsApi'], operationId: 'SubscriptionsApi_Disable' },
  })
  .post('/v1/SubscriptionsApi/Enable', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.SubscriptionsApi_Enable2Body,
    response: { 204: t.Void() },
    detail: { tags: ['SubscriptionsApi'], operationId: 'SubscriptionsApi_Enable2' },
  })
  .patch('/v1/SubscriptionsApi/Enable', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.SubscriptionsApi_EnableBody,
    response: { 204: t.Void() },
    detail: { tags: ['SubscriptionsApi'], operationId: 'SubscriptionsApi_Enable' },
  })
  .post('/v1/SubscriptionsApi/Find', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.SubscriptionsApi_FindBody,
    response: { 200: V1Model.SubscriptionsApi_FindResponse200 },
    detail: { tags: ['SubscriptionsApi'], operationId: 'SubscriptionsApi_Find' },
  })
  .post('/v1/SubscriptionsApi/List', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.SubscriptionsApi_ListQuery,
    body: V1Model.SubscriptionsApi_ListBody,
    response: { 200: V1Model.SubscriptionsApi_ListResponse200 },
    detail: { tags: ['SubscriptionsApi'], operationId: 'SubscriptionsApi_List' },
  })
  .post('/v1/SubscriptionsApi/Save', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.SubscriptionsApi_SaveBody,
    response: { 201: V1Model.SubscriptionsApi_SaveResponse201 },
    detail: { tags: ['SubscriptionsApi'], operationId: 'SubscriptionsApi_Save' },
  })
  .post('/v1/SubscriptionsApi/:serial', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.SubscriptionsApi_DeleteSubscription2Params,
    query: V1Model.SubscriptionsApi_DeleteSubscription2Query,
    headers: V1Model.SubscriptionsApi_DeleteSubscription2Headers,
    response: { 204: t.Void() },
    detail: { tags: ['SubscriptionsApi'], operationId: 'SubscriptionsApi_DeleteSubscription2' },
  })
  .delete('/v1/SubscriptionsApi/:serial', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.SubscriptionsApi_DeleteSubscriptionParams,
    query: V1Model.SubscriptionsApi_DeleteSubscriptionQuery,
    headers: V1Model.SubscriptionsApi_DeleteSubscriptionHeaders,
    response: { 204: t.Void() },
    detail: { tags: ['SubscriptionsApi'], operationId: 'SubscriptionsApi_DeleteSubscription' },
  })
