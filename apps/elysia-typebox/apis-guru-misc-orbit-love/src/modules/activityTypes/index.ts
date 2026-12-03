import { Elysia, t } from 'elysia'
import { ActivityTypesModel } from './model'

export const activityTypes = new Elysia().get(
  '/:workspace_slug/activity_types',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: ActivityTypesModel.getByWorkspace_slugActivity_typesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Activity Types'],
      summary: 'List all activity types for a workspace',
      operationId: 'getByWorkspace_slugActivity_types',
      security: [{ bearer: [] }],
    },
  },
)
