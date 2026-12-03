import { Elysia, t } from 'elysia'
import {
  PortainerPairSchema,
  PortainerTemplateSchema,
  PortainerTemplateEnvSchema,
  PortainerTemplateEnvSelectSchema,
  PortainerTemplateRepositorySchema,
  PortainerTemplateTypeSchema,
  PortainerTemplateVolumeSchema,
  TemplatesFileResponseSchema,
  TemplatesListResponseSchema,
} from '../../components/schemas'
import { TemplatesModel } from './model'

export const templates = new Elysia()
  .model({
    PortainerPair: PortainerPairSchema,
    PortainerTemplate: PortainerTemplateSchema,
    PortainerTemplateEnv: PortainerTemplateEnvSchema,
    PortainerTemplateEnvSelect: PortainerTemplateEnvSelectSchema,
    PortainerTemplateRepository: PortainerTemplateRepositorySchema,
    PortainerTemplateType: PortainerTemplateTypeSchema,
    PortainerTemplateVolume: PortainerTemplateVolumeSchema,
    TemplatesFileResponse: TemplatesFileResponseSchema,
    TemplatesListResponse: TemplatesListResponseSchema,
  })
  .get('/templates', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TemplatesListResponse', 500: t.Void() },
    detail: {
      tags: ['templates'],
      summary: 'List available templates',
      description: 'List available templates.\n**Access policy**: authenticated',
      operationId: 'TemplateList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/templates/:id/file', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.TemplateFileParams,
    response: { 200: 'TemplatesFileResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['templates'],
      summary: "Get a template's file",
      description: "Get a template's file\n**Access policy**: authenticated",
      operationId: 'TemplateFile',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/templates/helm', ({ query }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.HelmRepoSearchQuery,
    response: {
      200: TemplatesModel.HelmRepoSearchResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['helm'],
      summary: 'Search Helm Charts',
      description: '**Access policy**: authenticated',
      operationId: 'HelmRepoSearch',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/templates/helm/:command', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.HelmShowParams,
    query: TemplatesModel.HelmShowQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['helm'],
      summary: 'Show Helm Chart Information',
      description:
        '**Access policy**: authenticated\n`repo` may be omitted when `chart` is a self-contained "oci://host/path" reference.',
      operationId: 'HelmShow',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
