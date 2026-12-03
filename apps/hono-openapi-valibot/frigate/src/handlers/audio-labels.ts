import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const audioLabelsHandler = new Hono().get(
  '/audio_labels',
  describeRoute({
    tags: ['App'],
    summary: 'Get Audio Labels',
    operationId: 'get_audio_labels_audio_labels_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
    },
    security: [{ frigateAdminAuth: [] }],
    description: '**Access:** Admin role required.',
  }),
  (c) => { throw new Error('Not implemented') },
)
