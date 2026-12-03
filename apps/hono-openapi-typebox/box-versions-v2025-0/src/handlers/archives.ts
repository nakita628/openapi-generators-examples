import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ArchiveSchema, ArchivesSchema, ClientErrorSchema } from '../components'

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

export const archivesHandler = new Hono()
  .get(
    '/archives',
    describeRoute({
      operationId: 'get_archives_v2025.0',
      summary: 'List archives',
      description:
        'Retrieves archives for an enterprise.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).',
      responses: {
        '200': {
          description: 'Returns a list of archives in the enterprise.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ArchivesSchema)) } },
        },
        '400': {
          description: 'Returned when some of the parameters are missing or not valid.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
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
            'Returned when the authenticated user does not have the right\npermissions to list archives.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description: 'Returned when an unexpected server error occurs.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'Returned when an unexpected client error occurs.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Archives'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          marker: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/archives',
    describeRoute({
      operationId: 'post_archives_v2025.0',
      summary: 'Create archive',
      description:
        'Creates an archive.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).',
      responses: {
        '201': {
          description: 'Returns a new archive object.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ArchiveSchema)) } },
        },
        '400': {
          description: 'Returned when some of the parameters are missing or not valid.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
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
            'Returned when the authenticated user does not have the right\npermissions to create an archive.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description: 'Returned when an archive with the given name already exists.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description: 'Returned when an unexpected server error occurs.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'Returned when an unexpected client error occurs.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Archives'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: 'The name of the archive.',
            examples: ['Some Archive'],
          }),
          description: Type.Optional(
            Type.String({
              description: 'The description of the archive.',
              examples: ['This is an archive for important documents.'],
            }),
          ),
          storage_policy_id: Type.Optional(
            Type.String({
              description: 'The ID of the storage policy that the archive is assigned to.',
              examples: ['100001'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/archives/:archive_id',
    describeRoute({
      operationId: 'put_archives_id_v2025.0',
      summary: 'Update archive',
      description:
        'Updates an archive.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).',
      responses: {
        '200': {
          description: 'Returns the updated archive object.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ArchiveSchema)) } },
        },
        '400': {
          description: 'Returned when some of the parameters are not valid.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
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
            'Returned when the authenticated user does not have the right\npermissions to update the archive.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returned when the archive is not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description: 'Returned when an archive with the given name already exists.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description: 'Returned when an unexpected server error occurs.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'Returned when an unexpected client error occurs.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Archives'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ archive_id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({ description: 'The name of the archive.', examples: ['Some Archive'] }),
          ),
          description: Type.Optional(
            Type.String({
              description: 'The description of the archive.',
              examples: ['This is an archive for important documents.'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/:archive_id',
    describeRoute({
      operationId: 'delete_archives_id_v2025.0',
      summary: 'Delete archive',
      description:
        'Permanently deletes an archive.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).\n\n<Danger>\nThis endpoint is currently unavailable. Please contact support for assistance.\n</Danger>',
      responses: {
        '204': { description: 'Returns an empty response when the archive has been deleted.' },
        '400': {
          description: 'Returns an error if the archive is not empty.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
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
            'Returns an error if the user does not have the right\npermissions to delete the archive.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns an error if the archive is not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description: 'An unexpected server error.',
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
      tags: ['Archives'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ archive_id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
    (c) => { throw new Error('Not implemented') },
  )
