import { Elysia } from 'elysia'
import {
  CPUCountSchema,
  DiskSizeMBSchema,
  EnvdVersionSchema,
  ErrorSchema,
  MemoryMBSchema,
  TeamUserSchema,
  TemplateSchema,
  TemplateBuildStatusSchema,
} from '../../components/schemas'
import { DefaultTemplatesModel } from './model'

export const defaultTemplates = new Elysia()
  .model({
    CPUCount: CPUCountSchema,
    DiskSizeMB: DiskSizeMBSchema,
    EnvdVersion: EnvdVersionSchema,
    Error: ErrorSchema,
    MemoryMB: MemoryMBSchema,
    TeamUser: TeamUserSchema,
    Template: TemplateSchema,
    TemplateBuildStatus: TemplateBuildStatusSchema,
  })
  .get('/default-templates', () => { throw new Error('Not implemented') }, {
    response: {
      200: DefaultTemplatesModel.getDefaultTemplatesResponse200,
      401: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['templates'],
      summary: 'List default templates',
      description:
        "Lists the platform's default templates, ordered by template ID. Deleted templates are left out. Templates that are not public are listed only to their own team and to admin callers. The build, resources and envd version are those of the newest ready build tagged `default`, the one a sandbox started from the template runs, and are zero or empty when there is none; `buildStatus` describes the newest build tagged `default` in any state. Usage fields (`spawnCount`, `buildCount`, `lastSpawnedAt`, `createdBy`) are reported only for the caller's own templates and to admin callers.\n",
      operationId: 'getDefaultTemplates',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [] },
        { AdminApiKeyAuth: [] },
        { AdminJWTAuth: [] },
      ],
    },
  })
