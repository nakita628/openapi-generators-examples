import { Elysia } from 'elysia'
import { AudioLabelsModel } from './model'

export const audioLabels = new Elysia().get('/audio_labels', () => { throw new Error('Not implemented') }, {
  response: { 200: AudioLabelsModel.get_audio_labels_audio_labels_getResponse200 },
  detail: {
    tags: ['App'],
    summary: 'Get Audio Labels',
    description: '**Access:** Admin role required.',
    operationId: 'get_audio_labels_audio_labels_get',
    security: [{ frigateAdminAuth: [] }],
  },
})
