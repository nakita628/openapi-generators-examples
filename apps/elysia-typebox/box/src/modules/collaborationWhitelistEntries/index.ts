import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  CollaborationAllowlistEntriesSchema,
  CollaborationAllowlistEntrySchema,
} from '../../components/schemas'
import { CollaborationWhitelistEntriesModel } from './model'

export const collaborationWhitelistEntries = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    CollaborationAllowlistEntries: CollaborationAllowlistEntriesSchema,
    CollaborationAllowlistEntry: CollaborationAllowlistEntrySchema,
  })
  .get('/collaboration_whitelist_entries', ({ query }) => { throw new Error('Not implemented') }, {
    query: CollaborationWhitelistEntriesModel.get_collaboration_whitelist_entriesQuery,
    response: { 200: 'CollaborationAllowlistEntries', default: 'ClientError' },
    detail: {
      tags: ['Domain restrictions for collaborations'],
      summary: 'List allowed collaboration domains',
      description:
        'Returns the list domains that have been deemed safe to create collaborations\nfor within the current enterprise.',
      operationId: 'get_collaboration_whitelist_entries',
    },
  })
  .post('/collaboration_whitelist_entries', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollaborationWhitelistEntriesModel.post_collaboration_whitelist_entriesBody,
    response: { 200: 'CollaborationAllowlistEntry', default: 'ClientError' },
    detail: {
      tags: ['Domain restrictions for collaborations'],
      summary: 'Add domain to list of allowed collaboration domains',
      description:
        'Creates a new entry in the list of allowed domains to allow\ncollaboration for.',
      operationId: 'post_collaboration_whitelist_entries',
    },
  })
  .get('/collaboration_whitelist_entries/:collaboration_whitelist_entry_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollaborationWhitelistEntriesModel.get_collaboration_whitelist_entries_idParams,
    response: { 200: 'CollaborationAllowlistEntry', default: 'ClientError' },
    detail: {
      tags: ['Domain restrictions for collaborations'],
      summary: 'Get allowed collaboration domain',
      description:
        'Returns a domain that has been deemed safe to create collaborations\nfor within the current enterprise.',
      operationId: 'get_collaboration_whitelist_entries_id',
    },
  })
  .delete(
    '/collaboration_whitelist_entries/:collaboration_whitelist_entry_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CollaborationWhitelistEntriesModel.delete_collaboration_whitelist_entries_idParams,
      response: { 204: t.Void(), default: 'ClientError' },
      detail: {
        tags: ['Domain restrictions for collaborations'],
        summary: 'Remove domain from list of allowed collaboration domains',
        description:
          'Removes a domain from the list of domains that have been deemed safe to create\ncollaborations for within the current enterprise.',
        operationId: 'delete_collaboration_whitelist_entries_id',
      },
    },
  )
