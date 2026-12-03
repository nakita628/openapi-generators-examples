import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  FileRequestSchema,
  FileRequestCopyRequestSchema,
  FileRequestUpdateRequestSchema,
} from '../components'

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

export const fileRequestsHandler = new Hono()
  .get(
    '/file_requests/:file_request_id',
    describeRoute({
      operationId: 'get_file_requests_id',
      summary: 'Get file request',
      description: 'Retrieves the information about a file request.',
      responses: {
        '200': {
          description: 'Returns a file request object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FileRequestSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the file request is not found, or the user does not\nhave access to the associated folder.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned if the `file_request_id` is not in a recognized format.',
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
      tags: ['File requests'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ file_request_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/file_requests/:file_request_id',
    describeRoute({
      operationId: 'put_file_requests_id',
      summary: 'Update file request',
      description:
        'Updates a file request. This can be used to activate or\ndeactivate a file request.',
      responses: {
        '200': {
          description: 'Returns the updated file request object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FileRequestSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned if the user does not have all the permissions to complete the\nupdate.\n\n* `access_denied_insufficient_permissions` when the authenticated user\ndoes not have access to update the file request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the file request is not found, or the user does not\nhave access to the associated folder.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned if the `file_request_id` is not in a recognized format.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '412': {
          description:
            'Returns an error when the `If-Match` header does not match\nthe current `etag` value of the file request. This indicates that the\nfile request has changed since it was last requested.',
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
      tags: ['File requests'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ file_request_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(FileRequestUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/file_requests/:file_request_id',
    describeRoute({
      operationId: 'delete_file_requests_id',
      summary: 'Delete file request',
      description: 'Deletes a file request permanently.',
      responses: {
        '204': {
          description:
            'Returns an empty response when the file request has been successfully\ndeleted.',
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the file request is not found or has already been deleted,\nor the user does not have access to the associated folder.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned if the `file_request_id` is not in a recognized format.',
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
      tags: ['File requests'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ file_request_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file_requests/:file_request_id/copy',
    describeRoute({
      operationId: 'post_file_requests_id_copy',
      summary: 'Copy file request',
      description:
        'Copies an existing file request that is already present on one folder,\nand applies it to another folder.',
      responses: {
        '200': {
          description: 'Returns updated file request object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FileRequestSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned if the user does not have all the permissions to complete the\nupdate.\n\n* `access_denied_insufficient_permissions` when the authenticated user\ndoes not have access to update the file request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the file request is not found, or the user does not\nhave access to the associated folder.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '405': {
          description: 'Returned if the `file_request_id` is not in a recognized format.',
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
      tags: ['File requests'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ file_request_id: Type.String() }))),
    validator('json', toStandardSchemaV1(FileRequestCopyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
