import { Elysia, t } from 'elysia'
import {
  BgDescriptionSchema,
  BillingGroupBaseSchema,
  BillingGroupEditableSchema,
  DateFilterSchema,
  ErrorSchema,
  FailureStatusCodeSchema,
  NameSchema,
} from '../../components/schemas'
import { BillingGroupsModel } from './model'

export const billingGroups = new Elysia()
  .model({
    BgDescription: BgDescriptionSchema,
    BillingGroupBase: BillingGroupBaseSchema,
    BillingGroupEditable: BillingGroupEditableSchema,
    DateFilter: DateFilterSchema,
    Error: ErrorSchema,
    FailureStatusCode: FailureStatusCodeSchema,
    Name: NameSchema,
  })
  .get('/billing_groups/:bg_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillingGroupsModel.billing_group_retrieveParams,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Billing Groups'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing billing_group. You need only supply the unique billing_group identifier that was returned upon billing_group creation.',
      operationId: 'billing_group_retrieve',
    },
  })
  .post('/billing_groups/:bg_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BillingGroupsModel.billing_group_updateParams,
    body: 'BillingGroupBase',
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Billing Groups'],
      summary: 'Update',
      description: 'Updates all editable attributes of the billing_group with the given id.',
      operationId: 'billing_group_update',
    },
  })
  .get('/billing_groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: BillingGroupsModel.billing_groups_listQuery,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Billing Groups'],
      summary: 'List',
      description:
        'Returns a list of your billing_groups. The billing_groups are returned sorted by creation date, with the most recently created billing_groups appearing first.',
      operationId: 'billing_groups_list',
    },
  })
  .post('/billing_groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BillingGroupEditable',
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Billing Groups'],
      summary: 'Create',
      description: 'Creates a new billing_group with the provided properties.',
      operationId: 'billing_group_create',
    },
  })
