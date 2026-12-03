import { Elysia } from 'elysia'
import {
  ClientProfileSchema,
  ErrorSchema,
  InvitedVendorSchema,
  InvitedVendorsByLanguageSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
  PamMessageSchema,
  ProjectCompletionReportSchema,
  ProofreaderWithLanguageSchema,
} from '../../components/schemas'
import { PamModel } from './model'

export const pam = new Elysia()
  .model({
    ClientProfile: ClientProfileSchema,
    Error: ErrorSchema,
    InvitedVendor: InvitedVendorSchema,
    InvitedVendorsByLanguage: InvitedVendorsByLanguageSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
    PamMessage: PamMessageSchema,
    ProjectCompletionReport: ProjectCompletionReportSchema,
    ProofreaderWithLanguage: ProofreaderWithLanguageSchema,
  })
  .post('/pam/chat', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PamMessage',
    response: { 200: 'OperationStatus', 400: 'Error' },
    detail: {
      tags: ['Pam'],
      summary: 'Sends a message to chat',
      description: 'Sends a message to the channel.',
      operationId: 'postMessage',
    },
  })
  .get('/pam/profiles/client/:clientId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PamModel.getClientProfileForPamParams,
    response: { 200: 'ClientProfile', 404: 'Error' },
    detail: {
      tags: ['Pam'],
      summary: 'Get the Pam profile of a client for this client ID',
      description: 'Get the Pam  profile of a client for this client ID',
      operationId: 'getClientProfileForPam',
    },
  })
  .get('/pam/projects/:projectId/completion-report', ({ params }) => { throw new Error('Not implemented') }, {
    params: PamModel.getProjectCompletionReportForPamParams,
    response: { 200: 'ProjectCompletionReport', 404: 'Error' },
    detail: {
      tags: ['Pam'],
      summary: 'Get completion report data of a project',
      description: 'Get completion report data of a project',
      operationId: 'getProjectCompletionReportForPam',
    },
  })
