import { Elysia } from 'elysia'
import {
  CPUCountSchema,
  ErrorSchema,
  MemoryMBSchema,
  MinFreeDiskMbSchema,
  TemplateBuildRequestV3Schema,
  TemplateRequestResponseV3Schema,
} from '../../components/schemas'
import { V3Model } from './model'

export const v3 = new Elysia()
  .model({
    CPUCount: CPUCountSchema,
    Error: ErrorSchema,
    MemoryMB: MemoryMBSchema,
    MinFreeDiskMb: MinFreeDiskMbSchema,
    TemplateBuildRequestV3: TemplateBuildRequestV3Schema,
    TemplateRequestResponseV3: TemplateRequestResponseV3Schema,
  })
  .post('/v3/templates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V3Model.postV3TemplatesHeaders,
    body: 'TemplateBuildRequestV3',
    response: {
      202: 'TemplateRequestResponseV3',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      409: 'Error',
      422: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['templates'],
      summary: 'Create template (v3)',
      description: 'Create a new template.',
      operationId: 'postV3Templates',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
