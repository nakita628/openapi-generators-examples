import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { TemplateSchema, _401Response, _429Response, _500Response } from '../components'

export const defaultTemplatesHandler = new Hono().get(
  '/default-templates',
  describeRoute({
    summary: 'List default templates',
    description:
      "Lists the platform's default templates, ordered by template ID. Deleted templates are left out. Templates that are not public are listed only to their own team and to admin callers. The build, resources and envd version are those of the newest ready build tagged `default`, the one a sandbox started from the template runs, and are zero or empty when there is none; `buildStatus` describes the newest build tagged `default` in any state. Usage fields (`spawnCount`, `buildCount`, `lastSpawnedAt`, `createdBy`) are reported only for the caller's own templates and to admin callers.\n",
    tags: ['templates'],
    security: [
      { ApiKeyAuth: [] },
      { AuthProviderBearerAuth: [] },
      { AdminApiKeyAuth: [] },
      { AdminJWTAuth: [] },
    ],
    responses: {
      '200': {
        description: 'Successfully returned the default templates',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TemplateSchema))),
          },
        },
      },
      '401': _401Response,
      '429': _429Response,
      '500': _500Response,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
