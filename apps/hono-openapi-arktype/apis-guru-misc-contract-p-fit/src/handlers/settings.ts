import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DashboardSettingsModelGetSchema,
  DashboardSettingsModelPatchSchema,
  ReviewSettingsModelGetSchema,
  ReviewSettingsModelPatchSchema,
} from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/dashboard',
    describeRoute({
      description: 'Get the dashboard settings for the given scope (project or inbox)',
      operationId: 'get_dashboard_settings_atomic_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DashboardSettingsModelGetSchema) } },
          description: 'Success',
        },
      },
      summary: 'Get scoped dashboard setting',
      tags: ['settings'],
    }),
    validator(
      'query',
      type({
        'scope?': 'string',
        'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/dashboard',
    describeRoute({
      description:
        'Update the dashboard settings for the given scope (project or inbox)\n\n**Permission required:** edit_dashboard_settings',
      operationId: 'patch_dashboard_settings_atomic_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DashboardSettingsModelGetSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Update scoped dashboard setting',
      tags: ['settings'],
    }),
    validator('header', type({ 'x-fields?': 'string' })),
    validator('json', DashboardSettingsModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/review',
    describeRoute({
      description: 'Get the review settings for the given scope (project or inbox)',
      operationId: 'get_review_settings_atomic_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReviewSettingsModelGetSchema) } },
          description: 'Success',
        },
      },
      summary: 'Get scoped review setting',
      tags: ['settings'],
    }),
    validator(
      'query',
      type({
        'scope?': 'string',
        'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/review',
    describeRoute({
      description:
        'Update the review settings for the given scope (project or inbox)\n\n**Permission required:** edit_review_settings',
      operationId: 'patch_review_settings_atomic_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReviewSettingsModelGetSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Update scoped review setting',
      tags: ['settings'],
    }),
    validator('header', type({ 'x-fields?': 'string' })),
    validator('json', ReviewSettingsModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
