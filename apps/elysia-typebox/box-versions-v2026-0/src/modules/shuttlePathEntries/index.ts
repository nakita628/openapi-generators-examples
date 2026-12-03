import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  ShuttlePathEntriesSchema,
  ShuttlePathEntrySchema,
  ShuttlePathEntryAccountScopeSchema,
  ShuttlePathEntryScopeSchema,
  ShuttlePathEntrySharedSpaceScopeSchema,
} from '../../components/schemas'
import { ShuttlePathEntriesModel } from './model'

export const shuttlePathEntries = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ShuttlePathEntries: ShuttlePathEntriesSchema,
    ShuttlePathEntry: ShuttlePathEntrySchema,
    ShuttlePathEntryAccountScope: ShuttlePathEntryAccountScopeSchema,
    ShuttlePathEntryScope: ShuttlePathEntryScopeSchema,
    ShuttlePathEntrySharedSpaceScope: ShuttlePathEntrySharedSpaceScopeSchema,
  })
  .get('/shuttle_path_entries', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShuttlePathEntriesModel.getShuttlePathEntriesV20260Query,
    headers: ShuttlePathEntriesModel.getShuttlePathEntriesV20260Headers,
    response: {
      200: 'ShuttlePathEntries',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'List shuttle path entries',
      description:
        'Returns a paginated list of source or target path entries for a shuttle\njob. Call with only `job_id` and `side` to list the roots, then browse one\nlevel at a time using `path`, `path_id`, or both. Each entry includes\n`path`, `path_id`, `is_directory`, and a `scope` object (`account` or\n`shared_space`) so a mapping can be created from that row without extra\nbrowse state. Valid values depend on the selected system.',
      operationId: 'get_shuttle_path_entries_v2026.0',
    },
  })
