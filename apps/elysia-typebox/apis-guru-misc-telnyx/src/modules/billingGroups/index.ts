import { Elysia } from 'elysia'
import {
  BillingGroupSchema,
  ErrorSchema,
  ErrorsSchema,
  NewBillingGroupSchema,
  PaginationMetaSchema,
  UpdateBillingGroupSchema,
} from '../../components/schemas'
import { BillingGroupsModel } from './model'

export const billingGroups = new Elysia()
  .model({
    BillingGroup: BillingGroupSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    NewBillingGroup: NewBillingGroupSchema,
    PaginationMeta: PaginationMetaSchema,
    UpdateBillingGroup: UpdateBillingGroupSchema,
  })
  .get('/billing_groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: BillingGroupsModel.listBillingGroupsQuery,
    response: { 200: BillingGroupsModel.listBillingGroupsResponse200, default: 'Errors' },
    detail: {
      tags: ['Billing Groups'],
      summary: 'List all billing groups',
      operationId: 'listBillingGroups',
    },
  })
  .post('/billing_groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewBillingGroup',
    response: { 200: BillingGroupsModel.createBillingGroupResponse200, default: 'Errors' },
    detail: {
      tags: ['Billing Groups'],
      summary: 'Create a billing group',
      operationId: 'createBillingGroup',
    },
  })
  .get('/billing_groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillingGroupsModel.retrieveBillingGroupParams,
    response: { 200: BillingGroupsModel.retrieveBillingGroupResponse200, default: 'Errors' },
    detail: {
      tags: ['Billing Groups'],
      summary: 'Retrieve a billing group',
      operationId: 'retrieveBillingGroup',
    },
  })
  .delete('/billing_groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillingGroupsModel.deleteBillingGroupParams,
    response: { 200: BillingGroupsModel.deleteBillingGroupResponse200, default: 'Errors' },
    detail: {
      tags: ['Billing Groups'],
      summary: 'Delete a billing group',
      operationId: 'deleteBillingGroup',
    },
  })
  .patch('/billing_groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BillingGroupsModel.updateBillingGroupParams,
    body: 'UpdateBillingGroup',
    response: { 200: BillingGroupsModel.updateBillingGroupResponse200, default: 'Errors' },
    detail: {
      tags: ['Billing Groups'],
      summary: 'Update a billing group',
      operationId: 'updateBillingGroup',
    },
  })
