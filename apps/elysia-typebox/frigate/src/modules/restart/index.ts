import { Elysia } from 'elysia'
import { RestartModel } from './model'

export const restart = new Elysia().post('/restart', () => { throw new Error('Not implemented') }, {
  response: { 200: RestartModel.restart_restart_postResponse200 },
  detail: {
    tags: ['App'],
    summary: 'Restart',
    description: '**Access:** Admin role required.',
    operationId: 'restart_restart_post',
    security: [{ frigateAdminAuth: [] }],
  },
})
