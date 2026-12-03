import { Elysia, t } from 'elysia'
import {
  CustomtemplatesCustomTemplateFromFileContentPayloadSchema,
  CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema,
  CustomtemplatesCustomTemplateUpdatePayloadSchema,
  CustomtemplatesFileResponseSchema,
  GittypesGitAuthenticationSchema,
  GittypesRepoConfigSchema,
  PortainerArtifactSchema,
  PortainerArtifactFileSchema,
  PortainerCustomTemplateSchema,
  PortainerCustomTemplatePlatformSchema,
  PortainerCustomTemplateVariableDefinitionSchema,
  PortainerResourceAccessLevelSchema,
  PortainerResourceControlSchema,
  PortainerResourceControlTypeSchema,
  PortainerSourceStatusSchema,
  PortainerStackTypeSchema,
  PortainerTeamResourceAccessSchema,
  PortainerUserResourceAccessSchema,
} from '../../components/schemas'
import { CustomTemplatesModel } from './model'

export const customTemplates = new Elysia()
  .model({
    CustomtemplatesCustomTemplateFromFileContentPayload:
      CustomtemplatesCustomTemplateFromFileContentPayloadSchema,
    CustomtemplatesCustomTemplateFromGitRepositoryPayload:
      CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema,
    CustomtemplatesCustomTemplateUpdatePayload: CustomtemplatesCustomTemplateUpdatePayloadSchema,
    CustomtemplatesFileResponse: CustomtemplatesFileResponseSchema,
    GittypesGitAuthentication: GittypesGitAuthenticationSchema,
    GittypesRepoConfig: GittypesRepoConfigSchema,
    PortainerArtifact: PortainerArtifactSchema,
    PortainerArtifactFile: PortainerArtifactFileSchema,
    PortainerCustomTemplate: PortainerCustomTemplateSchema,
    PortainerCustomTemplatePlatform: PortainerCustomTemplatePlatformSchema,
    PortainerCustomTemplateVariableDefinition: PortainerCustomTemplateVariableDefinitionSchema,
    PortainerResourceAccessLevel: PortainerResourceAccessLevelSchema,
    PortainerResourceControl: PortainerResourceControlSchema,
    PortainerResourceControlType: PortainerResourceControlTypeSchema,
    PortainerSourceStatus: PortainerSourceStatusSchema,
    PortainerStackType: PortainerStackTypeSchema,
    PortainerTeamResourceAccess: PortainerTeamResourceAccessSchema,
    PortainerUserResourceAccess: PortainerUserResourceAccessSchema,
  })
  .get('/custom_templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: CustomTemplatesModel.CustomTemplateListQuery,
    response: { 200: CustomTemplatesModel.CustomTemplateListResponse200, 500: t.Void() },
    detail: {
      tags: ['custom_templates'],
      summary: 'List available custom templates',
      description: 'List available custom templates.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/custom_templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomTemplatesModel.CustomTemplateInspectParams,
    response: { 200: 'PortainerCustomTemplate', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['custom_templates'],
      summary: 'Inspect a custom template',
      description: 'Retrieve details about a template.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateInspect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/custom_templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomTemplatesModel.CustomTemplateUpdateParams,
    body: 'CustomtemplatesCustomTemplateUpdatePayload',
    response: {
      200: 'PortainerCustomTemplate',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['custom_templates'],
      summary: 'Update a template',
      description: 'Update a template.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateUpdate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/custom_templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomTemplatesModel.CustomTemplateDeleteParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['custom_templates'],
      summary: 'Remove a template',
      description: 'Remove a template.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateDelete',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/custom_templates/:id/file', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomTemplatesModel.CustomTemplateFileParams,
    response: { 200: 'CustomtemplatesFileResponse', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['custom_templates'],
      summary: 'Get Template stack file content.',
      description:
        'Retrieve the content of the Stack file for the specified custom template\n**Access policy**: authenticated',
      operationId: 'CustomTemplateFile',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/custom_templates/:id/git_fetch', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomTemplatesModel.CustomTemplateGitFetchParams,
    response: {
      200: 'CustomtemplatesFileResponse',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['custom_templates'],
      summary:
        "Fetch the latest config file content based on custom template's git repository configuration",
      description:
        'Retrieve details about a template created from git repository method.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateGitFetch',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/custom_templates/create/file', ({ body }) => { throw new Error('Not implemented') }, {
    body: CustomTemplatesModel.CustomTemplateCreateFileBody,
    response: { 200: 'PortainerCustomTemplate', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['custom_templates'],
      summary: 'Create a custom template',
      description: 'Create a custom template.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateCreateFile',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/custom_templates/create/repository', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomtemplatesCustomTemplateFromGitRepositoryPayload',
    response: { 200: 'PortainerCustomTemplate', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['custom_templates'],
      summary: 'Create a custom template',
      description: 'Create a custom template.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateCreateRepository',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/custom_templates/create/string', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomtemplatesCustomTemplateFromFileContentPayload',
    response: { 200: 'PortainerCustomTemplate', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['custom_templates'],
      summary: 'Create a custom template',
      description: 'Create a custom template.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateCreateString',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
