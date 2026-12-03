import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  GroupSchema,
  ObjectPermissionSchema,
  TokenSchema,
  UserSchema,
  WritableObjectPermissionSchema,
  WritableTokenSchema,
  WritableUserSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/config/',
    describeRoute({
      description: 'Return the UserConfig for the currently authenticated User.',
      operationId: 'users_config_list',
      responses: { '200': { description: '' } },
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/groups/',
    describeRoute({
      description: '',
      operationId: 'users_groups_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(GroupSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt()),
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/groups/',
    describeRoute({
      description: '',
      operationId: 'users_groups_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', Schema.toStandardSchemaV1(GroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/groups/',
    describeRoute({
      description: '',
      operationId: 'users_groups_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', Schema.toStandardSchemaV1(GroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/groups/',
    describeRoute({
      description: '',
      operationId: 'users_groups_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/groups/',
    describeRoute({
      description: '',
      operationId: 'users_groups_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', Schema.toStandardSchemaV1(GroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/groups/:id/',
    describeRoute({
      description: '',
      operationId: 'users_groups_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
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
  .put(
    '/users/groups/:id/',
    describeRoute({
      description: '',
      operationId: 'users_groups_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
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
    validator('json', Schema.toStandardSchemaV1(GroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/groups/:id/',
    describeRoute({
      description: '',
      operationId: 'users_groups_delete',
      responses: { '204': { description: '' } },
      tags: ['users'],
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
    '/users/groups/:id/',
    describeRoute({
      description: '',
      operationId: 'users_groups_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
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
    validator('json', Schema.toStandardSchemaV1(GroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/permissions/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(ObjectPermissionSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.String),
          object_types: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          group_id: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          object_types__n: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          user_id__n: Schema.optionalKey(Schema.String),
          user__n: Schema.optionalKey(Schema.String),
          group_id__n: Schema.optionalKey(Schema.String),
          group__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt()),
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/permissions/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectPermissionSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableObjectPermissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/permissions/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectPermissionSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableObjectPermissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/permissions/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/permissions/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectPermissionSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableObjectPermissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/permissions/:id/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectPermissionSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['users'],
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
  .put(
    '/users/permissions/:id/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectPermissionSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['users'],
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
    validator('json', Schema.toStandardSchemaV1(WritableObjectPermissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/permissions/:id/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_delete',
      responses: { '204': { description: '' } },
      tags: ['users'],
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
    '/users/permissions/:id/',
    describeRoute({
      description: '',
      operationId: 'users_permissions_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectPermissionSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['users'],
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
    validator('json', Schema.toStandardSchemaV1(WritableObjectPermissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/tokens/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(TokenSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          write_enabled: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          expires: Schema.optionalKey(Schema.String),
          expires__gte: Schema.optionalKey(Schema.String),
          expires__lte: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          key__n: Schema.optionalKey(Schema.String),
          key__ic: Schema.optionalKey(Schema.String),
          key__nic: Schema.optionalKey(Schema.String),
          key__iew: Schema.optionalKey(Schema.String),
          key__niew: Schema.optionalKey(Schema.String),
          key__isw: Schema.optionalKey(Schema.String),
          key__nisw: Schema.optionalKey(Schema.String),
          key__ie: Schema.optionalKey(Schema.String),
          key__nie: Schema.optionalKey(Schema.String),
          key__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          user_id__n: Schema.optionalKey(Schema.String),
          user__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt()),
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/tokens/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/tokens/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/tokens/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/tokens/provision/',
    describeRoute({
      description: 'Non-authenticated REST API endpoint via which a user may create a Token.',
      operationId: 'users_tokens_provision_create',
      responses: { '201': { description: '' } },
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/tokens/:id/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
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
  .put(
    '/users/tokens/:id/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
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
    validator('json', Schema.toStandardSchemaV1(WritableTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/tokens/:id/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_delete',
      responses: { '204': { description: '' } },
      tags: ['users'],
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
    '/users/tokens/:id/',
    describeRoute({
      description: '',
      operationId: 'users_tokens_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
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
    validator('json', Schema.toStandardSchemaV1(WritableTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/users/',
    describeRoute({
      description: '',
      operationId: 'users_users_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(UserSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          first_name: Schema.optionalKey(Schema.String),
          last_name: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          is_staff: Schema.optionalKey(Schema.String),
          is_active: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          group_id: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          username__n: Schema.optionalKey(Schema.String),
          username__ic: Schema.optionalKey(Schema.String),
          username__nic: Schema.optionalKey(Schema.String),
          username__iew: Schema.optionalKey(Schema.String),
          username__niew: Schema.optionalKey(Schema.String),
          username__isw: Schema.optionalKey(Schema.String),
          username__nisw: Schema.optionalKey(Schema.String),
          username__ie: Schema.optionalKey(Schema.String),
          username__nie: Schema.optionalKey(Schema.String),
          username__empty: Schema.optionalKey(Schema.String),
          first_name__n: Schema.optionalKey(Schema.String),
          first_name__ic: Schema.optionalKey(Schema.String),
          first_name__nic: Schema.optionalKey(Schema.String),
          first_name__iew: Schema.optionalKey(Schema.String),
          first_name__niew: Schema.optionalKey(Schema.String),
          first_name__isw: Schema.optionalKey(Schema.String),
          first_name__nisw: Schema.optionalKey(Schema.String),
          first_name__ie: Schema.optionalKey(Schema.String),
          first_name__nie: Schema.optionalKey(Schema.String),
          first_name__empty: Schema.optionalKey(Schema.String),
          last_name__n: Schema.optionalKey(Schema.String),
          last_name__ic: Schema.optionalKey(Schema.String),
          last_name__nic: Schema.optionalKey(Schema.String),
          last_name__iew: Schema.optionalKey(Schema.String),
          last_name__niew: Schema.optionalKey(Schema.String),
          last_name__isw: Schema.optionalKey(Schema.String),
          last_name__nisw: Schema.optionalKey(Schema.String),
          last_name__ie: Schema.optionalKey(Schema.String),
          last_name__nie: Schema.optionalKey(Schema.String),
          last_name__empty: Schema.optionalKey(Schema.String),
          email__n: Schema.optionalKey(Schema.String),
          email__ic: Schema.optionalKey(Schema.String),
          email__nic: Schema.optionalKey(Schema.String),
          email__iew: Schema.optionalKey(Schema.String),
          email__niew: Schema.optionalKey(Schema.String),
          email__isw: Schema.optionalKey(Schema.String),
          email__nisw: Schema.optionalKey(Schema.String),
          email__ie: Schema.optionalKey(Schema.String),
          email__nie: Schema.optionalKey(Schema.String),
          email__empty: Schema.optionalKey(Schema.String),
          group_id__n: Schema.optionalKey(Schema.String),
          group__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt()),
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/users/',
    describeRoute({
      description: '',
      operationId: 'users_users_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/users/',
    describeRoute({
      description: '',
      operationId: 'users_users_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/users/',
    describeRoute({
      description: '',
      operationId: 'users_users_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/users/',
    describeRoute({
      description: '',
      operationId: 'users_users_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/users/:id/',
    describeRoute({
      description: '',
      operationId: 'users_users_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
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
  .put(
    '/users/users/:id/',
    describeRoute({
      description: '',
      operationId: 'users_users_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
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
    validator('json', Schema.toStandardSchemaV1(WritableUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/users/:id/',
    describeRoute({
      description: '',
      operationId: 'users_users_delete',
      responses: { '204': { description: '' } },
      tags: ['users'],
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
    '/users/users/:id/',
    describeRoute({
      description: '',
      operationId: 'users_users_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: '',
        },
      },
      tags: ['users'],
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
    validator('json', Schema.toStandardSchemaV1(WritableUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
