import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, FolderLockSchema, FolderLocksSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const folderLocksHandler = new Hono()
  .get(
    '/folder_locks',
    describeRoute({
      operationId: 'get_folder_locks',
      summary: 'List folder locks',
      description:
        'Retrieves folder lock details for a given folder.\n\nYou must be authenticated as the owner or co-owner of the folder to\nuse this endpoint.',
      responses: {
        '200': {
          description:
            'Returns details for all folder locks applied to the folder, including the\nlock type and user that applied the lock.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FolderLocksSchema)) },
          },
        },
        '403': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the folder is not found, or the user does not\nhave access to the folder.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned if the `folder_id` is not in a recognized format.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Folder Locks'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ folder_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folder_locks',
    describeRoute({
      operationId: 'post_folder_locks',
      summary: 'Create folder lock',
      description:
        'Creates a folder lock on a folder, preventing it from being moved and/or\ndeleted.\n\nYou must be authenticated as the owner or co-owner of the folder to\nuse this endpoint.',
      responses: {
        '200': {
          description:
            'Returns the instance of the folder lock that was applied to the folder,\nincluding the user that applied the lock and the operations set.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FolderLockSchema)) },
          },
        },
        '400': {
          description:
            'Returns an error when the request body is not valid.\n\n* `schema_validation_failed` - The request body contains a value for\na field that either does not exist, or for which the value or type does\nnot match the expected field type. An example might be an unknown option\nfor an `enum` or `multiSelect` field.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error when the folder was not found.\n\n* `not_found` - The folder could not be found, the user does not have\naccess to the folder, or the user making call is not an owner or co-owner\nof folder.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Folder Locks'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          locked_operations: Type.Optional(
            Type.Object(
              {
                move: Type.Boolean({
                  description: 'Whether moving the folder should be locked.',
                  examples: [true],
                }),
                delete: Type.Boolean({
                  description: 'Whether deleting the folder should be locked.',
                  examples: [true],
                }),
              },
              {
                description:
                  'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
              },
            ),
          ),
          folder: Type.Object(
            {
              type: Type.String({
                description:
                  'The content type the lock is being applied to. Only `folder`\nis supported.',
                examples: ['folder'],
              }),
              id: Type.String({ description: 'The ID of the folder.', examples: ['1234567890'] }),
            },
            { description: 'The folder to apply the lock to.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folder_locks/:folder_lock_id',
    describeRoute({
      operationId: 'delete_folder_locks_id',
      summary: 'Delete folder lock',
      description:
        'Deletes a folder lock on a given folder.\n\nYou must be authenticated as the owner or co-owner of the folder to\nuse this endpoint.',
      responses: {
        '204': {
          description: 'Returns an empty response when the folder lock is successfully deleted.',
        },
        '403': {
          description:
            'Returns an error if the user does not have the required\naccess to perform the action.\n\n* `access_denied_insufficient_permissions`: Returned when the\n  user does not have access to the folder.\n\n* `insufficient_scope`: Returned an error if the application\n  does not have the right scope to delete folders. Make sure\n  your application has been configured to read and write all files\n  and folders stored in Box.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error if the folder could not be found,\nor the authenticated user does not have access to the folder.\n\n* `not_found` when the authenticated user does not have access\n  to the folder.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Folder Locks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ folder_lock_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
