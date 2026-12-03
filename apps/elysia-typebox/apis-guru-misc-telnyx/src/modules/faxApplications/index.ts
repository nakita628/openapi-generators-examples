import { Elysia, t } from 'elysia'
import {
  AnchorsiteOverrideSchema,
  ApplicationNameSchema,
  ConnectionActiveSchema,
  CreateFaxApplicationRequestSchema,
  FaxApplicationSchema,
  IntIdSchema,
  OutboundVoiceProfileIdSchema,
  PaginationMetaSchema,
  UpdateFaxApplicationRequestSchema,
  WebhookEventFailoverUrlSchema,
  WebhookEventUrlSchema,
  WebhookTimeoutSecsSchema,
} from '../../components/schemas'
import { FaxApplicationsModel } from './model'

export const faxApplications = new Elysia()
  .model({
    AnchorsiteOverride: AnchorsiteOverrideSchema,
    ApplicationName: ApplicationNameSchema,
    ConnectionActive: ConnectionActiveSchema,
    CreateFaxApplicationRequest: CreateFaxApplicationRequestSchema,
    FaxApplication: FaxApplicationSchema,
    IntId: IntIdSchema,
    OutboundVoiceProfileId: OutboundVoiceProfileIdSchema,
    PaginationMeta: PaginationMetaSchema,
    UpdateFaxApplicationRequest: UpdateFaxApplicationRequestSchema,
    WebhookEventFailoverUrl: WebhookEventFailoverUrlSchema,
    WebhookEventUrl: WebhookEventUrlSchema,
    WebhookTimeoutSecs: WebhookTimeoutSecsSchema,
  })
  .get('/fax_applications', ({ query }) => { throw new Error('Not implemented') }, {
    query: FaxApplicationsModel.listFaxApplicationsQuery,
    response: {
      200: FaxApplicationsModel.listFaxApplicationsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Programmable Fax Applications'],
      summary: 'List all Fax Applications',
      description:
        "This endpoint returns a list of your Fax Applications inside the 'data' attribute of the response. You can adjust which applications are listed by using filters. Fax Applications are used to configure how you send and receive faxes using the Programmable Fax API with Telnyx.",
      operationId: 'listFaxApplications',
    },
  })
  .post('/fax_applications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateFaxApplicationRequest',
    response: { 201: FaxApplicationsModel.CreateFaxApplicationResponse201, 422: t.Void() },
    detail: {
      tags: ['Programmable Fax Applications'],
      summary: 'Creates a Fax Application',
      description:
        'Creates a new Fax Application based on the parameters sent in the request. The application name and webhook URL are required. Once created, you can assign phone numbers to your application using the `/phone_numbers` endpoint.',
      operationId: 'CreateFaxApplication',
    },
  })
  .get('/fax_applications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FaxApplicationsModel.getFaxApplicationParams,
    response: {
      200: FaxApplicationsModel.getFaxApplicationResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Programmable Fax Applications'],
      summary: 'Retrieve a Fax Application',
      description:
        "Return the details of an existing Fax Application inside the 'data' attribute of the response.",
      operationId: 'getFaxApplication',
    },
  })
  .delete('/fax_applications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FaxApplicationsModel.DeleteFaxApplicationParams,
    response: {
      200: FaxApplicationsModel.DeleteFaxApplicationResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Programmable Fax Applications'],
      summary: 'Deletes a Fax Application',
      description:
        'Permanently deletes a Fax Application. Deletion may be prevented if the application is in use by phone numbers.',
      operationId: 'DeleteFaxApplication',
    },
  })
  .patch('/fax_applications/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FaxApplicationsModel.UpdateFaxApplicationParams,
    body: 'UpdateFaxApplicationRequest',
    response: {
      200: FaxApplicationsModel.UpdateFaxApplicationResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Programmable Fax Applications'],
      summary: 'Update a Fax Application',
      description:
        'Updates settings of an existing Fax Application based on the parameters of the request.',
      operationId: 'UpdateFaxApplication',
    },
  })
