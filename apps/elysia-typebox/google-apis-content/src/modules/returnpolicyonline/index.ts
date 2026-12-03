import { Elysia, t } from 'elysia'
import {
  ListReturnPolicyOnlineResponseSchema,
  PriceAmountSchema,
  ReturnPolicyOnlineSchema,
  ReturnPolicyOnlinePolicySchema,
  ReturnPolicyOnlineRestockingFeeSchema,
  ReturnPolicyOnlineReturnReasonCategoryInfoSchema,
  ReturnPolicyOnlineReturnShippingFeeSchema,
} from '../../components/schemas'
import { ReturnpolicyonlineModel } from './model'

export const returnpolicyonline = new Elysia()
  .model({
    ListReturnPolicyOnlineResponse: ListReturnPolicyOnlineResponseSchema,
    PriceAmount: PriceAmountSchema,
    ReturnPolicyOnline: ReturnPolicyOnlineSchema,
    ReturnPolicyOnlinePolicy: ReturnPolicyOnlinePolicySchema,
    ReturnPolicyOnlineRestockingFee: ReturnPolicyOnlineRestockingFeeSchema,
    ReturnPolicyOnlineReturnReasonCategoryInfo: ReturnPolicyOnlineReturnReasonCategoryInfoSchema,
    ReturnPolicyOnlineReturnShippingFee: ReturnPolicyOnlineReturnShippingFeeSchema,
  })
  .get('/:cssGroupId/returnpolicyonline', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReturnpolicyonlineModel.contentReturnpolicyonlineListParams,
    query: ReturnpolicyonlineModel.contentReturnpolicyonlineListQuery,
    response: { 200: 'ListReturnPolicyOnlineResponse' },
    detail: {
      tags: ['returnpolicyonline'],
      description: 'Lists all existing return policies.',
      operationId: 'content.returnpolicyonline.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/returnpolicyonline', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ReturnpolicyonlineModel.contentReturnpolicyonlineCreateParams,
    query: ReturnpolicyonlineModel.contentReturnpolicyonlineCreateQuery,
    body: 'ReturnPolicyOnline',
    response: { 200: 'ReturnPolicyOnline' },
    detail: {
      tags: ['returnpolicyonline'],
      description: 'Creates a new return policy.',
      operationId: 'content.returnpolicyonline.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/returnpolicyonline/:returnPolicyId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReturnpolicyonlineModel.contentReturnpolicyonlineGetParams,
    query: ReturnpolicyonlineModel.contentReturnpolicyonlineGetQuery,
    response: { 200: 'ReturnPolicyOnline' },
    detail: {
      tags: ['returnpolicyonline'],
      description: 'Gets an existing return policy.',
      operationId: 'content.returnpolicyonline.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .delete('/:cssGroupId/returnpolicyonline/:returnPolicyId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReturnpolicyonlineModel.contentReturnpolicyonlineDeleteParams,
    query: ReturnpolicyonlineModel.contentReturnpolicyonlineDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['returnpolicyonline'],
      description: 'Deletes an existing return policy.',
      operationId: 'content.returnpolicyonline.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .patch('/:cssGroupId/returnpolicyonline/:returnPolicyId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ReturnpolicyonlineModel.contentReturnpolicyonlinePatchParams,
    query: ReturnpolicyonlineModel.contentReturnpolicyonlinePatchQuery,
    body: 'ReturnPolicyOnline',
    response: { 200: 'ReturnPolicyOnline' },
    detail: {
      tags: ['returnpolicyonline'],
      description: 'Updates an existing return policy.',
      operationId: 'content.returnpolicyonline.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
