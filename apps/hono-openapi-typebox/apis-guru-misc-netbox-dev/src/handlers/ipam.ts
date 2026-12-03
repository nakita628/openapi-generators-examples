import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ASNSchema,
  AggregateSchema,
  AvailableIPSchema,
  AvailablePrefixSchema,
  AvailableVLANSchema,
  FHRPGroupSchema,
  FHRPGroupAssignmentSchema,
  IPAddressSchema,
  IPRangeSchema,
  L2VPNSchema,
  L2VPNTerminationSchema,
  PrefixSchema,
  PrefixLengthSchema,
  RIRSchema,
  RoleSchema,
  RouteTargetSchema,
  ServiceSchema,
  ServiceTemplateSchema,
  VLANSchema,
  VLANGroupSchema,
  VRFSchema,
  WritableASNSchema,
  WritableAggregateSchema,
  WritableAvailableIPSchema,
  WritableCreateAvailableVLANSchema,
  WritableFHRPGroupAssignmentSchema,
  WritableIPAddressSchema,
  WritableIPRangeSchema,
  WritableL2VPNSchema,
  WritableL2VPNTerminationSchema,
  WritablePrefixSchema,
  WritableRouteTargetSchema,
  WritableServiceSchema,
  WritableServiceTemplateSchema,
  WritableVLANSchema,
  WritableVRFSchema,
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

export const ipamHandler = new Hono()
  .get(
    '/ipam/aggregates/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_list',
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
                    results: Type.Array(AggregateSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          date_added: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          tenant_group_id: Type.Optional(Type.String()),
          tenant_group: Type.Optional(Type.String()),
          tenant_id: Type.Optional(Type.String()),
          tenant: Type.Optional(Type.String()),
          family: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          prefix: Type.Optional(Type.String()),
          rir_id: Type.Optional(Type.String()),
          rir: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          date_added__n: Type.Optional(Type.String()),
          date_added__lte: Type.Optional(Type.String()),
          date_added__lt: Type.Optional(Type.String()),
          date_added__gte: Type.Optional(Type.String()),
          date_added__gt: Type.Optional(Type.String()),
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
          tenant_group_id__n: Type.Optional(Type.String()),
          tenant_group__n: Type.Optional(Type.String()),
          tenant_id__n: Type.Optional(Type.String()),
          tenant__n: Type.Optional(Type.String()),
          rir_id__n: Type.Optional(Type.String()),
          rir__n: Type.Optional(Type.String()),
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
    '/ipam/aggregates/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AggregateSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableAggregateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/aggregates/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AggregateSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableAggregateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/aggregates/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/aggregates/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AggregateSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableAggregateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/aggregates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AggregateSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/aggregates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AggregateSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableAggregateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/aggregates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/aggregates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AggregateSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableAggregateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/asns/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_list',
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
                    results: Type.Array(ASNSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          asn: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          tenant_group_id: Type.Optional(Type.String()),
          tenant_group: Type.Optional(Type.String()),
          tenant_id: Type.Optional(Type.String()),
          tenant: Type.Optional(Type.String()),
          rir_id: Type.Optional(Type.String()),
          rir: Type.Optional(Type.String()),
          site_id: Type.Optional(Type.String()),
          site: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          asn__n: Type.Optional(Type.String()),
          asn__lte: Type.Optional(Type.String()),
          asn__lt: Type.Optional(Type.String()),
          asn__gte: Type.Optional(Type.String()),
          asn__gt: Type.Optional(Type.String()),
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
          tenant_group_id__n: Type.Optional(Type.String()),
          tenant_group__n: Type.Optional(Type.String()),
          tenant_id__n: Type.Optional(Type.String()),
          tenant__n: Type.Optional(Type.String()),
          rir_id__n: Type.Optional(Type.String()),
          rir__n: Type.Optional(Type.String()),
          site_id__n: Type.Optional(Type.String()),
          site__n: Type.Optional(Type.String()),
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
    '/ipam/asns/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ASNSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableASNSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/asns/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ASNSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableASNSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/asns/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/asns/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ASNSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableASNSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/asns/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ASNSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/asns/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ASNSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableASNSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/asns/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/asns/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_asns_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ASNSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableASNSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/fhrp-group-assignments/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_list',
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
                    results: Type.Array(FHRPGroupAssignmentSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          group_id: Type.Optional(Type.String()),
          interface_type: Type.Optional(Type.String()),
          interface_id: Type.Optional(Type.String()),
          priority: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          device: Type.Optional(Type.String()),
          device_id: Type.Optional(Type.String()),
          virtual_machine: Type.Optional(Type.String()),
          virtual_machine_id: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          group_id__n: Type.Optional(Type.String()),
          interface_type__n: Type.Optional(Type.String()),
          interface_id__n: Type.Optional(Type.String()),
          interface_id__lte: Type.Optional(Type.String()),
          interface_id__lt: Type.Optional(Type.String()),
          interface_id__gte: Type.Optional(Type.String()),
          interface_id__gt: Type.Optional(Type.String()),
          priority__n: Type.Optional(Type.String()),
          priority__lte: Type.Optional(Type.String()),
          priority__lt: Type.Optional(Type.String()),
          priority__gte: Type.Optional(Type.String()),
          priority__gt: Type.Optional(Type.String()),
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
    '/ipam/fhrp-group-assignments/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FHRPGroupAssignmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableFHRPGroupAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/fhrp-group-assignments/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FHRPGroupAssignmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableFHRPGroupAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/fhrp-group-assignments/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/fhrp-group-assignments/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FHRPGroupAssignmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableFHRPGroupAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/fhrp-group-assignments/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FHRPGroupAssignmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/fhrp-group-assignments/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FHRPGroupAssignmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableFHRPGroupAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/fhrp-group-assignments/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/fhrp-group-assignments/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-group-assignments_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FHRPGroupAssignmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableFHRPGroupAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/fhrp-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_list',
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
                    results: Type.Array(FHRPGroupSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          group_id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          auth_key: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          protocol: Type.Optional(Type.String()),
          auth_type: Type.Optional(Type.String()),
          related_ip: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          group_id__n: Type.Optional(Type.String()),
          group_id__lte: Type.Optional(Type.String()),
          group_id__lt: Type.Optional(Type.String()),
          group_id__gte: Type.Optional(Type.String()),
          group_id__gt: Type.Optional(Type.String()),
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
          auth_key__n: Type.Optional(Type.String()),
          auth_key__ic: Type.Optional(Type.String()),
          auth_key__nic: Type.Optional(Type.String()),
          auth_key__iew: Type.Optional(Type.String()),
          auth_key__niew: Type.Optional(Type.String()),
          auth_key__isw: Type.Optional(Type.String()),
          auth_key__nisw: Type.Optional(Type.String()),
          auth_key__ie: Type.Optional(Type.String()),
          auth_key__nie: Type.Optional(Type.String()),
          auth_key__empty: Type.Optional(Type.String()),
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
          protocol__n: Type.Optional(Type.String()),
          auth_type__n: Type.Optional(Type.String()),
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
    '/ipam/fhrp-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FHRPGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(FHRPGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/fhrp-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FHRPGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(FHRPGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/fhrp-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/fhrp-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FHRPGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(FHRPGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/fhrp-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FHRPGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/fhrp-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FHRPGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(FHRPGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/fhrp-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/fhrp-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_fhrp-groups_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FHRPGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(FHRPGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/ip-addresses/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_list',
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
                    results: Type.Array(IPAddressSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          dns_name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          tenant_group_id: Type.Optional(Type.String()),
          tenant_group: Type.Optional(Type.String()),
          tenant_id: Type.Optional(Type.String()),
          tenant: Type.Optional(Type.String()),
          family: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          parent: Type.Optional(Type.String()),
          address: Type.Optional(Type.String()),
          mask_length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vrf_id: Type.Optional(Type.String()),
          vrf: Type.Optional(Type.String()),
          present_in_vrf_id: Type.Optional(Type.String()),
          present_in_vrf: Type.Optional(Type.String()),
          device: Type.Optional(Type.String()),
          device_id: Type.Optional(Type.String()),
          virtual_machine: Type.Optional(Type.String()),
          virtual_machine_id: Type.Optional(Type.String()),
          interface: Type.Optional(Type.String()),
          interface_id: Type.Optional(Type.String()),
          vminterface: Type.Optional(Type.String()),
          vminterface_id: Type.Optional(Type.String()),
          fhrpgroup_id: Type.Optional(Type.String()),
          assigned_to_interface: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          role: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          dns_name__n: Type.Optional(Type.String()),
          dns_name__ic: Type.Optional(Type.String()),
          dns_name__nic: Type.Optional(Type.String()),
          dns_name__iew: Type.Optional(Type.String()),
          dns_name__niew: Type.Optional(Type.String()),
          dns_name__isw: Type.Optional(Type.String()),
          dns_name__nisw: Type.Optional(Type.String()),
          dns_name__ie: Type.Optional(Type.String()),
          dns_name__nie: Type.Optional(Type.String()),
          dns_name__empty: Type.Optional(Type.String()),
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
          tenant_group_id__n: Type.Optional(Type.String()),
          tenant_group__n: Type.Optional(Type.String()),
          tenant_id__n: Type.Optional(Type.String()),
          tenant__n: Type.Optional(Type.String()),
          vrf_id__n: Type.Optional(Type.String()),
          vrf__n: Type.Optional(Type.String()),
          interface__n: Type.Optional(Type.String()),
          interface_id__n: Type.Optional(Type.String()),
          vminterface__n: Type.Optional(Type.String()),
          vminterface_id__n: Type.Optional(Type.String()),
          fhrpgroup_id__n: Type.Optional(Type.String()),
          status__n: Type.Optional(Type.String()),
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
    '/ipam/ip-addresses/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IPAddressSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableIPAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/ip-addresses/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IPAddressSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableIPAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/ip-addresses/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/ip-addresses/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IPAddressSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableIPAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/ip-addresses/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IPAddressSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/ip-addresses/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IPAddressSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableIPAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/ip-addresses/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/ip-addresses/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IPAddressSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableIPAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/ip-ranges/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_list',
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
                    results: Type.Array(IPRangeSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          tenant_group_id: Type.Optional(Type.String()),
          tenant_group: Type.Optional(Type.String()),
          tenant_id: Type.Optional(Type.String()),
          tenant: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          family: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start_address: Type.Optional(Type.String()),
          end_address: Type.Optional(Type.String()),
          contains: Type.Optional(Type.String()),
          vrf_id: Type.Optional(Type.String()),
          vrf: Type.Optional(Type.String()),
          role_id: Type.Optional(Type.String()),
          role: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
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
          tenant_group_id__n: Type.Optional(Type.String()),
          tenant_group__n: Type.Optional(Type.String()),
          tenant_id__n: Type.Optional(Type.String()),
          tenant__n: Type.Optional(Type.String()),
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
          vrf_id__n: Type.Optional(Type.String()),
          vrf__n: Type.Optional(Type.String()),
          role_id__n: Type.Optional(Type.String()),
          role__n: Type.Optional(Type.String()),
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
    '/ipam/ip-ranges/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IPRangeSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableIPRangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/ip-ranges/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IPRangeSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableIPRangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/ip-ranges/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/ip-ranges/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IPRangeSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableIPRangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/ip-ranges/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IPRangeSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/ip-ranges/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IPRangeSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableIPRangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/ip-ranges/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/ip-ranges/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IPRangeSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableIPRangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/ip-ranges/:id/available-ips/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_available-ips_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AvailableIPSchema))),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
  .post(
    '/ipam/ip-ranges/:id/available-ips/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-ranges_available-ips_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(IPAddressSchema))),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableAvailableIPSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/l2vpn-terminations/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_list',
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
                    results: Type.Array(L2VPNTerminationSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          assigned_object_type_id: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          l2vpn_id: Type.Optional(Type.String()),
          l2vpn: Type.Optional(Type.String()),
          region: Type.Optional(Type.String()),
          region_id: Type.Optional(Type.String()),
          site: Type.Optional(Type.String()),
          site_id: Type.Optional(Type.String()),
          device: Type.Optional(Type.String()),
          device_id: Type.Optional(Type.String()),
          virtual_machine: Type.Optional(Type.String()),
          virtual_machine_id: Type.Optional(Type.String()),
          interface: Type.Optional(Type.String()),
          interface_id: Type.Optional(Type.String()),
          vminterface: Type.Optional(Type.String()),
          vminterface_id: Type.Optional(Type.String()),
          vlan: Type.Optional(Type.String()),
          vlan_vid: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vlan_id: Type.Optional(Type.String()),
          assigned_object_type: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          assigned_object_type_id__n: Type.Optional(Type.String()),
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
          l2vpn_id__n: Type.Optional(Type.String()),
          l2vpn__n: Type.Optional(Type.String()),
          device__n: Type.Optional(Type.String()),
          device_id__n: Type.Optional(Type.String()),
          virtual_machine__n: Type.Optional(Type.String()),
          virtual_machine_id__n: Type.Optional(Type.String()),
          interface__n: Type.Optional(Type.String()),
          interface_id__n: Type.Optional(Type.String()),
          vminterface__n: Type.Optional(Type.String()),
          vminterface_id__n: Type.Optional(Type.String()),
          vlan__n: Type.Optional(Type.String()),
          vlan_vid__n: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vlan_vid__lte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vlan_vid__lt: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vlan_vid__gte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vlan_vid__gt: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vlan_id__n: Type.Optional(Type.String()),
          assigned_object_type__n: Type.Optional(Type.String()),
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
    '/ipam/l2vpn-terminations/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(L2VPNTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableL2VPNTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/l2vpn-terminations/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(L2VPNTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableL2VPNTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/l2vpn-terminations/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/l2vpn-terminations/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(L2VPNTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableL2VPNTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/l2vpn-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(L2VPNTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/l2vpn-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(L2VPNTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableL2VPNTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/l2vpn-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/l2vpn-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpn-terminations_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(L2VPNTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableL2VPNTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/l2vpns/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_list',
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
                    results: Type.Array(L2VPNSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          identifier: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          tenant_group_id: Type.Optional(Type.String()),
          tenant_group: Type.Optional(Type.String()),
          tenant_id: Type.Optional(Type.String()),
          tenant: Type.Optional(Type.String()),
          import_target_id: Type.Optional(Type.String()),
          import_target: Type.Optional(Type.String()),
          export_target_id: Type.Optional(Type.String()),
          export_target: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          identifier__n: Type.Optional(Type.String()),
          identifier__lte: Type.Optional(Type.String()),
          identifier__lt: Type.Optional(Type.String()),
          identifier__gte: Type.Optional(Type.String()),
          identifier__gt: Type.Optional(Type.String()),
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
          type__n: Type.Optional(Type.String()),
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
          tenant_group_id__n: Type.Optional(Type.String()),
          tenant_group__n: Type.Optional(Type.String()),
          tenant_id__n: Type.Optional(Type.String()),
          tenant__n: Type.Optional(Type.String()),
          import_target_id__n: Type.Optional(Type.String()),
          import_target__n: Type.Optional(Type.String()),
          export_target_id__n: Type.Optional(Type.String()),
          export_target__n: Type.Optional(Type.String()),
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
    '/ipam/l2vpns/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(L2VPNSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableL2VPNSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/l2vpns/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(L2VPNSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableL2VPNSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/l2vpns/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/l2vpns/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(L2VPNSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableL2VPNSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/l2vpns/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(L2VPNSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/l2vpns/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(L2VPNSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableL2VPNSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/l2vpns/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/l2vpns/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_l2vpns_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(L2VPNSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableL2VPNSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/prefixes/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_list',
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
                    results: Type.Array(PrefixSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          is_pool: Type.Optional(Type.String()),
          mark_utilized: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          tenant_group_id: Type.Optional(Type.String()),
          tenant_group: Type.Optional(Type.String()),
          tenant_id: Type.Optional(Type.String()),
          tenant: Type.Optional(Type.String()),
          family: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          prefix: Type.Optional(Type.String()),
          within: Type.Optional(Type.String()),
          within_include: Type.Optional(Type.String()),
          contains: Type.Optional(Type.String()),
          depth: Type.Optional(Type.String()),
          children: Type.Optional(Type.String()),
          mask_length: Type.Optional(Type.String()),
          mask_length__gte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          mask_length__lte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vrf_id: Type.Optional(Type.String()),
          vrf: Type.Optional(Type.String()),
          present_in_vrf_id: Type.Optional(Type.String()),
          present_in_vrf: Type.Optional(Type.String()),
          region_id: Type.Optional(Type.String()),
          region: Type.Optional(Type.String()),
          site_group_id: Type.Optional(Type.String()),
          site_group: Type.Optional(Type.String()),
          site_id: Type.Optional(Type.String()),
          site: Type.Optional(Type.String()),
          vlan_id: Type.Optional(Type.String()),
          vlan_vid: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          role_id: Type.Optional(Type.String()),
          role: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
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
          tenant_group_id__n: Type.Optional(Type.String()),
          tenant_group__n: Type.Optional(Type.String()),
          tenant_id__n: Type.Optional(Type.String()),
          tenant__n: Type.Optional(Type.String()),
          depth__n: Type.Optional(Type.String()),
          depth__lte: Type.Optional(Type.String()),
          depth__lt: Type.Optional(Type.String()),
          depth__gte: Type.Optional(Type.String()),
          depth__gt: Type.Optional(Type.String()),
          children__n: Type.Optional(Type.String()),
          children__lte: Type.Optional(Type.String()),
          children__lt: Type.Optional(Type.String()),
          children__gte: Type.Optional(Type.String()),
          children__gt: Type.Optional(Type.String()),
          vrf_id__n: Type.Optional(Type.String()),
          vrf__n: Type.Optional(Type.String()),
          region_id__n: Type.Optional(Type.String()),
          region__n: Type.Optional(Type.String()),
          site_group_id__n: Type.Optional(Type.String()),
          site_group__n: Type.Optional(Type.String()),
          site_id__n: Type.Optional(Type.String()),
          site__n: Type.Optional(Type.String()),
          vlan_id__n: Type.Optional(Type.String()),
          vlan_vid__n: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vlan_vid__lte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vlan_vid__lt: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vlan_vid__gte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vlan_vid__gt: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          role_id__n: Type.Optional(Type.String()),
          role__n: Type.Optional(Type.String()),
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
    '/ipam/prefixes/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PrefixSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritablePrefixSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/prefixes/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PrefixSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritablePrefixSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/prefixes/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/prefixes/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PrefixSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritablePrefixSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/prefixes/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PrefixSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/prefixes/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PrefixSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritablePrefixSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/prefixes/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/prefixes/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PrefixSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritablePrefixSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/prefixes/:id/available-ips/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_available-ips_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AvailableIPSchema))),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
  .post(
    '/ipam/prefixes/:id/available-ips/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_available-ips_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(IPAddressSchema))),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableAvailableIPSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/prefixes/:id/available-prefixes/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_available-prefixes_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AvailablePrefixSchema))),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
  .post(
    '/ipam/prefixes/:id/available-prefixes/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_available-prefixes_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PrefixSchema))) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(PrefixLengthSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/rirs/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_list',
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
                    results: Type.Array(RIRSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
          is_private: Type.Optional(Type.String()),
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
    '/ipam/rirs/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RIRSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(RIRSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/rirs/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RIRSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(RIRSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/rirs/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/rirs/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RIRSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(RIRSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/rirs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RIRSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/rirs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RIRSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(RIRSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/rirs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/rirs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RIRSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(RIRSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/roles/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_list',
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
                    results: Type.Array(RoleSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/roles/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RoleSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(RoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/roles/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RoleSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(RoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/roles/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/roles/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RoleSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(RoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/roles/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RoleSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/roles/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RoleSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(RoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/roles/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/roles/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RoleSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(RoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/route-targets/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_list',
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
                    results: Type.Array(RouteTargetSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          tenant_group_id: Type.Optional(Type.String()),
          tenant_group: Type.Optional(Type.String()),
          tenant_id: Type.Optional(Type.String()),
          tenant: Type.Optional(Type.String()),
          importing_vrf_id: Type.Optional(Type.String()),
          importing_vrf: Type.Optional(Type.String()),
          exporting_vrf_id: Type.Optional(Type.String()),
          exporting_vrf: Type.Optional(Type.String()),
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
          tenant_group_id__n: Type.Optional(Type.String()),
          tenant_group__n: Type.Optional(Type.String()),
          tenant_id__n: Type.Optional(Type.String()),
          tenant__n: Type.Optional(Type.String()),
          importing_vrf_id__n: Type.Optional(Type.String()),
          importing_vrf__n: Type.Optional(Type.String()),
          exporting_vrf_id__n: Type.Optional(Type.String()),
          exporting_vrf__n: Type.Optional(Type.String()),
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
    '/ipam/route-targets/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RouteTargetSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableRouteTargetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/route-targets/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RouteTargetSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableRouteTargetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/route-targets/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/route-targets/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RouteTargetSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableRouteTargetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/route-targets/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RouteTargetSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/route-targets/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RouteTargetSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableRouteTargetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/route-targets/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/route-targets/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_route-targets_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RouteTargetSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableRouteTargetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/service-templates/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_list',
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
                    results: Type.Array(ServiceTemplateSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          protocol: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          port: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
          protocol__n: Type.Optional(Type.String()),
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
    '/ipam/service-templates/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableServiceTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/service-templates/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableServiceTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/service-templates/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/service-templates/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableServiceTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/service-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/service-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableServiceTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/service-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/service-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_service-templates_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableServiceTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/services/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_list',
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
                    results: Type.Array(ServiceSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          protocol: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          device_id: Type.Optional(Type.String()),
          device: Type.Optional(Type.String()),
          virtual_machine_id: Type.Optional(Type.String()),
          virtual_machine: Type.Optional(Type.String()),
          ipaddress_id: Type.Optional(Type.String()),
          ipaddress: Type.Optional(Type.String()),
          port: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
          protocol__n: Type.Optional(Type.String()),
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
          device_id__n: Type.Optional(Type.String()),
          device__n: Type.Optional(Type.String()),
          virtual_machine_id__n: Type.Optional(Type.String()),
          virtual_machine__n: Type.Optional(Type.String()),
          ipaddress_id__n: Type.Optional(Type.String()),
          ipaddress__n: Type.Optional(Type.String()),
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
    '/ipam/services/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServiceSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableServiceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/services/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServiceSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableServiceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/services/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/services/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServiceSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableServiceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/services/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServiceSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/services/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServiceSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableServiceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/services/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/services/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServiceSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableServiceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlan-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_list',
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
                    results: Type.Array(VLANGroupSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
          min_vid: Type.Optional(Type.String()),
          max_vid: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          scope_id: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          scope_type: Type.Optional(Type.String()),
          region: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sitegroup: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          site: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          location: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          rack: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          clustergroup: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cluster: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
          min_vid__n: Type.Optional(Type.String()),
          min_vid__lte: Type.Optional(Type.String()),
          min_vid__lt: Type.Optional(Type.String()),
          min_vid__gte: Type.Optional(Type.String()),
          min_vid__gt: Type.Optional(Type.String()),
          max_vid__n: Type.Optional(Type.String()),
          max_vid__lte: Type.Optional(Type.String()),
          max_vid__lt: Type.Optional(Type.String()),
          max_vid__gte: Type.Optional(Type.String()),
          max_vid__gt: Type.Optional(Type.String()),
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
          scope_id__n: Type.Optional(Type.String()),
          scope_id__lte: Type.Optional(Type.String()),
          scope_id__lt: Type.Optional(Type.String()),
          scope_id__gte: Type.Optional(Type.String()),
          scope_id__gt: Type.Optional(Type.String()),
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
          scope_type__n: Type.Optional(Type.String()),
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
    '/ipam/vlan-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VLANGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(VLANGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/vlan-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VLANGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(VLANGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vlan-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/vlan-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VLANGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(VLANGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlan-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VLANGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/vlan-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VLANGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(VLANGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vlan-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/vlan-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VLANGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(VLANGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlan-groups/:id/available-vlans/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_available-vlans_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AvailableVLANSchema))),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
  .post(
    '/ipam/vlan-groups/:id/available-vlans/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_available-vlans_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(VLANSchema))) },
          },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableCreateAvailableVLANSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlans/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_list',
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
                    results: Type.Array(VLANSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          vid: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          tenant_group_id: Type.Optional(Type.String()),
          tenant_group: Type.Optional(Type.String()),
          tenant_id: Type.Optional(Type.String()),
          tenant: Type.Optional(Type.String()),
          region_id: Type.Optional(Type.String()),
          region: Type.Optional(Type.String()),
          site_group_id: Type.Optional(Type.String()),
          site_group: Type.Optional(Type.String()),
          site_id: Type.Optional(Type.String()),
          site: Type.Optional(Type.String()),
          group_id: Type.Optional(Type.String()),
          group: Type.Optional(Type.String()),
          role_id: Type.Optional(Type.String()),
          role: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          available_on_device: Type.Optional(Type.String()),
          available_on_virtualmachine: Type.Optional(Type.String()),
          l2vpn_id: Type.Optional(Type.String()),
          l2vpn: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          vid__n: Type.Optional(Type.String()),
          vid__lte: Type.Optional(Type.String()),
          vid__lt: Type.Optional(Type.String()),
          vid__gte: Type.Optional(Type.String()),
          vid__gt: Type.Optional(Type.String()),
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
          tenant_group_id__n: Type.Optional(Type.String()),
          tenant_group__n: Type.Optional(Type.String()),
          tenant_id__n: Type.Optional(Type.String()),
          tenant__n: Type.Optional(Type.String()),
          region_id__n: Type.Optional(Type.String()),
          region__n: Type.Optional(Type.String()),
          site_group_id__n: Type.Optional(Type.String()),
          site_group__n: Type.Optional(Type.String()),
          site_id__n: Type.Optional(Type.String()),
          site__n: Type.Optional(Type.String()),
          group_id__n: Type.Optional(Type.String()),
          group__n: Type.Optional(Type.String()),
          role_id__n: Type.Optional(Type.String()),
          role__n: Type.Optional(Type.String()),
          status__n: Type.Optional(Type.String()),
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
    '/ipam/vlans/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VLANSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableVLANSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/vlans/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VLANSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableVLANSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vlans/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/vlans/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VLANSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableVLANSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlans/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VLANSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/vlans/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VLANSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableVLANSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vlans/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/vlans/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VLANSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableVLANSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vrfs/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_list',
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
                    results: Type.Array(VRFSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          rd: Type.Optional(Type.String()),
          enforce_unique: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          tenant_group_id: Type.Optional(Type.String()),
          tenant_group: Type.Optional(Type.String()),
          tenant_id: Type.Optional(Type.String()),
          tenant: Type.Optional(Type.String()),
          import_target_id: Type.Optional(Type.String()),
          import_target: Type.Optional(Type.String()),
          export_target_id: Type.Optional(Type.String()),
          export_target: Type.Optional(Type.String()),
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
          rd__n: Type.Optional(Type.String()),
          rd__ic: Type.Optional(Type.String()),
          rd__nic: Type.Optional(Type.String()),
          rd__iew: Type.Optional(Type.String()),
          rd__niew: Type.Optional(Type.String()),
          rd__isw: Type.Optional(Type.String()),
          rd__nisw: Type.Optional(Type.String()),
          rd__ie: Type.Optional(Type.String()),
          rd__nie: Type.Optional(Type.String()),
          rd__empty: Type.Optional(Type.String()),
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
          tenant_group_id__n: Type.Optional(Type.String()),
          tenant_group__n: Type.Optional(Type.String()),
          tenant_id__n: Type.Optional(Type.String()),
          tenant__n: Type.Optional(Type.String()),
          import_target_id__n: Type.Optional(Type.String()),
          import_target__n: Type.Optional(Type.String()),
          export_target_id__n: Type.Optional(Type.String()),
          export_target__n: Type.Optional(Type.String()),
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
    '/ipam/vrfs/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VRFSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableVRFSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/vrfs/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VRFSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableVRFSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vrfs/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ipam/vrfs/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VRFSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', toStandardSchemaV1(WritableVRFSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vrfs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VRFSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/vrfs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VRFSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableVRFSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vrfs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/vrfs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VRFSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', toStandardSchemaV1(WritableVRFSchema)),
    (c) => { throw new Error('Not implemented') },
  )
