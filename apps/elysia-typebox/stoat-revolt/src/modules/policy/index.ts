import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { PolicyModel } from './model'

export const policy = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/policy/acknowledge', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Policy'],
      summary: 'Acknowledge Policy Changes',
      description: 'Accept/acknowledge changes to platform policy.',
      operationId: 'acknowledge_policy_changes_acknowledge_policy_changes',
      security: [{ 'Session Token': [] }],
    },
  })
