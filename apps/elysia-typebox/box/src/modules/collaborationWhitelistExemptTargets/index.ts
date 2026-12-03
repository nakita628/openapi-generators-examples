import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  CollaborationAllowlistExemptTargetSchema,
  CollaborationAllowlistExemptTargetsSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { CollaborationWhitelistExemptTargetsModel } from './model'

export const collaborationWhitelistExemptTargets = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    CollaborationAllowlistExemptTarget: CollaborationAllowlistExemptTargetSchema,
    CollaborationAllowlistExemptTargets: CollaborationAllowlistExemptTargetsSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .get('/collaboration_whitelist_exempt_targets', ({ query }) => { throw new Error('Not implemented') }, {
    query: CollaborationWhitelistExemptTargetsModel.get_collaboration_whitelist_exempt_targetsQuery,
    response: { 200: 'CollaborationAllowlistExemptTargets', default: 'ClientError' },
    detail: {
      tags: ['Domain restrictions (User exemptions)'],
      summary: 'List users exempt from collaboration domain restrictions',
      description:
        'Returns a list of users who have been exempt from the collaboration\ndomain restrictions.',
      operationId: 'get_collaboration_whitelist_exempt_targets',
    },
  })
  .post('/collaboration_whitelist_exempt_targets', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollaborationWhitelistExemptTargetsModel.post_collaboration_whitelist_exempt_targetsBody,
    response: { 200: 'CollaborationAllowlistExemptTarget', default: 'ClientError' },
    detail: {
      tags: ['Domain restrictions (User exemptions)'],
      summary: 'Create user exemption from collaboration domain restrictions',
      description:
        'Exempts a user from the restrictions set out by the allowed list of domains\nfor collaborations.',
      operationId: 'post_collaboration_whitelist_exempt_targets',
    },
  })
  .get(
    '/collaboration_whitelist_exempt_targets/:collaboration_whitelist_exempt_target_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        CollaborationWhitelistExemptTargetsModel.get_collaboration_whitelist_exempt_targets_idParams,
      response: { 200: 'CollaborationAllowlistExemptTarget', default: 'ClientError' },
      detail: {
        tags: ['Domain restrictions (User exemptions)'],
        summary: 'Get user exempt from collaboration domain restrictions',
        description:
          'Returns a users who has been exempt from the collaboration\ndomain restrictions.',
        operationId: 'get_collaboration_whitelist_exempt_targets_id',
      },
    },
  )
  .delete(
    '/collaboration_whitelist_exempt_targets/:collaboration_whitelist_exempt_target_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        CollaborationWhitelistExemptTargetsModel.delete_collaboration_whitelist_exempt_targets_idParams,
      response: { 204: t.Void(), default: 'ClientError' },
      detail: {
        tags: ['Domain restrictions (User exemptions)'],
        summary: 'Remove user from list of users exempt from domain restrictions',
        description:
          "Removes a user's exemption from the restrictions set out by the allowed list\nof domains for collaborations.",
        operationId: 'delete_collaboration_whitelist_exempt_targets_id',
      },
    },
  )
