import { Elysia, t } from 'elysia'
import {
  CommonSchema,
  CountSchema,
  DateCreatedSchema,
  DateModifiedSchema,
  ErrorSchema,
  FailureStatusCodeSchema,
  InfdIdSchema,
  ListSchema,
  ObjectSchema,
  ResponseSchema,
  UspsCampaignIdSchema,
  WritableBaseSchema,
} from '../../components/schemas'
import { InformedDeliveryCampaignsModel } from './model'

export const informedDeliveryCampaigns = new Elysia()
  .model({
    Common: CommonSchema,
    Count: CountSchema,
    DateCreated: DateCreatedSchema,
    DateModified: DateModifiedSchema,
    Error: ErrorSchema,
    FailureStatusCode: FailureStatusCodeSchema,
    InfdId: InfdIdSchema,
    List: ListSchema,
    Object: ObjectSchema,
    Response: ResponseSchema,
    UspsCampaignId: UspsCampaignIdSchema,
    WritableBase: WritableBaseSchema,
  })
  .get('/informed_delivery_campaigns', () => { throw new Error('Not implemented') }, {
    response: { 200: InformedDeliveryCampaignsModel.informed_delivery_campaign_listResponse200 },
    detail: {
      tags: ['Informed Delivery Campaign'],
      summary: 'List',
      description: 'List Informed Delivery campaigns',
      operationId: 'informed_delivery_campaign_list',
    },
  })
  .post('/informed_delivery_campaigns', ({ body }) => { throw new Error('Not implemented') }, {
    body: InformedDeliveryCampaignsModel.informed_delivery_campaign_createBody,
    response: { 200: t.Void(), 422: 'Error' },
    detail: {
      tags: ['Informed Delivery Campaign'],
      summary: 'Create',
      description: 'Creates a new Informed Delivery campaign',
      operationId: 'informed_delivery_campaign_create',
    },
  })
  .get('/informed_delivery_campaigns/:usps_campaign_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InformedDeliveryCampaignsModel.informed_delivery_campaign_retrieveParams,
    response: { 200: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Informed Delivery Campaign'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing Informed Delivery campaign. You need only supply the `usps_campaign_id` returned in the campaign creation request.',
      operationId: 'informed_delivery_campaign_retrieve',
    },
  })
  .patch('/informed_delivery_campaigns/:usps_campaign_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InformedDeliveryCampaignsModel.informed_delivery_campaign_updateParams,
    body: InformedDeliveryCampaignsModel.informed_delivery_campaign_updateBody,
    response: { 200: t.Void(), 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Informed Delivery Campaign'],
      summary: 'Update',
      description:
        'Update the details of an existing Informed Delivery campaign.<br> **NOTE:** you can only update a campaign in the `pending_approval` status.',
      operationId: 'informed_delivery_campaign_update',
    },
  })
