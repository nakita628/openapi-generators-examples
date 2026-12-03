import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  HTTPNotificationEndpointSchema,
  LabelSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsSchema,
  LabelsResponseSchema,
  LinkSchema,
  LinksSchema,
  NotificationEndpointSchema,
  NotificationEndpointBaseSchema,
  NotificationEndpointDiscriminatorSchema,
  NotificationEndpointTypeSchema,
  NotificationEndpointUpdateSchema,
  NotificationEndpointsSchema,
  PagerDutyNotificationEndpointSchema,
  PostNotificationEndpointSchema,
  SlackNotificationEndpointSchema,
  TelegramNotificationEndpointSchema,
} from '../../components/schemas'
import { NotificationendpointsModel } from './model'

export const notificationendpoints = new Elysia()
  .model({
    Error: ErrorSchema,
    HTTPNotificationEndpoint: HTTPNotificationEndpointSchema,
    Label: LabelSchema,
    LabelMapping: LabelMappingSchema,
    LabelResponse: LabelResponseSchema,
    Labels: LabelsSchema,
    LabelsResponse: LabelsResponseSchema,
    Link: LinkSchema,
    Links: LinksSchema,
    NotificationEndpoint: NotificationEndpointSchema,
    NotificationEndpointBase: NotificationEndpointBaseSchema,
    NotificationEndpointDiscriminator: NotificationEndpointDiscriminatorSchema,
    NotificationEndpointType: NotificationEndpointTypeSchema,
    NotificationEndpointUpdate: NotificationEndpointUpdateSchema,
    NotificationEndpoints: NotificationEndpointsSchema,
    PagerDutyNotificationEndpoint: PagerDutyNotificationEndpointSchema,
    PostNotificationEndpoint: PostNotificationEndpointSchema,
    SlackNotificationEndpoint: SlackNotificationEndpointSchema,
    TelegramNotificationEndpoint: TelegramNotificationEndpointSchema,
  })
  .get('/notificationEndpoints', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NotificationendpointsModel.GetNotificationEndpointsQuery,
    headers: NotificationendpointsModel.GetNotificationEndpointsHeaders,
    response: { 200: 'NotificationEndpoints', default: 'Error' },
    detail: {
      tags: ['NotificationEndpoints'],
      summary: 'List all notification endpoints',
      operationId: 'GetNotificationEndpoints',
    },
  })
  .post('/notificationEndpoints', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PostNotificationEndpoint',
    response: { 201: 'NotificationEndpoint', default: 'Error' },
    detail: {
      tags: ['NotificationEndpoints'],
      summary: 'Add a notification endpoint',
      operationId: 'CreateNotificationEndpoint',
    },
  })
  .get('/notificationEndpoints/:endpointID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationendpointsModel.GetNotificationEndpointsIDParams,
    headers: NotificationendpointsModel.GetNotificationEndpointsIDHeaders,
    response: { 200: 'NotificationEndpoint', default: 'Error' },
    detail: {
      tags: ['NotificationEndpoints'],
      summary: 'Retrieve a notification endpoint',
      operationId: 'GetNotificationEndpointsID',
    },
  })
  .put('/notificationEndpoints/:endpointID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: NotificationendpointsModel.PutNotificationEndpointsIDParams,
    headers: NotificationendpointsModel.PutNotificationEndpointsIDHeaders,
    body: 'NotificationEndpoint',
    response: { 200: 'NotificationEndpoint', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['NotificationEndpoints'],
      summary: 'Update a notification endpoint',
      operationId: 'PutNotificationEndpointsID',
    },
  })
  .delete('/notificationEndpoints/:endpointID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationendpointsModel.DeleteNotificationEndpointsIDParams,
    headers: NotificationendpointsModel.DeleteNotificationEndpointsIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['NotificationEndpoints'],
      summary: 'Delete a notification endpoint',
      operationId: 'DeleteNotificationEndpointsID',
    },
  })
  .patch('/notificationEndpoints/:endpointID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: NotificationendpointsModel.PatchNotificationEndpointsIDParams,
    headers: NotificationendpointsModel.PatchNotificationEndpointsIDHeaders,
    body: 'NotificationEndpointUpdate',
    response: { 200: 'NotificationEndpoint', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['NotificationEndpoints'],
      summary: 'Update a notification endpoint',
      operationId: 'PatchNotificationEndpointsID',
    },
  })
  .get('/notificationEndpoints/:endpointID/labels', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationendpointsModel.GetNotificationEndpointsIDLabelsParams,
    headers: NotificationendpointsModel.GetNotificationEndpointsIDLabelsHeaders,
    response: { 200: 'LabelsResponse', default: 'Error' },
    detail: {
      tags: ['NotificationEndpoints'],
      summary: 'List all labels for a notification endpoint',
      operationId: 'GetNotificationEndpointsIDLabels',
    },
  })
  .post('/notificationEndpoints/:endpointID/labels', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: NotificationendpointsModel.PostNotificationEndpointIDLabelsParams,
    headers: NotificationendpointsModel.PostNotificationEndpointIDLabelsHeaders,
    body: 'LabelMapping',
    response: { 201: 'LabelResponse', default: 'Error' },
    detail: {
      tags: ['NotificationEndpoints'],
      summary: 'Add a label to a notification endpoint',
      operationId: 'PostNotificationEndpointIDLabels',
    },
  })
  .delete('/notificationEndpoints/:endpointID/labels/:labelID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationendpointsModel.DeleteNotificationEndpointsIDLabelsIDParams,
    headers: NotificationendpointsModel.DeleteNotificationEndpointsIDLabelsIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['NotificationEndpoints'],
      summary: 'Delete a label from a notification endpoint',
      operationId: 'DeleteNotificationEndpointsIDLabelsID',
    },
  })
