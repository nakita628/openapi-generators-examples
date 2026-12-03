import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  MetadataSchema,
  PermissionsSchema,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(PermissionsSchema)),
                    meta: Schema.optionalKey(MetadataSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          groupBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
          backlink: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          meta: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.Literals(['total_count', 'filter_count']))),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PermissionsSchema) }),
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
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.String.annotate({
              description: 'What collection this permission applies to.',
              jsonSchemaExamples: ['customers'],
            }),
          ),
          comment: Schema.optionalKey(
            Schema.Literals(['none', 'create', 'update', 'full']).annotate({
              description: 'If the user can post comments.',
            }),
          ),
          create: Schema.optionalKey(
            Schema.Literals(['none', 'full']).annotate({
              description: 'If the user can create items.',
            }),
          ),
          delete: Schema.optionalKey(
            Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
              description: 'If the user can update items.',
            }),
          ),
          explain: Schema.optionalKey(
            Schema.Literals(['none', 'create', 'update', 'always']).annotate({
              description:
                'If the user is required to leave a comment explaining what was changed.',
            }),
          ),
          read: Schema.optionalKey(
            Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
              description: 'If the user can read items.',
            }),
          ),
          role: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Unique identifier of the role this permission applies to.',
              jsonSchemaExamples: [3],
            }),
          ),
          read_field_blacklist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Explicitly denies read access for specific fields.',
              jsonSchemaExamples: [['featured_image']],
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'What status this permission applies to.' }),
          ),
          status_blacklist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Explicitly denies specific statuses to be used.',
            }),
          ),
          update: Schema.optionalKey(
            Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
              description: 'If the user can update items.',
            }),
          ),
          write_field_blacklist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(PermissionsSchema)) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keys: Schema.optionalKey(Schema.Array(Schema.String)),
          data: Schema.optionalKey(
            Schema.Struct({
              collection: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'What collection this permission applies to.',
                  jsonSchemaExamples: ['customers'],
                }),
              ),
              comment: Schema.optionalKey(
                Schema.Literals(['none', 'create', 'update', 'full']).annotate({
                  description: 'If the user can post comments.',
                }),
              ),
              create: Schema.optionalKey(
                Schema.Literals(['none', 'full']).annotate({
                  description: 'If the user can create items.',
                }),
              ),
              delete: Schema.optionalKey(
                Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
                  description: 'If the user can update items.',
                }),
              ),
              explain: Schema.optionalKey(
                Schema.Literals(['none', 'create', 'update', 'always']).annotate({
                  description:
                    'If the user is required to leave a comment explaining what was changed.',
                }),
              ),
              read: Schema.optionalKey(
                Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
                  description: 'If the user can read items.',
                }),
              ),
              role: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Unique identifier of the role this permission applies to.',
                  jsonSchemaExamples: [3],
                }),
              ),
              read_field_blacklist: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Explicitly denies read access for specific fields.',
                  jsonSchemaExamples: [['featured_image']],
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'What status this permission applies to.' }),
              ),
              status_blacklist: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Explicitly denies specific statuses to be used.',
                }),
              ),
              update: Schema.optionalKey(
                Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
                  description: 'If the user can update items.',
                }),
              ),
              write_field_blacklist: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(PermissionsSchema)) }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PermissionsSchema) }),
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PermissionsSchema) }),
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'What collection this permission applies to.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.Literals(['none', 'create', 'update']).annotate({
              description: 'If the user can post comments. `full`.',
            }),
          ),
          create: Schema.optionalKey(
            Schema.Literals(['none', 'full']).annotate({
              description: 'If the user can create items.',
            }),
          ),
          delete: Schema.optionalKey(
            Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
              description: 'If the user can update items.',
            }),
          ),
          explain: Schema.optionalKey(
            Schema.Literals(['none', 'create', 'update', 'always']).annotate({
              description:
                'If the user is required to leave a comment explaining what was changed.',
            }),
          ),
          read: Schema.optionalKey(
            Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
              description: 'If the user can read items.',
            }),
          ),
          read_field_blacklist: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Explicitly denies read access for specific fields.',
            }),
          ),
          role: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Unique identifier of the role this permission applies to.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'What status this permission applies to.' }),
          ),
          status_blacklist: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Explicitly denies specific statuses to be used.',
            }),
          ),
          update: Schema.optionalKey(
            Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
              description: 'If the user can update items.',
            }),
          ),
          write_field_blacklist: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Explicitly denies write access for specific fields.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
