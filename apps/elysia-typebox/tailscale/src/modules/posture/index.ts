import { Elysia, t } from 'elysia'
import { ErrorSchema, PostureIntegrationSchema } from '../../components/schemas'
import { PostureModel } from './model'

export const posture = new Elysia()
  .model({ Error: ErrorSchema, PostureIntegration: PostureIntegrationSchema })
  .get('/posture/integrations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostureModel.getPostureIntegrationParams,
    response: { 200: 'PostureIntegration', 404: 'Error' },
    detail: {
      tags: ['DevicePosture'],
      summary: 'Get a posture integration',
      description:
        'Gets the posture integration identified by `{id}`.\n\nOAuth Scope: `feature_settings:read`.\n',
      operationId: 'getPostureIntegration',
    },
  })
  .delete('/posture/integrations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostureModel.deletePostureIntegrationParams,
    response: { 200: t.Void(), 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['DevicePosture'],
      summary: 'Delete a posture integration',
      description: 'Delete a specific posture integration.\n\nOAuth Scope: `feature_settings`.\n',
      operationId: 'deletePostureIntegration',
    },
  })
  .patch('/posture/integrations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PostureModel.updatePostureIntegrationParams,
    body: 'PostureIntegration',
    response: { 200: 'PostureIntegration', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['DevicePosture'],
      summary: 'Update a posture integration',
      description:
        'Updates the posture integration identified by `{id}`. You may omit the `clientSecret` from your request to retain the previously configured `clientSecret`.\n\nOAuth Scope: `feature_settings`.\n',
      operationId: 'updatePostureIntegration',
    },
  })
