import { Elysia, t } from 'elysia'
import {
  CollectionResponsePublicFolderForwardPagingSchema,
  CollectionResponsePublicTemplateForwardPagingSchema,
  ForwardPagingSchema,
  NextPageSchema,
  PublicFolderSchema,
  PublicTemplateSchema,
  PublicTemplateInputSchema,
  PublicTemplateUpdateSchema,
} from '../../components/schemas'
import { AutomationModel } from './model'

export const automation = new Elysia()
  .model({
    CollectionResponsePublicFolderForwardPaging: CollectionResponsePublicFolderForwardPagingSchema,
    CollectionResponsePublicTemplateForwardPaging:
      CollectionResponsePublicTemplateForwardPagingSchema,
    ForwardPaging: ForwardPagingSchema,
    NextPage: NextPageSchema,
    PublicFolder: PublicFolderSchema,
    PublicTemplate: PublicTemplateSchema,
    PublicTemplateInput: PublicTemplateInputSchema,
    PublicTemplateUpdate: PublicTemplateUpdateSchema,
  })
  .get('/automation/email-templates/2026-09', ({ query }) => { throw new Error('Not implemented') }, {
    query: AutomationModel.getAutomationEmailTemplates202609AutomationEmailTemplates202609BetaQuery,
    response: { 200: 'CollectionResponsePublicTemplateForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List templates',
      description:
        'Retrieve a list of email templates available in the HubSpot account. This endpoint supports pagination to navigate through large sets of templates. Use this endpoint to access and manage your email templates efficiently. Please note: the scopes for these endpoints require user-level access and will not work for existing apps with portal-level access. ',
      operationId:
        'get-/automation/email-templates/2026-09_/automation/email-templates/2026-09-beta',
      security: [{ oauth2: ['automation.email_templates.read'] }],
    },
  })
  .post('/automation/email-templates/2026-09', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PublicTemplateInput',
    response: { 201: 'PublicTemplate', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create',
      description:
        "Create a new email template in your HubSpot account. This endpoint allows you to define the template's name, subject, body, and optionally assign it to a folder. The request must include the template's body and name. Please note: the scopes for these endpoints require user-level access and will not work for existing apps with portal-level access. ",
      operationId:
        'post-/automation/email-templates/2026-09_/automation/email-templates/2026-09-beta',
      security: [{ oauth2: ['automation.email_templates.write'] }],
    },
  })
  .get('/automation/email-templates/2026-09/folders', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      AutomationModel.getAutomationEmailTemplates202609FoldersAutomationEmailTemplates202609BetaFoldersQuery,
    response: { 200: 'CollectionResponsePublicFolderForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List folders',
      description:
        'Retrieve a list of email template folders available in your HubSpot account. This endpoint supports pagination to navigate through large sets of folders. Use this endpoint to organize and manage your email templates efficiently. Please note: the scopes for these endpoints require user-level access and will not work for existing apps with portal-level access. ',
      operationId:
        'get-/automation/email-templates/2026-09/folders_/automation/email-templates/2026-09-beta/folders',
      security: [{ oauth2: ['automation.email_templates.read'] }],
    },
  })
  .get('/automation/email-templates/2026-09/:templateId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      AutomationModel.getAutomationEmailTemplates202609TemplateIdAutomationEmailTemplates202609BetaTemplateIdParams,
    response: { 200: 'PublicTemplate', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve template',
      description:
        'Retrieve a specific email template by its unique identifier. This endpoint allows you to access the details of an email template, which can be useful for reviewing or managing your email automation strategies. Please note: the scopes for these endpoints require user-level access and will not work for existing apps with portal-level access. ',
      operationId:
        'get-/automation/email-templates/2026-09/{templateId}_/automation/email-templates/2026-09-beta/{templateId}',
      security: [{ oauth2: ['automation.email_templates.read'] }],
    },
  })
  .patch('/automation/email-templates/2026-09/:templateId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      AutomationModel.patchAutomationEmailTemplates202609TemplateIdAutomationEmailTemplates202609BetaTemplateIdParams,
    body: 'PublicTemplateUpdate',
    response: { 200: 'PublicTemplate', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update template',
      description:
        "Update an existing email template in your HubSpot account. This endpoint allows you to modify the template's properties such as name, subject, body, and folderId. Ensure that the templateId provided corresponds to an existing template. Please note: the scopes for these endpoints require user-level access and will not work for existing apps with portal-level access. ",
      operationId:
        'patch-/automation/email-templates/2026-09/{templateId}_/automation/email-templates/2026-09-beta/{templateId}',
      security: [{ oauth2: ['automation.email_templates.write'] }],
    },
  })
