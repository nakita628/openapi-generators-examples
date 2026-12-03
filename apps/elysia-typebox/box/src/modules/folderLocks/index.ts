import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  FolderLockSchema,
  FolderLocksSchema,
  UserBaseSchema,
} from '../../components/schemas'
import { FolderLocksModel } from './model'

export const folderLocks = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    FolderLock: FolderLockSchema,
    FolderLocks: FolderLocksSchema,
    UserBase: UserBaseSchema,
  })
  .get('/folder_locks', ({ query }) => { throw new Error('Not implemented') }, {
    query: FolderLocksModel.get_folder_locksQuery,
    response: {
      200: 'FolderLocks',
      403: 'ClientError',
      404: 'ClientError',
      405: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Folder Locks'],
      summary: 'List folder locks',
      description:
        'Retrieves folder lock details for a given folder.\n\nYou must be authenticated as the owner or co-owner of the folder to\nuse this endpoint.',
      operationId: 'get_folder_locks',
    },
  })
  .post('/folder_locks', ({ body }) => { throw new Error('Not implemented') }, {
    body: FolderLocksModel.post_folder_locksBody,
    response: { 200: 'FolderLock', 400: 'ClientError', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Folder Locks'],
      summary: 'Create folder lock',
      description:
        'Creates a folder lock on a folder, preventing it from being moved and/or\ndeleted.\n\nYou must be authenticated as the owner or co-owner of the folder to\nuse this endpoint.',
      operationId: 'post_folder_locks',
    },
  })
  .delete('/folder_locks/:folder_lock_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FolderLocksModel.delete_folder_locks_idParams,
    response: { 204: t.Void(), 403: 'ClientError', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Folder Locks'],
      summary: 'Delete folder lock',
      description:
        'Deletes a folder lock on a given folder.\n\nYou must be authenticated as the owner or co-owner of the folder to\nuse this endpoint.',
      operationId: 'delete_folder_locks_id',
    },
  })
