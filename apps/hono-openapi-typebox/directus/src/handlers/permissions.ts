import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MetadataSchema,
  PermissionsSchema,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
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

export const permissionsHandler = new Hono()
  .get(
    '/permissions',
    describeRoute({
      summary: 'List Permissions',
      description: 'List all permissions.',
      operationId: 'getPermissions',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(PermissionsSchema)),
                    meta: Type.Optional(MetadataSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Permissions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Array(Type.String())),
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Array(Type.String())),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          groupBy: Type.Optional(Type.Array(Type.String())),
          export: Type.Optional(
            Type.Union([
              Type.Literal('csv'),
              Type.Literal('csv_utf8'),
              Type.Literal('json'),
              Type.Literal('xml'),
              Type.Literal('yaml'),
            ]),
          ),
          backlink: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          meta: Type.Optional(
            Type.Union([
              Type.String(),
              Type.Array(Type.Union([Type.Literal('total_count'), Type.Literal('filter_count')])),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/permissions',
    describeRoute({
      summary: 'Create a Permission',
      description: 'Create a new permission.',
      operationId: 'createPermission',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(PermissionsSchema) })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Permissions'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          collection: Type.Optional(
            Type.String({
              description: 'What collection this permission applies to.',
              examples: ['customers'],
            }),
          ),
          comment: Type.Optional(
            Type.Union(
              [
                Type.Literal('none'),
                Type.Literal('create'),
                Type.Literal('update'),
                Type.Literal('full'),
              ],
              { description: 'If the user can post comments.' },
            ),
          ),
          create: Type.Optional(
            Type.Union([Type.Literal('none'), Type.Literal('full')], {
              description: 'If the user can create items.',
            }),
          ),
          delete: Type.Optional(
            Type.Union(
              [
                Type.Literal('none'),
                Type.Literal('mine'),
                Type.Literal('role'),
                Type.Literal('full'),
              ],
              { description: 'If the user can update items.' },
            ),
          ),
          explain: Type.Optional(
            Type.Union(
              [
                Type.Literal('none'),
                Type.Literal('create'),
                Type.Literal('update'),
                Type.Literal('always'),
              ],
              {
                description:
                  'If the user is required to leave a comment explaining what was changed.',
              },
            ),
          ),
          read: Type.Optional(
            Type.Union(
              [
                Type.Literal('none'),
                Type.Literal('mine'),
                Type.Literal('role'),
                Type.Literal('full'),
              ],
              { description: 'If the user can read items.' },
            ),
          ),
          role: Type.Optional(
            Type.Integer({
              description: 'Unique identifier of the role this permission applies to.',
              examples: [3],
            }),
          ),
          read_field_blacklist: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Explicitly denies read access for specific fields.',
              examples: [['featured_image']],
            }),
          ),
          status: Type.Optional(
            Type.String({ description: 'What status this permission applies to.' }),
          ),
          status_blacklist: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Explicitly denies specific statuses to be used.',
            }),
          ),
          update: Type.Optional(
            Type.Union(
              [
                Type.Literal('none'),
                Type.Literal('mine'),
                Type.Literal('role'),
                Type.Literal('full'),
              ],
              { description: 'If the user can update items.' },
            ),
          ),
          write_field_blacklist: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Explicitly denies write access for specific fields.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permissions',
    describeRoute({
      summary: 'Delete Multiple Permissions',
      description: 'Delete multiple existing permissions.',
      tags: ['Permissions'],
      operationId: 'deletePermissions',
      responses: { '200': { description: 'Successful request' }, '401': UnauthorizedErrorResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/permissions',
    describeRoute({
      summary: 'Update Multiple Permissions',
      description: 'Update multiple permissions at the same time.',
      tags: ['Permissions'],
      operationId: 'updatePermissions',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(Type.Array(PermissionsSchema)) }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Array(Type.String())),
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Array(Type.String())),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          keys: Type.Optional(Type.Array(Type.String())),
          data: Type.Optional(
            Type.Object({
              collection: Type.Optional(
                Type.String({
                  description: 'What collection this permission applies to.',
                  examples: ['customers'],
                }),
              ),
              comment: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('none'),
                    Type.Literal('create'),
                    Type.Literal('update'),
                    Type.Literal('full'),
                  ],
                  { description: 'If the user can post comments.' },
                ),
              ),
              create: Type.Optional(
                Type.Union([Type.Literal('none'), Type.Literal('full')], {
                  description: 'If the user can create items.',
                }),
              ),
              delete: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('none'),
                    Type.Literal('mine'),
                    Type.Literal('role'),
                    Type.Literal('full'),
                  ],
                  { description: 'If the user can update items.' },
                ),
              ),
              explain: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('none'),
                    Type.Literal('create'),
                    Type.Literal('update'),
                    Type.Literal('always'),
                  ],
                  {
                    description:
                      'If the user is required to leave a comment explaining what was changed.',
                  },
                ),
              ),
              read: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('none'),
                    Type.Literal('mine'),
                    Type.Literal('role'),
                    Type.Literal('full'),
                  ],
                  { description: 'If the user can read items.' },
                ),
              ),
              role: Type.Optional(
                Type.Integer({
                  description: 'Unique identifier of the role this permission applies to.',
                  examples: [3],
                }),
              ),
              read_field_blacklist: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Explicitly denies read access for specific fields.',
                  examples: [['featured_image']],
                }),
              ),
              status: Type.Optional(
                Type.String({ description: 'What status this permission applies to.' }),
              ),
              status_blacklist: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Explicitly denies specific statuses to be used.',
                }),
              ),
              update: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('none'),
                    Type.Literal('mine'),
                    Type.Literal('role'),
                    Type.Literal('full'),
                  ],
                  { description: 'If the user can update items.' },
                ),
              ),
              write_field_blacklist: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Explicitly denies write access for specific fields.',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/permissions/me',
    describeRoute({
      summary: 'List My Permissions',
      description: 'List the permissions that apply to the current user.',
      operationId: 'getMyPermissions',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(Type.Array(PermissionsSchema)) }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Permissions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/permissions/:id',
    describeRoute({
      summary: 'Retrieve a Permission',
      description: 'Retrieve a single permissions object by unique identifier.',
      operationId: 'getPermission',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(PermissionsSchema) })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Permissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permissions/:id',
    describeRoute({
      summary: 'Delete a Permission',
      description: 'Delete an existing permission',
      operationId: 'deletePermission',
      responses: {
        '200': { description: 'Successful request' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Permissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/permissions/:id',
    describeRoute({
      summary: 'Update a Permission',
      description: 'Update an existing permission',
      operationId: 'updatePermission',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(PermissionsSchema) })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Permissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          collection: Type.Optional(
            Type.Object({}, { description: 'What collection this permission applies to.' }),
          ),
          comment: Type.Optional(
            Type.Union([Type.Literal('none'), Type.Literal('create'), Type.Literal('update')], {
              description: 'If the user can post comments. `full`.',
            }),
          ),
          create: Type.Optional(
            Type.Union([Type.Literal('none'), Type.Literal('full')], {
              description: 'If the user can create items.',
            }),
          ),
          delete: Type.Optional(
            Type.Union(
              [
                Type.Literal('none'),
                Type.Literal('mine'),
                Type.Literal('role'),
                Type.Literal('full'),
              ],
              { description: 'If the user can update items.' },
            ),
          ),
          explain: Type.Optional(
            Type.Union(
              [
                Type.Literal('none'),
                Type.Literal('create'),
                Type.Literal('update'),
                Type.Literal('always'),
              ],
              {
                description:
                  'If the user is required to leave a comment explaining what was changed.',
              },
            ),
          ),
          read: Type.Optional(
            Type.Union(
              [
                Type.Literal('none'),
                Type.Literal('mine'),
                Type.Literal('role'),
                Type.Literal('full'),
              ],
              { description: 'If the user can read items.' },
            ),
          ),
          read_field_blacklist: Type.Optional(
            Type.Object({}, { description: 'Explicitly denies read access for specific fields.' }),
          ),
          role: Type.Optional(
            Type.Object(
              {},
              { description: 'Unique identifier of the role this permission applies to.' },
            ),
          ),
          status: Type.Optional(
            Type.Object({}, { description: 'What status this permission applies to.' }),
          ),
          status_blacklist: Type.Optional(
            Type.Object({}, { description: 'Explicitly denies specific statuses to be used.' }),
          ),
          update: Type.Optional(
            Type.Union(
              [
                Type.Literal('none'),
                Type.Literal('mine'),
                Type.Literal('role'),
                Type.Literal('full'),
              ],
              { description: 'If the user can update items.' },
            ),
          ),
          write_field_blacklist: Type.Optional(
            Type.Object({}, { description: 'Explicitly denies write access for specific fields.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
