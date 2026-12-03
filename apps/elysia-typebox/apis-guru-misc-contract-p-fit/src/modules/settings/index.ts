import { Elysia, t } from 'elysia'
import {
  ColumnsHeadersSchema,
  DashboardSettingsModelGetSchema,
  DashboardSettingsModelPatchSchema,
  ReviewSettingsModelGetSchema,
  ReviewSettingsModelPatchSchema,
  SequenceColumnsAtomModelSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    ColumnsHeaders: ColumnsHeadersSchema,
    DashboardSettingsModelGet: DashboardSettingsModelGetSchema,
    DashboardSettingsModelPatch: DashboardSettingsModelPatchSchema,
    ReviewSettingsModelGet: ReviewSettingsModelGetSchema,
    ReviewSettingsModelPatch: ReviewSettingsModelPatchSchema,
    SequenceColumnsAtomModel: SequenceColumnsAtomModelSchema,
  })
  .get('/settings/dashboard', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SettingsModel.get_dashboard_settings_atomic_resourceQuery,
    headers: SettingsModel.get_dashboard_settings_atomic_resourceHeaders,
    response: { 200: 'DashboardSettingsModelGet' },
    detail: {
      tags: ['settings'],
      summary: 'Get scoped dashboard setting',
      description: 'Get the dashboard settings for the given scope (project or inbox)',
      operationId: 'get_dashboard_settings_atomic_resource',
    },
  })
  .patch('/settings/dashboard', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SettingsModel.patch_dashboard_settings_atomic_resourceHeaders,
    body: 'DashboardSettingsModelPatch',
    response: { 200: 'DashboardSettingsModelGet', 403: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Update scoped dashboard setting',
      description:
        'Update the dashboard settings for the given scope (project or inbox)\n\n**Permission required:** edit_dashboard_settings',
      operationId: 'patch_dashboard_settings_atomic_resource',
    },
  })
  .get('/settings/review', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SettingsModel.get_review_settings_atomic_resourceQuery,
    headers: SettingsModel.get_review_settings_atomic_resourceHeaders,
    response: { 200: 'ReviewSettingsModelGet' },
    detail: {
      tags: ['settings'],
      summary: 'Get scoped review setting',
      description: 'Get the review settings for the given scope (project or inbox)',
      operationId: 'get_review_settings_atomic_resource',
    },
  })
  .patch('/settings/review', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SettingsModel.patch_review_settings_atomic_resourceHeaders,
    body: 'ReviewSettingsModelPatch',
    response: { 200: 'ReviewSettingsModelGet', 403: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Update scoped review setting',
      description:
        'Update the review settings for the given scope (project or inbox)\n\n**Permission required:** edit_review_settings',
      operationId: 'patch_review_settings_atomic_resource',
    },
  })
