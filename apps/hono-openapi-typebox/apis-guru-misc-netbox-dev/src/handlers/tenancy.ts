import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ContactSchema,
  ContactAssignmentSchema,
  ContactGroupSchema,
  ContactRoleSchema,
  TenantSchema,
  TenantGroupSchema,
  WritableContactSchema,
  WritableContactAssignmentSchema,
  WritableContactGroupSchema,
  WritableTenantSchema,
  WritableTenantGroupSchema,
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

export const tenancyHandler = new Hono()
  .get(
    '/tenancy/contact-assignments/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ContactAssignmentSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          content_type_id: Type.Optional(Type.String()),
          object_id: Type.Optional(Type.String()),
          priority: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          content_type: Type.Optional(Type.String()),
          contact_id: Type.Optional(Type.String()),
          role_id: Type.Optional(Type.String()),
          role: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          content_type_id__n: Type.Optional(Type.String()),
          object_id__n: Type.Optional(Type.String()),
          object_id__lte: Type.Optional(Type.String()),
          object_id__lt: Type.Optional(Type.String()),
          object_id__gte: Type.Optional(Type.String()),
          object_id__gt: Type.Optional(Type.String()),
          priority__n: Type.Optional(Type.String()),
          created__n: Type.Optional(Type.String()),
          created__lte: Type.Optional(Type.String()),
          created__lt: Type.Optional(Type.String()),
          created__gte: Type.Optional(Type.String()),
          created__gt: Type.Optional(Type.String()),
          last_updated__n: Type.Optional(Type.String()),
          last_updated__lte: Type.Optional(Type.String()),
          last_updated__lt: Type.Optional(Type.String()),
          last_updated__gte: Type.Optional(Type.String()),
          last_updated__gt: Type.Optional(Type.String()),
          content_type__n: Type.Optional(Type.String()),
          contact_id__n: Type.Optional(Type.String()),
          role_id__n: Type.Optional(Type.String()),
          role__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/contact-assignments/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactAssignmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(WritableContactAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tenancy/contact-assignments/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactAssignmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(WritableContactAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/contact-assignments/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/contact-assignments/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactAssignmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(WritableContactAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/contact-assignments/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactAssignmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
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
  .put(
    '/tenancy/contact-assignments/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactAssignmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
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
    validator('json', toStandardSchemaV1(WritableContactAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/contact-assignments/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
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
    '/tenancy/contact-assignments/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactAssignmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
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
    validator('json', toStandardSchemaV1(WritableContactAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/contact-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ContactGroupSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          parent_id: Type.Optional(Type.String()),
          parent: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          slug__n: Type.Optional(Type.String()),
          slug__ic: Type.Optional(Type.String()),
          slug__nic: Type.Optional(Type.String()),
          slug__iew: Type.Optional(Type.String()),
          slug__niew: Type.Optional(Type.String()),
          slug__isw: Type.Optional(Type.String()),
          slug__nisw: Type.Optional(Type.String()),
          slug__ie: Type.Optional(Type.String()),
          slug__nie: Type.Optional(Type.String()),
          slug__empty: Type.Optional(Type.String()),
          description__n: Type.Optional(Type.String()),
          description__ic: Type.Optional(Type.String()),
          description__nic: Type.Optional(Type.String()),
          description__iew: Type.Optional(Type.String()),
          description__niew: Type.Optional(Type.String()),
          description__isw: Type.Optional(Type.String()),
          description__nisw: Type.Optional(Type.String()),
          description__ie: Type.Optional(Type.String()),
          description__nie: Type.Optional(Type.String()),
          description__empty: Type.Optional(Type.String()),
          created__n: Type.Optional(Type.String()),
          created__lte: Type.Optional(Type.String()),
          created__lt: Type.Optional(Type.String()),
          created__gte: Type.Optional(Type.String()),
          created__gt: Type.Optional(Type.String()),
          last_updated__n: Type.Optional(Type.String()),
          last_updated__lte: Type.Optional(Type.String()),
          last_updated__lt: Type.Optional(Type.String()),
          last_updated__gte: Type.Optional(Type.String()),
          last_updated__gt: Type.Optional(Type.String()),
          tag__n: Type.Optional(Type.String()),
          parent_id__n: Type.Optional(Type.String()),
          parent__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/contact-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(WritableContactGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tenancy/contact-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(WritableContactGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/contact-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/contact-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(WritableContactGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/contact-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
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
  .put(
    '/tenancy/contact-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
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
    validator('json', toStandardSchemaV1(WritableContactGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/contact-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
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
    '/tenancy/contact-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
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
    validator('json', toStandardSchemaV1(WritableContactGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/contact-roles/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ContactRoleSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          slug__n: Type.Optional(Type.String()),
          slug__ic: Type.Optional(Type.String()),
          slug__nic: Type.Optional(Type.String()),
          slug__iew: Type.Optional(Type.String()),
          slug__niew: Type.Optional(Type.String()),
          slug__isw: Type.Optional(Type.String()),
          slug__nisw: Type.Optional(Type.String()),
          slug__ie: Type.Optional(Type.String()),
          slug__nie: Type.Optional(Type.String()),
          slug__empty: Type.Optional(Type.String()),
          description__n: Type.Optional(Type.String()),
          description__ic: Type.Optional(Type.String()),
          description__nic: Type.Optional(Type.String()),
          description__iew: Type.Optional(Type.String()),
          description__niew: Type.Optional(Type.String()),
          description__isw: Type.Optional(Type.String()),
          description__nisw: Type.Optional(Type.String()),
          description__ie: Type.Optional(Type.String()),
          description__nie: Type.Optional(Type.String()),
          description__empty: Type.Optional(Type.String()),
          created__n: Type.Optional(Type.String()),
          created__lte: Type.Optional(Type.String()),
          created__lt: Type.Optional(Type.String()),
          created__gte: Type.Optional(Type.String()),
          created__gt: Type.Optional(Type.String()),
          last_updated__n: Type.Optional(Type.String()),
          last_updated__lte: Type.Optional(Type.String()),
          last_updated__lt: Type.Optional(Type.String()),
          last_updated__gte: Type.Optional(Type.String()),
          last_updated__gt: Type.Optional(Type.String()),
          tag__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/contact-roles/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(ContactRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tenancy/contact-roles/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(ContactRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/contact-roles/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/contact-roles/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(ContactRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/contact-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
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
  .put(
    '/tenancy/contact-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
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
    validator('json', toStandardSchemaV1(ContactRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/contact-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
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
    '/tenancy/contact-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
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
    validator('json', toStandardSchemaV1(ContactRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/contacts/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ContactSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          title: Type.Optional(Type.String()),
          phone: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          address: Type.Optional(Type.String()),
          link: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          group_id: Type.Optional(Type.String()),
          group: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          title__n: Type.Optional(Type.String()),
          title__ic: Type.Optional(Type.String()),
          title__nic: Type.Optional(Type.String()),
          title__iew: Type.Optional(Type.String()),
          title__niew: Type.Optional(Type.String()),
          title__isw: Type.Optional(Type.String()),
          title__nisw: Type.Optional(Type.String()),
          title__ie: Type.Optional(Type.String()),
          title__nie: Type.Optional(Type.String()),
          title__empty: Type.Optional(Type.String()),
          phone__n: Type.Optional(Type.String()),
          phone__ic: Type.Optional(Type.String()),
          phone__nic: Type.Optional(Type.String()),
          phone__iew: Type.Optional(Type.String()),
          phone__niew: Type.Optional(Type.String()),
          phone__isw: Type.Optional(Type.String()),
          phone__nisw: Type.Optional(Type.String()),
          phone__ie: Type.Optional(Type.String()),
          phone__nie: Type.Optional(Type.String()),
          phone__empty: Type.Optional(Type.String()),
          email__n: Type.Optional(Type.String()),
          email__ic: Type.Optional(Type.String()),
          email__nic: Type.Optional(Type.String()),
          email__iew: Type.Optional(Type.String()),
          email__niew: Type.Optional(Type.String()),
          email__isw: Type.Optional(Type.String()),
          email__nisw: Type.Optional(Type.String()),
          email__ie: Type.Optional(Type.String()),
          email__nie: Type.Optional(Type.String()),
          email__empty: Type.Optional(Type.String()),
          address__n: Type.Optional(Type.String()),
          address__ic: Type.Optional(Type.String()),
          address__nic: Type.Optional(Type.String()),
          address__iew: Type.Optional(Type.String()),
          address__niew: Type.Optional(Type.String()),
          address__isw: Type.Optional(Type.String()),
          address__nisw: Type.Optional(Type.String()),
          address__ie: Type.Optional(Type.String()),
          address__nie: Type.Optional(Type.String()),
          address__empty: Type.Optional(Type.String()),
          link__n: Type.Optional(Type.String()),
          link__ic: Type.Optional(Type.String()),
          link__nic: Type.Optional(Type.String()),
          link__iew: Type.Optional(Type.String()),
          link__niew: Type.Optional(Type.String()),
          link__isw: Type.Optional(Type.String()),
          link__nisw: Type.Optional(Type.String()),
          link__ie: Type.Optional(Type.String()),
          link__nie: Type.Optional(Type.String()),
          link__empty: Type.Optional(Type.String()),
          created__n: Type.Optional(Type.String()),
          created__lte: Type.Optional(Type.String()),
          created__lt: Type.Optional(Type.String()),
          created__gte: Type.Optional(Type.String()),
          created__gt: Type.Optional(Type.String()),
          last_updated__n: Type.Optional(Type.String()),
          last_updated__lte: Type.Optional(Type.String()),
          last_updated__lt: Type.Optional(Type.String()),
          last_updated__gte: Type.Optional(Type.String()),
          last_updated__gt: Type.Optional(Type.String()),
          tag__n: Type.Optional(Type.String()),
          group_id__n: Type.Optional(Type.String()),
          group__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/contacts/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ContactSchema)) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(WritableContactSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tenancy/contacts/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ContactSchema)) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(WritableContactSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/contacts/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/contacts/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ContactSchema)) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(WritableContactSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/contacts/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ContactSchema)) } },
          description: '',
        },
      },
      tags: ['tenancy'],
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
  .put(
    '/tenancy/contacts/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ContactSchema)) } },
          description: '',
        },
      },
      tags: ['tenancy'],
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
    validator('json', toStandardSchemaV1(WritableContactSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/contacts/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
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
    '/tenancy/contacts/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ContactSchema)) } },
          description: '',
        },
      },
      tags: ['tenancy'],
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
    validator('json', toStandardSchemaV1(WritableContactSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/tenant-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(TenantGroupSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          parent_id: Type.Optional(Type.String()),
          parent: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          slug__n: Type.Optional(Type.String()),
          slug__ic: Type.Optional(Type.String()),
          slug__nic: Type.Optional(Type.String()),
          slug__iew: Type.Optional(Type.String()),
          slug__niew: Type.Optional(Type.String()),
          slug__isw: Type.Optional(Type.String()),
          slug__nisw: Type.Optional(Type.String()),
          slug__ie: Type.Optional(Type.String()),
          slug__nie: Type.Optional(Type.String()),
          slug__empty: Type.Optional(Type.String()),
          description__n: Type.Optional(Type.String()),
          description__ic: Type.Optional(Type.String()),
          description__nic: Type.Optional(Type.String()),
          description__iew: Type.Optional(Type.String()),
          description__niew: Type.Optional(Type.String()),
          description__isw: Type.Optional(Type.String()),
          description__nisw: Type.Optional(Type.String()),
          description__ie: Type.Optional(Type.String()),
          description__nie: Type.Optional(Type.String()),
          description__empty: Type.Optional(Type.String()),
          created__n: Type.Optional(Type.String()),
          created__lte: Type.Optional(Type.String()),
          created__lt: Type.Optional(Type.String()),
          created__gte: Type.Optional(Type.String()),
          created__gt: Type.Optional(Type.String()),
          last_updated__n: Type.Optional(Type.String()),
          last_updated__lte: Type.Optional(Type.String()),
          last_updated__lt: Type.Optional(Type.String()),
          last_updated__gte: Type.Optional(Type.String()),
          last_updated__gt: Type.Optional(Type.String()),
          tag__n: Type.Optional(Type.String()),
          parent_id__n: Type.Optional(Type.String()),
          parent__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/tenant-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TenantGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(WritableTenantGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tenancy/tenant-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TenantGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(WritableTenantGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/tenant-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/tenant-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TenantGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(WritableTenantGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/tenant-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TenantGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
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
  .put(
    '/tenancy/tenant-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TenantGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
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
    validator('json', toStandardSchemaV1(WritableTenantGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/tenant-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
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
    '/tenancy/tenant-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TenantGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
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
    validator('json', toStandardSchemaV1(WritableTenantGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/tenants/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(TenantSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          contact: Type.Optional(Type.String()),
          contact_role: Type.Optional(Type.String()),
          contact_group: Type.Optional(Type.String()),
          group_id: Type.Optional(Type.String()),
          group: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          slug__n: Type.Optional(Type.String()),
          slug__ic: Type.Optional(Type.String()),
          slug__nic: Type.Optional(Type.String()),
          slug__iew: Type.Optional(Type.String()),
          slug__niew: Type.Optional(Type.String()),
          slug__isw: Type.Optional(Type.String()),
          slug__nisw: Type.Optional(Type.String()),
          slug__ie: Type.Optional(Type.String()),
          slug__nie: Type.Optional(Type.String()),
          slug__empty: Type.Optional(Type.String()),
          description__n: Type.Optional(Type.String()),
          description__ic: Type.Optional(Type.String()),
          description__nic: Type.Optional(Type.String()),
          description__iew: Type.Optional(Type.String()),
          description__niew: Type.Optional(Type.String()),
          description__isw: Type.Optional(Type.String()),
          description__nisw: Type.Optional(Type.String()),
          description__ie: Type.Optional(Type.String()),
          description__nie: Type.Optional(Type.String()),
          description__empty: Type.Optional(Type.String()),
          created__n: Type.Optional(Type.String()),
          created__lte: Type.Optional(Type.String()),
          created__lt: Type.Optional(Type.String()),
          created__gte: Type.Optional(Type.String()),
          created__gt: Type.Optional(Type.String()),
          last_updated__n: Type.Optional(Type.String()),
          last_updated__lte: Type.Optional(Type.String()),
          last_updated__lt: Type.Optional(Type.String()),
          last_updated__gte: Type.Optional(Type.String()),
          last_updated__gt: Type.Optional(Type.String()),
          tag__n: Type.Optional(Type.String()),
          contact__n: Type.Optional(Type.String()),
          contact_role__n: Type.Optional(Type.String()),
          contact_group__n: Type.Optional(Type.String()),
          group_id__n: Type.Optional(Type.String()),
          group__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/tenants/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TenantSchema)) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(WritableTenantSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tenancy/tenants/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TenantSchema)) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(WritableTenantSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/tenants/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/tenants/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TenantSchema)) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', toStandardSchemaV1(WritableTenantSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/tenants/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TenantSchema)) } },
          description: '',
        },
      },
      tags: ['tenancy'],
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
  .put(
    '/tenancy/tenants/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TenantSchema)) } },
          description: '',
        },
      },
      tags: ['tenancy'],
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
    validator('json', toStandardSchemaV1(WritableTenantSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/tenants/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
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
    '/tenancy/tenants/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TenantSchema)) } },
          description: '',
        },
      },
      tags: ['tenancy'],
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
    validator('json', toStandardSchemaV1(WritableTenantSchema)),
    (c) => { throw new Error('Not implemented') },
  )
