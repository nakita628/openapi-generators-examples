import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CircuitSchema,
  CircuitTerminationSchema,
  CircuitTypeSchema,
  ProviderSchema,
  ProviderNetworkSchema,
  WritableCircuitSchema,
  WritableCircuitTerminationSchema,
  WritableProviderSchema,
  WritableProviderNetworkSchema,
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

export const circuitsHandler = new Hono()
  .get(
    '/circuits/circuit-terminations/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_list',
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
                    results: Type.Array(CircuitTerminationSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          term_side: Type.Optional(Type.String()),
          port_speed: Type.Optional(Type.String()),
          upstream_speed: Type.Optional(Type.String()),
          xconnect_id: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          cable_end: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          cabled: Type.Optional(Type.String()),
          occupied: Type.Optional(Type.String()),
          circuit_id: Type.Optional(Type.String()),
          site_id: Type.Optional(Type.String()),
          site: Type.Optional(Type.String()),
          provider_network_id: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          term_side__n: Type.Optional(Type.String()),
          port_speed__n: Type.Optional(Type.String()),
          port_speed__lte: Type.Optional(Type.String()),
          port_speed__lt: Type.Optional(Type.String()),
          port_speed__gte: Type.Optional(Type.String()),
          port_speed__gt: Type.Optional(Type.String()),
          upstream_speed__n: Type.Optional(Type.String()),
          upstream_speed__lte: Type.Optional(Type.String()),
          upstream_speed__lt: Type.Optional(Type.String()),
          upstream_speed__gte: Type.Optional(Type.String()),
          upstream_speed__gt: Type.Optional(Type.String()),
          xconnect_id__n: Type.Optional(Type.String()),
          xconnect_id__ic: Type.Optional(Type.String()),
          xconnect_id__nic: Type.Optional(Type.String()),
          xconnect_id__iew: Type.Optional(Type.String()),
          xconnect_id__niew: Type.Optional(Type.String()),
          xconnect_id__isw: Type.Optional(Type.String()),
          xconnect_id__nisw: Type.Optional(Type.String()),
          xconnect_id__ie: Type.Optional(Type.String()),
          xconnect_id__nie: Type.Optional(Type.String()),
          xconnect_id__empty: Type.Optional(Type.String()),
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
          cable_end__n: Type.Optional(Type.String()),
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
          circuit_id__n: Type.Optional(Type.String()),
          site_id__n: Type.Optional(Type.String()),
          site__n: Type.Optional(Type.String()),
          provider_network_id__n: Type.Optional(Type.String()),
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
    '/circuits/circuit-terminations/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CircuitTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', toStandardSchemaV1(WritableCircuitTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/circuits/circuit-terminations/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CircuitTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', toStandardSchemaV1(WritableCircuitTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/circuit-terminations/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/circuit-terminations/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CircuitTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', toStandardSchemaV1(WritableCircuitTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuit-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CircuitTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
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
    '/circuits/circuit-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CircuitTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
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
    validator('json', toStandardSchemaV1(WritableCircuitTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/circuit-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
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
    '/circuits/circuit-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CircuitTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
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
    validator('json', toStandardSchemaV1(WritableCircuitTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuit-terminations/:id/paths/',
    describeRoute({
      description: 'Return all CablePaths which traverse a given pass-through port.',
      operationId: 'circuits_circuit-terminations_paths',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CircuitTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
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
  .get(
    '/circuits/circuit-types/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_list',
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
                    results: Type.Array(CircuitTypeSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['circuits'],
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
    '/circuits/circuit-types/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CircuitTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', toStandardSchemaV1(CircuitTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/circuits/circuit-types/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CircuitTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', toStandardSchemaV1(CircuitTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/circuit-types/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/circuit-types/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CircuitTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', toStandardSchemaV1(CircuitTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuit-types/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CircuitTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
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
    '/circuits/circuit-types/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CircuitTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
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
    validator('json', toStandardSchemaV1(CircuitTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/circuit-types/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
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
    '/circuits/circuit-types/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CircuitTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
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
    validator('json', toStandardSchemaV1(CircuitTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuits/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_list',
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
                    results: Type.Array(CircuitSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          cid: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          install_date: Type.Optional(Type.String()),
          termination_date: Type.Optional(Type.String()),
          commit_rate: Type.Optional(Type.String()),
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
          provider_id: Type.Optional(Type.String()),
          provider: Type.Optional(Type.String()),
          provider_network_id: Type.Optional(Type.String()),
          type_id: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          region_id: Type.Optional(Type.String()),
          region: Type.Optional(Type.String()),
          site_group_id: Type.Optional(Type.String()),
          site_group: Type.Optional(Type.String()),
          site_id: Type.Optional(Type.String()),
          site: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          cid__n: Type.Optional(Type.String()),
          cid__ic: Type.Optional(Type.String()),
          cid__nic: Type.Optional(Type.String()),
          cid__iew: Type.Optional(Type.String()),
          cid__niew: Type.Optional(Type.String()),
          cid__isw: Type.Optional(Type.String()),
          cid__nisw: Type.Optional(Type.String()),
          cid__ie: Type.Optional(Type.String()),
          cid__nie: Type.Optional(Type.String()),
          cid__empty: Type.Optional(Type.String()),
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
          install_date__n: Type.Optional(Type.String()),
          install_date__lte: Type.Optional(Type.String()),
          install_date__lt: Type.Optional(Type.String()),
          install_date__gte: Type.Optional(Type.String()),
          install_date__gt: Type.Optional(Type.String()),
          termination_date__n: Type.Optional(Type.String()),
          termination_date__lte: Type.Optional(Type.String()),
          termination_date__lt: Type.Optional(Type.String()),
          termination_date__gte: Type.Optional(Type.String()),
          termination_date__gt: Type.Optional(Type.String()),
          commit_rate__n: Type.Optional(Type.String()),
          commit_rate__lte: Type.Optional(Type.String()),
          commit_rate__lt: Type.Optional(Type.String()),
          commit_rate__gte: Type.Optional(Type.String()),
          commit_rate__gt: Type.Optional(Type.String()),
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
          provider_id__n: Type.Optional(Type.String()),
          provider__n: Type.Optional(Type.String()),
          provider_network_id__n: Type.Optional(Type.String()),
          type_id__n: Type.Optional(Type.String()),
          type__n: Type.Optional(Type.String()),
          status__n: Type.Optional(Type.String()),
          region_id__n: Type.Optional(Type.String()),
          region__n: Type.Optional(Type.String()),
          site_group_id__n: Type.Optional(Type.String()),
          site_group__n: Type.Optional(Type.String()),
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
    '/circuits/circuits/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CircuitSchema)) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', toStandardSchemaV1(WritableCircuitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/circuits/circuits/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CircuitSchema)) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', toStandardSchemaV1(WritableCircuitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/circuits/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/circuits/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CircuitSchema)) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', toStandardSchemaV1(WritableCircuitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuits/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CircuitSchema)) } },
          description: '',
        },
      },
      tags: ['circuits'],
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
    '/circuits/circuits/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CircuitSchema)) } },
          description: '',
        },
      },
      tags: ['circuits'],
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
    validator('json', toStandardSchemaV1(WritableCircuitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/circuits/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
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
    '/circuits/circuits/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CircuitSchema)) } },
          description: '',
        },
      },
      tags: ['circuits'],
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
    validator('json', toStandardSchemaV1(WritableCircuitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/provider-networks/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_list',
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
                    results: Type.Array(ProviderNetworkSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          service_id: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          provider_id: Type.Optional(Type.String()),
          provider: Type.Optional(Type.String()),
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
          service_id__n: Type.Optional(Type.String()),
          service_id__ic: Type.Optional(Type.String()),
          service_id__nic: Type.Optional(Type.String()),
          service_id__iew: Type.Optional(Type.String()),
          service_id__niew: Type.Optional(Type.String()),
          service_id__isw: Type.Optional(Type.String()),
          service_id__nisw: Type.Optional(Type.String()),
          service_id__ie: Type.Optional(Type.String()),
          service_id__nie: Type.Optional(Type.String()),
          service_id__empty: Type.Optional(Type.String()),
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
          provider_id__n: Type.Optional(Type.String()),
          provider__n: Type.Optional(Type.String()),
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
    '/circuits/provider-networks/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProviderNetworkSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', toStandardSchemaV1(WritableProviderNetworkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/circuits/provider-networks/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProviderNetworkSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', toStandardSchemaV1(WritableProviderNetworkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/provider-networks/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/provider-networks/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProviderNetworkSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', toStandardSchemaV1(WritableProviderNetworkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/provider-networks/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProviderNetworkSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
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
    '/circuits/provider-networks/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProviderNetworkSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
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
    validator('json', toStandardSchemaV1(WritableProviderNetworkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/provider-networks/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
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
    '/circuits/provider-networks/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProviderNetworkSchema)) },
          },
          description: '',
        },
      },
      tags: ['circuits'],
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
    validator('json', toStandardSchemaV1(WritableProviderNetworkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/providers/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_list',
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
                    results: Type.Array(ProviderSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
          account: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          contact: Type.Optional(Type.String()),
          contact_role: Type.Optional(Type.String()),
          contact_group: Type.Optional(Type.String()),
          region_id: Type.Optional(Type.String()),
          region: Type.Optional(Type.String()),
          site_group_id: Type.Optional(Type.String()),
          site_group: Type.Optional(Type.String()),
          site_id: Type.Optional(Type.String()),
          site: Type.Optional(Type.String()),
          asn_id: Type.Optional(Type.String()),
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
          account__n: Type.Optional(Type.String()),
          account__ic: Type.Optional(Type.String()),
          account__nic: Type.Optional(Type.String()),
          account__iew: Type.Optional(Type.String()),
          account__niew: Type.Optional(Type.String()),
          account__isw: Type.Optional(Type.String()),
          account__nisw: Type.Optional(Type.String()),
          account__ie: Type.Optional(Type.String()),
          account__nie: Type.Optional(Type.String()),
          account__empty: Type.Optional(Type.String()),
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
          region_id__n: Type.Optional(Type.String()),
          region__n: Type.Optional(Type.String()),
          site_group_id__n: Type.Optional(Type.String()),
          site_group__n: Type.Optional(Type.String()),
          site_id__n: Type.Optional(Type.String()),
          site__n: Type.Optional(Type.String()),
          asn_id__n: Type.Optional(Type.String()),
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
    '/circuits/providers/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProviderSchema)) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', toStandardSchemaV1(WritableProviderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/circuits/providers/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProviderSchema)) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', toStandardSchemaV1(WritableProviderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/providers/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/providers/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProviderSchema)) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', toStandardSchemaV1(WritableProviderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/providers/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProviderSchema)) } },
          description: '',
        },
      },
      tags: ['circuits'],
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
    '/circuits/providers/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProviderSchema)) } },
          description: '',
        },
      },
      tags: ['circuits'],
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
    validator('json', toStandardSchemaV1(WritableProviderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/providers/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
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
    '/circuits/providers/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProviderSchema)) } },
          description: '',
        },
      },
      tags: ['circuits'],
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
    validator('json', toStandardSchemaV1(WritableProviderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
