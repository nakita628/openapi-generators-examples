import { Elysia, t } from 'elysia'
import {
  AnchorsiteOverrideSchema,
  ApplicationNameSchema,
  ConnectionActiveSchema,
  CreateTexmlApplicationRequestSchema,
  CreatedAtSchema,
  DtmfTypeSchema,
  FirstCommandTimeoutSchema,
  FirstCommandTimeoutSecsSchema,
  IntIdSchema,
  OutboundVoiceProfileIdSchema,
  PaginationMetaSchema,
  TexmlApplicationSchema,
  UpdateTexmlApplicationRequestSchema,
  UpdatedAtSchema,
} from '../../components/schemas'
import { TexmlApplicationsModel } from './model'

export const texmlApplications = new Elysia()
  .model({
    AnchorsiteOverride: AnchorsiteOverrideSchema,
    ApplicationName: ApplicationNameSchema,
    ConnectionActive: ConnectionActiveSchema,
    CreateTexmlApplicationRequest: CreateTexmlApplicationRequestSchema,
    CreatedAt: CreatedAtSchema,
    DtmfType: DtmfTypeSchema,
    FirstCommandTimeout: FirstCommandTimeoutSchema,
    FirstCommandTimeoutSecs: FirstCommandTimeoutSecsSchema,
    IntId: IntIdSchema,
    OutboundVoiceProfileId: OutboundVoiceProfileIdSchema,
    PaginationMeta: PaginationMetaSchema,
    TexmlApplication: TexmlApplicationSchema,
    UpdateTexmlApplicationRequest: UpdateTexmlApplicationRequestSchema,
    UpdatedAt: UpdatedAtSchema,
  })
  .get('/texml_applications', ({ query }) => { throw new Error('Not implemented') }, {
    query: TexmlApplicationsModel.findTexmlApplicationsQuery,
    response: {
      200: TexmlApplicationsModel.findTexmlApplicationsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['TeXML Applications'],
      summary: 'List all TeXML Applications',
      description: 'Returns a list of your TeXML Applications.',
      operationId: 'findTexmlApplications',
    },
  })
  .post('/texml_applications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateTexmlApplicationRequest',
    response: { 201: TexmlApplicationsModel.CreateTexmlApplicationResponse201, 422: t.Void() },
    detail: {
      tags: ['TeXML Applications'],
      summary: 'Creates a TeXML Application',
      description: 'Creates a TeXML Application.',
      operationId: 'CreateTexmlApplication',
    },
  })
  .get('/texml_applications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TexmlApplicationsModel.getTexmlApplicationParams,
    response: {
      200: TexmlApplicationsModel.getTexmlApplicationResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['TeXML Applications'],
      summary: 'Retrieve a TeXML Application',
      description: 'Retrieves the details of an existing TeXML Application.',
      operationId: 'getTexmlApplication',
    },
  })
  .delete('/texml_applications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TexmlApplicationsModel.DeleteTexmlApplicationParams,
    response: {
      200: TexmlApplicationsModel.DeleteTexmlApplicationResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['TeXML Applications'],
      summary: 'Deletes a TeXML Application',
      description: 'Deletes a TeXML Application.',
      operationId: 'DeleteTexmlApplication',
    },
  })
  .patch('/texml_applications/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TexmlApplicationsModel.UpdateTexmlApplicationParams,
    body: 'UpdateTexmlApplicationRequest',
    response: {
      200: TexmlApplicationsModel.UpdateTexmlApplicationResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['TeXML Applications'],
      summary: 'Update a TeXML Application',
      description: 'Updates settings of an existing TeXML Application.',
      operationId: 'UpdateTexmlApplication',
    },
  })
