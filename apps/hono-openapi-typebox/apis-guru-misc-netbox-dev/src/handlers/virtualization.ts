import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClusterSchema,
  ClusterGroupSchema,
  ClusterTypeSchema,
  VMInterfaceSchema,
  VirtualMachineWithConfigContextSchema,
  WritableClusterSchema,
  WritableVMInterfaceSchema,
  WritableVirtualMachineWithConfigContextSchema,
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

export const virtualizationHandler = new Hono()
  .get(
    '/virtualization/cluster-groups/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_list',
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
                    results: Type.Array(ClusterGroupSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    '/virtualization/cluster-groups/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClusterGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', toStandardSchemaV1(ClusterGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualization/cluster-groups/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClusterGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', toStandardSchemaV1(ClusterGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/cluster-groups/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/virtualization/cluster-groups/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClusterGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', toStandardSchemaV1(ClusterGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/cluster-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClusterGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    '/virtualization/cluster-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClusterGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', toStandardSchemaV1(ClusterGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/cluster-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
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
    '/virtualization/cluster-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-groups_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClusterGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', toStandardSchemaV1(ClusterGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/cluster-types/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_list',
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
                    results: Type.Array(ClusterTypeSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    '/virtualization/cluster-types/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClusterTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', toStandardSchemaV1(ClusterTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualization/cluster-types/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClusterTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', toStandardSchemaV1(ClusterTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/cluster-types/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/virtualization/cluster-types/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClusterTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', toStandardSchemaV1(ClusterTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/cluster-types/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClusterTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    '/virtualization/cluster-types/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClusterTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', toStandardSchemaV1(ClusterTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/cluster-types/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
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
    '/virtualization/cluster-types/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_cluster-types_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClusterTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', toStandardSchemaV1(ClusterTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/clusters/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_list',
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
                    results: Type.Array(ClusterSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          tenant_group_id: Type.Optional(Type.String()),
          tenant_group: Type.Optional(Type.String()),
          tenant_id: Type.Optional(Type.String()),
          tenant: Type.Optional(Type.String()),
          contact: Type.Optional(Type.String()),
          contact_role: Type.Optional(Type.String()),
          contact_group: Type.Optional(Type.String()),
          region_id: Type.Optional(Type.String()),
          region: Type.Optional(Type.String()),
          site_group_id: Type.Optional(Type.String()),
          site_group: Type.Optional(Type.String()),
          site_id: Type.Optional(Type.String()),
          site: Type.Optional(Type.String()),
          group_id: Type.Optional(Type.String()),
          group: Type.Optional(Type.String()),
          type_id: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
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
          tenant_group_id__n: Type.Optional(Type.String()),
          tenant_group__n: Type.Optional(Type.String()),
          tenant_id__n: Type.Optional(Type.String()),
          tenant__n: Type.Optional(Type.String()),
          contact__n: Type.Optional(Type.String()),
          contact_role__n: Type.Optional(Type.String()),
          contact_group__n: Type.Optional(Type.String()),
          region_id__n: Type.Optional(Type.String()),
          region__n: Type.Optional(Type.String()),
          site_group_id__n: Type.Optional(Type.String()),
          site_group__n: Type.Optional(Type.String()),
          site_id__n: Type.Optional(Type.String()),
          site__n: Type.Optional(Type.String()),
          group_id__n: Type.Optional(Type.String()),
          group__n: Type.Optional(Type.String()),
          type_id__n: Type.Optional(Type.String()),
          type__n: Type.Optional(Type.String()),
          status__n: Type.Optional(Type.String()),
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
    '/virtualization/clusters/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClusterSchema)) } },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', toStandardSchemaV1(WritableClusterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualization/clusters/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClusterSchema)) } },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', toStandardSchemaV1(WritableClusterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/clusters/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/virtualization/clusters/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClusterSchema)) } },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', toStandardSchemaV1(WritableClusterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/clusters/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClusterSchema)) } },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    '/virtualization/clusters/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClusterSchema)) } },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', toStandardSchemaV1(WritableClusterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/clusters/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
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
    '/virtualization/clusters/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_clusters_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ClusterSchema)) } },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', toStandardSchemaV1(WritableClusterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/interfaces/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_list',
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
                    results: Type.Array(VMInterfaceSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          enabled: Type.Optional(Type.String()),
          mtu: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          cluster_id: Type.Optional(Type.String()),
          cluster: Type.Optional(Type.String()),
          virtual_machine_id: Type.Optional(Type.String()),
          virtual_machine: Type.Optional(Type.String()),
          parent_id: Type.Optional(Type.String()),
          bridge_id: Type.Optional(Type.String()),
          mac_address: Type.Optional(Type.String()),
          vrf_id: Type.Optional(Type.String()),
          vrf: Type.Optional(Type.String()),
          l2vpn_id: Type.Optional(Type.String()),
          l2vpn: Type.Optional(Type.String()),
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
          mtu__n: Type.Optional(Type.String()),
          mtu__lte: Type.Optional(Type.String()),
          mtu__lt: Type.Optional(Type.String()),
          mtu__gte: Type.Optional(Type.String()),
          mtu__gt: Type.Optional(Type.String()),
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
          cluster_id__n: Type.Optional(Type.String()),
          cluster__n: Type.Optional(Type.String()),
          virtual_machine_id__n: Type.Optional(Type.String()),
          virtual_machine__n: Type.Optional(Type.String()),
          parent_id__n: Type.Optional(Type.String()),
          bridge_id__n: Type.Optional(Type.String()),
          mac_address__n: Type.Optional(Type.String()),
          mac_address__ic: Type.Optional(Type.String()),
          mac_address__nic: Type.Optional(Type.String()),
          mac_address__iew: Type.Optional(Type.String()),
          mac_address__niew: Type.Optional(Type.String()),
          mac_address__isw: Type.Optional(Type.String()),
          mac_address__nisw: Type.Optional(Type.String()),
          mac_address__ie: Type.Optional(Type.String()),
          mac_address__nie: Type.Optional(Type.String()),
          vrf_id__n: Type.Optional(Type.String()),
          vrf__n: Type.Optional(Type.String()),
          l2vpn_id__n: Type.Optional(Type.String()),
          l2vpn__n: Type.Optional(Type.String()),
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
    '/virtualization/interfaces/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VMInterfaceSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', toStandardSchemaV1(WritableVMInterfaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualization/interfaces/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VMInterfaceSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', toStandardSchemaV1(WritableVMInterfaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/interfaces/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/virtualization/interfaces/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VMInterfaceSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', toStandardSchemaV1(WritableVMInterfaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/interfaces/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VMInterfaceSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    '/virtualization/interfaces/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VMInterfaceSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', toStandardSchemaV1(WritableVMInterfaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/interfaces/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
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
    '/virtualization/interfaces/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_interfaces_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VMInterfaceSchema)) },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', toStandardSchemaV1(WritableVMInterfaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/virtual-machines/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_list',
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
                    results: Type.Array(VirtualMachineWithConfigContextSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          cluster: Type.Optional(Type.String()),
          vcpus: Type.Optional(Type.String()),
          memory: Type.Optional(Type.String()),
          disk: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          tenant_group_id: Type.Optional(Type.String()),
          tenant_group: Type.Optional(Type.String()),
          tenant_id: Type.Optional(Type.String()),
          tenant: Type.Optional(Type.String()),
          contact: Type.Optional(Type.String()),
          contact_role: Type.Optional(Type.String()),
          contact_group: Type.Optional(Type.String()),
          local_context_data: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          cluster_group_id: Type.Optional(Type.String()),
          cluster_group: Type.Optional(Type.String()),
          cluster_type_id: Type.Optional(Type.String()),
          cluster_type: Type.Optional(Type.String()),
          cluster_id: Type.Optional(Type.String()),
          device_id: Type.Optional(Type.String()),
          device: Type.Optional(Type.String()),
          region_id: Type.Optional(Type.String()),
          region: Type.Optional(Type.String()),
          site_group_id: Type.Optional(Type.String()),
          site_group: Type.Optional(Type.String()),
          site_id: Type.Optional(Type.String()),
          site: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          role_id: Type.Optional(Type.String()),
          role: Type.Optional(Type.String()),
          platform_id: Type.Optional(Type.String()),
          platform: Type.Optional(Type.String()),
          mac_address: Type.Optional(Type.String()),
          has_primary_ip: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          cluster__n: Type.Optional(Type.String()),
          vcpus__n: Type.Optional(Type.String()),
          vcpus__lte: Type.Optional(Type.String()),
          vcpus__lt: Type.Optional(Type.String()),
          vcpus__gte: Type.Optional(Type.String()),
          vcpus__gt: Type.Optional(Type.String()),
          memory__n: Type.Optional(Type.String()),
          memory__lte: Type.Optional(Type.String()),
          memory__lt: Type.Optional(Type.String()),
          memory__gte: Type.Optional(Type.String()),
          memory__gt: Type.Optional(Type.String()),
          disk__n: Type.Optional(Type.String()),
          disk__lte: Type.Optional(Type.String()),
          disk__lt: Type.Optional(Type.String()),
          disk__gte: Type.Optional(Type.String()),
          disk__gt: Type.Optional(Type.String()),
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
          tenant_group_id__n: Type.Optional(Type.String()),
          tenant_group__n: Type.Optional(Type.String()),
          tenant_id__n: Type.Optional(Type.String()),
          tenant__n: Type.Optional(Type.String()),
          contact__n: Type.Optional(Type.String()),
          contact_role__n: Type.Optional(Type.String()),
          contact_group__n: Type.Optional(Type.String()),
          status__n: Type.Optional(Type.String()),
          cluster_group_id__n: Type.Optional(Type.String()),
          cluster_group__n: Type.Optional(Type.String()),
          cluster_type_id__n: Type.Optional(Type.String()),
          cluster_type__n: Type.Optional(Type.String()),
          cluster_id__n: Type.Optional(Type.String()),
          device_id__n: Type.Optional(Type.String()),
          device__n: Type.Optional(Type.String()),
          region_id__n: Type.Optional(Type.String()),
          region__n: Type.Optional(Type.String()),
          site_group_id__n: Type.Optional(Type.String()),
          site_group__n: Type.Optional(Type.String()),
          site_id__n: Type.Optional(Type.String()),
          site__n: Type.Optional(Type.String()),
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
          role_id__n: Type.Optional(Type.String()),
          role__n: Type.Optional(Type.String()),
          platform_id__n: Type.Optional(Type.String()),
          platform__n: Type.Optional(Type.String()),
          mac_address__n: Type.Optional(Type.String()),
          mac_address__ic: Type.Optional(Type.String()),
          mac_address__nic: Type.Optional(Type.String()),
          mac_address__iew: Type.Optional(Type.String()),
          mac_address__niew: Type.Optional(Type.String()),
          mac_address__isw: Type.Optional(Type.String()),
          mac_address__nisw: Type.Optional(Type.String()),
          mac_address__ie: Type.Optional(Type.String()),
          mac_address__nie: Type.Optional(Type.String()),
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
    '/virtualization/virtual-machines/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VirtualMachineWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', toStandardSchemaV1(WritableVirtualMachineWithConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualization/virtual-machines/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VirtualMachineWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', toStandardSchemaV1(WritableVirtualMachineWithConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/virtual-machines/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/virtualization/virtual-machines/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VirtualMachineWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
    }),
    validator('json', toStandardSchemaV1(WritableVirtualMachineWithConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualization/virtual-machines/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VirtualMachineWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    '/virtualization/virtual-machines/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VirtualMachineWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', toStandardSchemaV1(WritableVirtualMachineWithConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualization/virtual-machines/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_delete',
      responses: { '204': { description: '' } },
      tags: ['virtualization'],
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
    '/virtualization/virtual-machines/:id/',
    describeRoute({
      description: '',
      operationId: 'virtualization_virtual-machines_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VirtualMachineWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['virtualization'],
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
    validator('json', toStandardSchemaV1(WritableVirtualMachineWithConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
