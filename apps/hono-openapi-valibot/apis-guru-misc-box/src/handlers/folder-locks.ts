import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ClientErrorSchema, FolderLockSchema, FolderLocksSchema } from '../components'

export const folderLocksHandler = new Hono()
  .get(
    '/folder_locks',
    describeRoute({
      description:
        'Retrieves folder lock details for a given folder.\n\nYou must be authenticated as the owner or co-owner of the folder to\nuse this endpoint.',
      operationId: 'get_folder_locks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FolderLocksSchema) } },
          description:
            'Returns details for all folder locks applied to the folder, including the\nlock type and user that applied the lock.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned if the folder is not found, or the user does not\nhave access to the folder.',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returned if the `folder_id` is not in a recognized format.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List folder locks',
      tags: ['Folder Locks'],
    }),
    validator('query', v.object({ folder_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folder_locks',
    describeRoute({
      description:
        'Creates a folder lock on a folder, preventing it from being moved and/or\ndeleted.\n\nYou must be authenticated as the owner or co-owner of the folder to\nuse this endpoint.',
      operationId: 'post_folder_locks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FolderLockSchema) } },
          description:
            'Returns the instance of the folder lock that was applied to the folder,\nincluding the user that applied the lock and the operations set.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error when the request body is not valid.\n\n* `schema_validation_failed` - The request body contains a value for\na field that either does not exist, or for which the value or type does\nnot match the expected field type. An example might be an unknown option\nfor an `enum` or `multiSelect` field.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error when the folder was not found.\n\n* `not_found` - The folder could not be found, the user does not have\naccess to the folder, or the user making call is not an owner or co-owner\nof folder.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create folder lock',
      tags: ['Folder Locks'],
    }),
    validator(
      'json',
      v.object({
        folder: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the folder.'),
              v.metadata({ examples: ['1234567890'] }),
            ),
            type: v.pipe(
              v.string(),
              v.description(
                'The content type the lock is being applied to. Only `folder`\nis supported.',
              ),
              v.metadata({ examples: ['folder'] }),
            ),
          }),
          v.description('The folder to apply the lock to.'),
        ),
        locked_operations: v.optional(
          v.pipe(
            v.object({
              delete: v.pipe(
                v.boolean(),
                v.description('Whether deleting the folder should be locked.'),
                v.metadata({ examples: [true] }),
              ),
              move: v.pipe(
                v.boolean(),
                v.description('Whether moving the folder should be locked.'),
                v.metadata({ examples: [true] }),
              ),
            }),
            v.description(
              'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folder_locks/:folder_lock_id',
    describeRoute({
      description:
        'Deletes a folder lock on a given folder.\n\nYou must be authenticated as the owner or co-owner of the folder to\nuse this endpoint.',
      operationId: 'delete_folder_locks_id',
      responses: {
        '204': {
          description: 'Returns an empty response when the folder lock is successfully deleted.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if the user does not have the required\naccess to perform the action.\n\n* `access_denied_insufficient_permissions`: Returned when the\n  user does not have access to the folder.\n\n* `insufficient_scope`: Returned an error if the application\n  does not have the right scope to delete folders. Make sure\n  your application has been configured to read and write all files\n  and folders stored in Box.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if the folder could not be found,\nor the authenticated user does not have access to the folder.\n\n* `not_found` when the authenticated user does not have access\n  to the folder.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Delete folder lock',
      tags: ['Folder Locks'],
    }),
    validator('param', v.object({ folder_lock_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
