import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiErrorSchema,
  BaseFirewallRuleSchema,
  BaseIPSetSchema,
  BaseL2NetworkSchema,
  BaseNSXManagerSchema,
  BaseSecurityGroupSchema,
  BaseServiceSchema,
  BaseServiceGroupSchema,
  BaseVirtualMachineSchema,
  BaseVnicSchema,
  ClusterSchema,
  DatastoreSchema,
  DistributedVirtualPortgroupSchema,
  DistributedVirtualSwitchSchema,
  EntityNameSchema,
  FlowSchema,
  FolderSchema,
  HostSchema,
  NamesRequestSchema,
  NamesResponseSchema,
  PagedListResponseWithTimeSchema,
  ProblemEventSchema,
  SecurityTagSchema,
  VCDatacenterSchema,
  VCenterManagerSchema,
  VmknicSchema,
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

export const entitiesHandler = new Hono()
  .get(
    '/entities/clusters',
    describeRoute({
      description: 'List clusters',
      operationId: 'listClusters',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: null } } },
            end_time: { examples: { response: { value: 1509337200 } } },
            results: {
              examples: {
                response: {
                  value: [
                    { entity_id: '18230:66:1293137396', entity_type: 'Cluster', time: 1509282803 },
                    { entity_id: '18230:66:670818039', entity_type: 'Cluster', time: 1509284911 },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509337200 } } },
            total_count: { examples: { response: { value: 4 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List clusters',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/clusters/:id',
    describeRoute({
      description: 'Show cluster details',
      operationId: 'getCluster',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClusterSchema)) },
            entity_id: { examples: { response: { value: '18230:66:1293137396' } } },
            entity_type: { examples: { response: { value: 'Cluster' } } },
            name: { examples: { response: { value: 'Cluster1' } } },
            nsx_manager: { examples: { response: { value: null } } },
            num_cpu_cores: { examples: { response: { value: 34 } } },
            num_datastores: { examples: { response: { value: 3 } } },
            num_hosts: { examples: { response: { value: 3 } } },
            total_cpus: { examples: { response: { value: 88400 } } },
            total_memory: { examples: { response: { value: 68717867008 } } },
            vcenter_manager: {
              examples: {
                response: {
                  value: { entity_id: '18230:8:2048038620', entity_type: 'VCenterManager' },
                },
              },
            },
            vendor_id: { examples: { response: { value: 'domain-c7' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show cluster details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/datastores',
    describeRoute({
      description: 'List datastores',
      operationId: 'listDatastores',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: null } } },
            end_time: { examples: { response: { value: 1509337523 } } },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      entity_id: '18230:80:1756900216',
                      entity_type: 'Datastore',
                      time: 1509282874,
                    },
                    { entity_id: '18230:80:682061552', entity_type: 'Datastore', time: 1509282819 },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509337523 } } },
            total_count: { examples: { response: { value: 6 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List datastores',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/datastores/:id',
    describeRoute({
      description: 'Show datastore details',
      operationId: 'getDatastore',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DatastoreSchema)) },
            entity_id: { examples: { response: { value: '18230:80:1756898449' } } },
            entity_type: { examples: { response: { value: 'Datastore' } } },
            name: { examples: { response: { value: 'datastore1 (2)' } } },
            vcenter_manager: {
              examples: {
                response: {
                  value: { entity_id: '18230:8:824494514', entity_type: 'VCenterManager' },
                },
              },
            },
            vendor_id: { examples: { response: { value: 'datastore-33' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show datastore details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/distributed-virtual-portgroups',
    describeRoute({
      description: 'List distributed virtual portgroups',
      operationId: 'listDistributedVirtualPortgroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: 'MTA=' } } },
            end_time: { examples: { response: { value: 1509345514 } } },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      entity_id: '18230:3:187309184',
                      entity_type: 'DistributedVirtualPortgroup',
                      time: 1509282847,
                    },
                    {
                      entity_id: '18230:3:1603334983',
                      entity_type: 'DistributedVirtualPortgroup',
                      time: 1509282885,
                    },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509345514 } } },
            total_count: { examples: { response: { value: 46 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List distributed virtual portgroups',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/distributed-virtual-portgroups/:id',
    describeRoute({
      description: 'Show distributed virtual portgroup details',
      operationId: 'getDistributedVirtualPortgroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DistributedVirtualPortgroupSchema)),
            },
            distributed_virtual_switch: {
              examples: {
                response: {
                  value: {
                    entity_id: '18230:2:368016825',
                    entity_type: 'DistributedVirtualSwitch',
                  },
                },
              },
            },
            entity_id: { examples: { response: { value: '18230:3:187309184' } } },
            entity_type: { examples: { response: { value: 'DistributedVirtualPortgroup' } } },
            name: {
              examples: {
                response: { value: 'vxw-dvs-15-virtualwire-18-sid-5017-swargate end vm vxlan' },
              },
            },
            vcenter_manager: {
              examples: {
                response: {
                  value: { entity_id: '18230:8:2048038620', entity_type: 'VCenterManager' },
                },
              },
            },
            vendor_id: { examples: { response: { value: 'dvportgroup-92' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show distributed virtual portgroup details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/distributed-virtual-switches',
    describeRoute({
      description: 'List distributed virtual switches',
      operationId: 'listDistributedVirtualSwitches',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: null } } },
            end_time: { examples: { response: { value: 1509345426 } } },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      entity_id: '18230:2:161257049',
                      entity_type: 'DistributedVirtualSwitch',
                      time: 1509282885,
                    },
                    {
                      entity_id: '18230:2:368016825',
                      entity_type: 'DistributedVirtualSwitch',
                      time: 1509282854,
                    },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509345426 } } },
            total_count: { examples: { response: { value: 2 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List distributed virtual switches',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/distributed-virtual-switches/:id',
    describeRoute({
      description: 'Show distributed virtual switch details',
      operationId: 'getDistributedVirtualSwitch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DistributedVirtualSwitchSchema)),
            },
            entity_id: { examples: { response: { value: '18230:2:161257049' } } },
            entity_type: { examples: { response: { value: 'DistributedVirtualSwitch' } } },
            hosts: {
              examples: {
                response: {
                  value: [
                    { entity_id: '18230:4:1528136654', entity_type: 'Host' },
                    { entity_id: '18230:4:1528138514', entity_type: 'Host' },
                    { entity_id: '18230:4:1528136747', entity_type: 'Host' },
                  ],
                },
              },
            },
            name: { examples: { response: { value: 'dvSwitch' } } },
            vcenter_manager: {
              examples: {
                response: {
                  value: { entity_id: '18230:8:824494514', entity_type: 'VCenterManager' },
                },
              },
            },
            vendor_id: { examples: { response: { value: 'dvs-21' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show distributed virtual switch details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/firewall-rules',
    describeRoute({
      description: 'List firewall rules',
      operationId: 'listFirewallRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: null } } },
            end_time: { examples: { response: { value: 1509344618 } } },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      entity_id: '18230:87:367271162',
                      entity_type: 'NSXFirewallRule',
                      time: 1509283319,
                    },
                    {
                      entity_id: '18230:87:367270232',
                      entity_type: 'NSXFirewallRule',
                      time: 1509283319,
                    },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509344618 } } },
            total_count: { examples: { response: { value: 7 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List firewall rules',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/firewall-rules/:id',
    describeRoute({
      description: 'Show firewall rule details',
      operationId: 'getFirewallRule',
      responses: {
        '200': {
          content: {
            action: { examples: { response: { value: 'ALLOW' } } },
            'application/json': { schema: resolver(toStandardSchemaV1(BaseFirewallRuleSchema)) },
            destination_any: { examples: { response: { value: true } } },
            destination_inversion: { examples: { response: { value: false } } },
            destinations: { examples: { response: { value: [] } } },
            direction: { examples: { response: { value: 'INOUT' } } },
            disabled: { examples: { response: { value: false } } },
            entity_id: { examples: { response: { value: '18230:87:367271162' } } },
            entity_type: { examples: { response: { value: 'NSXFirewallRule' } } },
            logging_enabled: { examples: { response: { value: false } } },
            name: { examples: { response: { value: 'Default Rule' } } },
            nsx_managers: {
              examples: {
                response: {
                  value: [{ entity_id: '18230:7:824494449', entity_type: 'NSXVManager' }],
                },
              },
            },
            port_ranges: {
              examples: {
                response: {
                  value: [
                    {
                      display: '0-65535 (ANY)',
                      end: 65535,
                      iana_name: '',
                      iana_port_display: '',
                      start: 0,
                    },
                  ],
                },
              },
            },
            rule_id: { examples: { response: { value: '1001' } } },
            scope: { examples: { response: { value: 'GLOBAL' } } },
            section_id: { examples: { response: { value: '1003' } } },
            section_name: { examples: { response: { value: 'Default Section Layer3' } } },
            sequence_number: { examples: { response: { value: 6 } } },
            service_any: { examples: { response: { value: true } } },
            services: { examples: { response: { value: [] } } },
            source_any: { examples: { response: { value: true } } },
            source_inversion: { examples: { response: { value: false } } },
            sources: { examples: { response: { value: [] } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show firewall rule details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/firewalls',
    describeRoute({
      description: 'List firewalls',
      operationId: 'listFirewalls',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: null } } },
            end_time: { examples: { response: { value: 1509344618 } } },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      entity_id: '18230:39:660899929',
                      entity_type: 'NSXDistributedFirewall',
                      time: 1509283319,
                    },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509344618 } } },
            total_count: { examples: { response: { value: 1 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List firewalls',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/firewalls/:id',
    describeRoute({
      description: 'Show firewall details',
      operationId: 'getFirewall',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseFirewallRuleSchema)) },
            entity_id: { examples: { response: { value: '18230:39:660899929' } } },
            entity_type: { examples: { response: { value: 'NSXDistributedFirewall' } } },
            exclusions: {
              examples: {
                response: {
                  value: [{ entity_id: '18230:1:875338882', entity_type: 'VirtualMachine' }],
                },
              },
            },
            firewall_rules: {
              examples: {
                response: { value: [{ rule_set_type: 'NSX_STANDARD', rules: [] }, { rules: [] }] },
              },
            },
            name: { examples: { response: { value: 'NSX Firewall' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show firewall details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/flows',
    describeRoute({
      description: 'List flows',
      operationId: 'getFlows',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: null } } },
            end_time: { examples: { response: { value: 1509339942 } } },
            results: {
              examples: {
                response: {
                  value: [
                    { entity_id: '10000:515:1491521924', entity_type: 'Flow', time: 1509283320 },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509339942 } } },
            total_count: { examples: { response: { value: 3 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List flows',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/flows/:id',
    describeRoute({
      description: 'Show flow details',
      operationId: 'getFlow',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlowSchema)) },
            destination_folders: { examples: { response: { value: [] } } },
            destination_ip: {
              examples: {
                response: {
                  value: {
                    ip_address: '10.197.53.38',
                    netmask: '255.255.255.255',
                    network_address: '10.197.53.38',
                  },
                },
              },
            },
            destination_ip_sets: { examples: { response: { value: [] } } },
            destination_security_groups: { examples: { response: { value: [] } } },
            destination_security_tags: { examples: { response: { value: [] } } },
            destination_vm_tags: { examples: { response: { value: [] } } },
            entity_id: { examples: { response: { value: '10000:515:1491521924' } } },
            entity_type: { examples: { response: { value: 'Flow' } } },
            firewall_action: { examples: { response: { value: 'ALLOW' } } },
            flow_tag: {
              examples: {
                response: { value: ['EAST_WEST_TRAFFIC', 'PHY_PHY_TRAFFIC', 'SRC_IP_PHYSICAL'] },
              },
            },
            name: { examples: { response: { value: '10.197.53.40 -> 10.197.53.38 [port:500]' } } },
            port: {
              examples: {
                response: {
                  value: {
                    display: '500',
                    end: 500,
                    iana_name: 'isakmp',
                    iana_port_display: '500 [isakmp]',
                    start: 500,
                  },
                },
              },
            },
            protocol: { examples: { response: { value: 'UDP' } } },
            source_folders: { examples: { response: { value: [] } } },
            source_ip: {
              examples: {
                response: {
                  value: {
                    ip_address: '10.197.53.40',
                    netmask: '255.255.255.255',
                    network_address: '10.197.53.40',
                  },
                },
              },
            },
            source_ip_sets: { examples: { response: { value: [] } } },
            source_security_groups: { examples: { response: { value: [] } } },
            source_security_tags: { examples: { response: { value: [] } } },
            source_vm_tags: { examples: { response: { value: [] } } },
            traffic_type: { examples: { response: { value: 'EAST_WEST_TRAFFIC' } } },
            within_host: { examples: { response: { value: false } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show flow details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/folders',
    describeRoute({
      description: 'List folders',
      operationId: 'listFolders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: 'MTA=' } } },
            end_time: { examples: { response: { value: 1509337459 } } },
            results: {
              examples: {
                response: {
                  value: [
                    { entity_id: '18230:81:591055243', entity_type: 'Folder', time: 1509282871 },
                    { entity_id: '18230:81:520432789', entity_type: 'Folder', time: 1509282804 },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509337459 } } },
            total_count: { examples: { response: { value: 14 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List folders',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/folders/:id',
    describeRoute({
      description: 'Show folder details',
      operationId: 'getFolder',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FolderSchema)) },
            entity_id: { examples: { response: { value: '18230:81:591055243' } } },
            entity_type: { examples: { response: { value: 'Folder' } } },
            name: { examples: { response: { value: 'datastore' } } },
            vcenter_manager: {
              examples: {
                response: {
                  value: { entity_id: '18230:8:824494514', entity_type: 'VCenterManager' },
                },
              },
            },
            vendor_id: { examples: { response: { value: 'group-s5' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show folder details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/hosts',
    describeRoute({
      description: 'List hosts',
      operationId: 'listHosts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: null } } },
            end_time: { examples: { response: { value: 1509336095 } } },
            results: {
              examples: {
                response: {
                  value: [
                    { entity_id: '18230:4:652218965', entity_type: 'Host', time: 1509283414 },
                    { entity_id: '18230:4:1256074202', entity_type: 'Host', time: 1509283414 },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509336095 } } },
            total_count: { examples: { response: { value: 6 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List hosts',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/hosts/:id',
    describeRoute({
      description: 'Show host details',
      operationId: 'getHost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HostSchema)) },
            cluster: {
              examples: {
                response: { value: { entity_id: '18230:66:1293137396', entity_type: 'Cluster' } },
              },
            },
            connection_state: { examples: { response: { value: 'CONNECTED' } } },
            datastores: {
              examples: {
                response: {
                  value: [{ entity_id: '18230:80:330903629', entity_type: 'Datastore' }],
                },
              },
            },
            entity_id: { examples: { response: { value: '18230:4:1256074202' } } },
            entity_type: { examples: { response: { value: 'Host' } } },
            maintenance_mode: { examples: { response: { value: 'NOTINMAINTENANCEMODE' } } },
            name: { examples: { response: { value: '10.197.17.228' } } },
            nsx_manager: { examples: { response: { value: null } } },
            service_tag: {
              examples: {
                response: { value: 'VMware-42 14 cd 9f f0 c8 0f 77-6a 53 71 8c 6d d6 e3 ff' },
              },
            },
            vcenter_manager: {
              examples: {
                response: {
                  value: { entity_id: '18230:8:2048038620', entity_type: 'VCenterManager' },
                },
              },
            },
            vendor_id: { examples: { response: { value: 'host-202' } } },
            vm_count: { examples: { response: { value: 0 } } },
            vmknics: {
              examples: {
                response: { value: [{ entity_id: '18230:17:1776349286', entity_type: 'Vmknic' }] },
              },
            },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show host details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/ip-sets',
    describeRoute({
      description: 'List ip sets',
      operationId: 'listIPSets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: null } } },
            end_time: { examples: { response: { value: 1509339942 } } },
            results: {
              examples: {
                response: {
                  value: [
                    { entity_id: '18230:84:347816011', entity_type: 'NSXIPSet', time: 1509283320 },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509339942 } } },
            total_count: { examples: { response: { value: 3 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List ip sets',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/ip-sets/:id',
    describeRoute({
      description: 'Show ip set details',
      operationId: 'getIPSet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseIPSetSchema)) },
            direct_destination_rules: { examples: { response: { value: [] } } },
            direct_source_rules: { examples: { response: { value: [] } } },
            entity_id: { examples: { response: { value: '18230:84:347816011' } } },
            entity_type: { examples: { response: { value: 'NSXIPSet' } } },
            indirect_destination_rules: { examples: { response: { value: [] } } },
            indirect_source_rules: { examples: { response: { value: [] } } },
            ip_addresses: { examples: { response: { value: [] } } },
            ip_numeric_ranges: {
              examples: { response: { value: [{ end: 3232255518, start: 3232255509 }] } },
            },
            ip_ranges: {
              examples: {
                response: { value: [{ end_ip: '192.168.78.30', start_ip: '192.168.78.21' }] },
              },
            },
            name: { examples: { response: { value: 'IPSET_ford' } } },
            nsx_managers: {
              examples: {
                response: {
                  value: [{ entity_id: '18230:7:824494449', entity_type: 'NSXVManager' }],
                },
              },
            },
            parent_security_groups: { examples: { response: { value: [] } } },
            scope: { examples: { response: { value: 'GLOBAL' } } },
            translated_vm_count: { examples: { response: { value: 0 } } },
            vendor: { examples: { response: { value: '' } } },
            vendor_id: { examples: { response: { value: 'ipset-3' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show ip set details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/layer2-networks',
    describeRoute({
      description: 'List layer2 networks',
      operationId: 'listLayer2Networks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: 'MTA=' } } },
            end_time: { examples: { response: { value: 1509339711 } } },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      entity_id: '18230:11:2095237606',
                      entity_type: 'VxlanLayer2Network',
                      time: 1509284850,
                    },
                    {
                      entity_id: '18230:11:2095237668',
                      entity_type: 'VxlanLayer2Network',
                      time: 1509284850,
                    },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509339711 } } },
            total_count: { examples: { response: { value: 38 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List layer2 networks',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/layer2-networks/:id',
    describeRoute({
      description: 'Show layer2 network details',
      operationId: 'getLayer2Network',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseL2NetworkSchema)) },
            entity_id: { examples: { response: { value: '18230:11:2095237606' } } },
            entity_type: { examples: { response: { value: 'VxlanLayer2Network' } } },
            gateways: { examples: { response: { value: [] } } },
            name: { examples: { response: { value: 'Deccan-uplink-vxlan' } } },
            network_addresses: { examples: { response: { value: ['192.168.13.0/24'] } } },
            nsx_managers: { examples: { response: { value: [] } } },
            scope: { examples: { response: { value: 'GLOBAL' } } },
            segment_id: { examples: { response: { value: 5004 } } },
            vteps: {
              examples: {
                response: {
                  value: [
                    { entity_id: '18230:17:695819287', entity_type: 'Vmknic' },
                    { entity_id: '18230:17:431576805', entity_type: 'Vmknic' },
                  ],
                },
              },
            },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show layer2 network details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .post(
    '/entities/names',
    describeRoute({
      description: 'Get names for entities.Limit of 1000 entities in a single request.',
      operationId: 'getNames',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NamesResponseSchema)) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Get names for entities',
      tags: ['Entities'],
    }),
    validator('json', toStandardSchemaV1(NamesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/names/:id',
    describeRoute({
      description: 'Get name of an entity',
      operationId: 'getName',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntityNameSchema)) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Get name of an entity',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/nsx-managers',
    describeRoute({
      description: 'List nsx managers',
      operationId: 'listNSXManagers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: null } } },
            end_time: { examples: { response: { value: 1509345346 } } },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      entity_id: '18230:7:824494449',
                      entity_type: 'NSXVManager',
                      time: 1509339744,
                    },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509345346 } } },
            total_count: { examples: { response: { value: 1 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List nsx managers',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/nsx-managers/:id',
    describeRoute({
      description: 'Show nsx manager details',
      operationId: 'getNSXManager',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseNSXManagerSchema)) },
            entity_id: { examples: { response: { value: '18230:7:824494449' } } },
            entity_type: { examples: { response: { value: 'NSXVManager' } } },
            ip_address: {
              examples: {
                response: {
                  value: {
                    ip_address: '10.197.53.187',
                    netmask: '255.255.255.255',
                    network_address: '10.197.53.187/32',
                  },
                },
              },
            },
            name: { examples: { response: { value: '10.197.53.187' } } },
            role: { examples: { response: { value: 'STANDALONE' } } },
            version: { examples: { response: { value: '6.2.8' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show nsx manager details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/problems',
    describeRoute({
      description: 'List problem events.',
      operationId: 'listProblemEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: 'MTA=' } } },
            end_time: { examples: { response: { value: 1509318396 } } },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      entity_id: '18230:35230:1233393386',
                      entity_type: 'ProblemEvent',
                      time: 1509283820,
                    },
                    {
                      entity_id: '18230:35228:1832167524',
                      entity_type: 'ProblemEvent',
                      time: 1509285022,
                    },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509231996 } } },
            total_count: { examples: { response: { value: 15 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List problems',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/problems/:id',
    describeRoute({
      description: 'Show problem event details.',
      operationId: 'getProblemEvent',
      responses: {
        '200': {
          content: {
            admin_state: { examples: { response: { value: 'ENABLED' } } },
            anchor_entities: {
              examples: {
                response: {
                  value: [
                    { entity_id: '18230:39:660899929', entity_type: 'NSXDistributedFirewall' },
                  ],
                },
              },
            },
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemEventSchema)) },
            archived: { examples: { response: { value: false } } },
            entity_id: { examples: { response: { value: '18230:36050:1583312594' } } },
            entity_type: { examples: { response: { value: 'ProblemEvent' } } },
            event_tags: { examples: { response: { value: ['Best Practices', 'Firewall'] } } },
            event_time_epoch_ms: { examples: { response: { value: 1509283819834 } } },
            message: {
              examples: {
                response: {
                  value:
                    'The distributed firewall is configured to allow all traffic by default, which increases the potential attack surface of the network',
                },
              },
            },
            name: { examples: { response: { value: 'NSXFirewallDefaultAllowAllRulesEvent' } } },
            related_entities: {
              examples: {
                response: {
                  value: [
                    { entity_id: '18230:7:824494449', entity_type: 'NSXVManager' },
                    { entity_id: '18230:87:367271162', entity_type: 'NSXFirewallRule' },
                    { entity_id: '18230:39:660899929', entity_type: 'NSXDistributedFirewall' },
                  ],
                },
              },
            },
            severity: { examples: { response: { value: 'INFO' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show problem details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/security-groups',
    describeRoute({
      description: 'List security groups',
      operationId: 'listSecurityGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: null } } },
            end_time: { examples: { response: { value: 1509340012 } } },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      entity_id: '18230:82:1504518253',
                      entity_type: 'NSXSecurityGroup',
                      time: 1509283316,
                    },
                    {
                      entity_id: '18230:82:604574196',
                      entity_type: 'NSXSecurityGroup',
                      time: 1509284912,
                    },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509340012 } } },
            total_count: { examples: { response: { value: 9 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List security groups',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/security-groups/:id',
    describeRoute({
      description: 'Show security group details',
      operationId: 'getSecurityGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseSecurityGroupSchema)) },
            direct_destination_rules: { examples: { response: { value: [] } } },
            direct_members: {
              examples: {
                response: {
                  value: [{ entity_id: '18230:99:922343691', entity_type: 'SecurityTag' }],
                },
              },
            },
            direct_source_rules: { examples: { response: { value: [] } } },
            entity_id: { examples: { response: { value: '18230:82:604574196' } } },
            entity_type: { examples: { response: { value: 'NSXSecurityGroup' } } },
            excluded_members: { examples: { response: { value: [] } } },
            indirect_destination_rules: { examples: { response: { value: [] } } },
            indirect_source_rules: { examples: { response: { value: [] } } },
            ip_sets: { examples: { response: { value: [] } } },
            members: {
              examples: {
                response: {
                  value: [{ entity_id: '18230:99:922343691', entity_type: 'SecurityTag' }],
                },
              },
            },
            name: { examples: { response: { value: 'SG-TestApp-Web' } } },
            nsx_managers: {
              examples: {
                response: {
                  value: [{ entity_id: '18230:7:824494449', entity_type: 'NSXVManager' }],
                },
              },
            },
            parents: { examples: { response: { value: [] } } },
            scope: { examples: { response: { value: 'GLOBAL' } } },
            security_tags: {
              examples: {
                response: {
                  value: [{ entity_id: '18230:99:922343691', entity_type: 'SecurityTag' }],
                },
              },
            },
            translated_vm_count: { examples: { response: { value: 0 } } },
            vendor_id: { examples: { response: { value: 'securitygroup-25' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show security group details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/security-tags',
    describeRoute({
      description: 'List security tags',
      operationId: 'listSecurityTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: 'MTA=' } } },
            end_time: { examples: { response: { value: 1509340096 } } },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      entity_id: '18230:99:922344652',
                      entity_type: 'SecurityTag',
                      time: 1509283319,
                    },
                    {
                      entity_id: '18230:99:1830868297',
                      entity_type: 'SecurityTag',
                      time: 1509283318,
                    },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509340096 } } },
            total_count: { examples: { response: { value: 14 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List security tags',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/security-tags/:id',
    describeRoute({
      description: 'Show security tag details',
      operationId: 'getSecurityTag',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SecurityTagSchema)) },
            description: {
              examples: {
                response: {
                  value: 'Tag indicates that the data violation detected has a medium threat level',
                },
              },
            },
            direct_security_groups: { examples: { response: { value: [] } } },
            entity_id: { examples: { response: { value: '18230:99:922344652' } } },
            entity_type: { examples: { response: { value: 'SecurityTag' } } },
            name: { examples: { response: { value: 'IDS_IPS.threat=medium' } } },
            nsx_manager: {
              examples: {
                response: { value: { entity_id: '18230:7:824494449', entity_type: 'NSXVManager' } },
              },
            },
            security_groups: { examples: { response: { value: [] } } },
            vendor_id: { examples: { response: { value: 'securitytag-10' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show security tag details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/service-groups',
    describeRoute({
      description: 'List service groups',
      operationId: 'listServiceGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: null } } },
            end_time: { examples: { response: { value: 1509344618 } } },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      entity_id: '18230:86:1504518253',
                      entity_type: 'NSXServiceGroup',
                      time: 1509283319,
                    },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509344618 } } },
            total_count: { examples: { response: { value: 1 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List service groups',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/service-groups/:id',
    describeRoute({
      description: 'Show service group details',
      operationId: 'getServiceGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseServiceGroupSchema)) },
            entity_id: { examples: { response: { value: '18230:86:505347433' } } },
            entity_type: { examples: { response: { value: 'NSXServiceGroup' } } },
            members: {
              examples: {
                response: {
                  value: [
                    { entity_id: '18230:85:676477656', entity_type: 'NSXService' },
                    { entity_id: '18230:85:503998082', entity_type: 'NSXService' },
                    { entity_id: '18230:85:504027904', entity_type: 'NSXService' },
                    { entity_id: '18230:85:676474897', entity_type: 'NSXService' },
                  ],
                },
              },
            },
            name: { examples: { response: { value: 'Oracle Enterprise Manager' } } },
            nsx_managers: {
              examples: {
                response: {
                  value: [{ entity_id: '18230:7:824494449', entity_type: 'NSXVManager' }],
                },
              },
            },
            scope: { examples: { response: { value: 'GLOBAL' } } },
            vendor_id: { examples: { response: { value: 'applicationgroup-23' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show service group details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/services',
    describeRoute({
      description: 'List services',
      operationId: 'listServices',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: null } } },
            end_time: { examples: { response: { value: 1509344618 } } },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      entity_id: '18230:85:503995168',
                      entity_type: 'NSXService',
                      time: 1509283319,
                    },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509344618 } } },
            total_count: { examples: { response: { value: 1 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List services',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/services/:id',
    describeRoute({
      description: 'Show service details',
      operationId: 'getService',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseServiceSchema)) },
            entity_id: { examples: { response: { value: '18230:85:503995168' } } },
            entity_type: { examples: { response: { value: 'NSXService' } } },
            name: { examples: { response: { value: 'PostgresSQL' } } },
            nsx_managers: {
              examples: {
                response: {
                  value: [{ entity_id: '18230:7:824494449', entity_type: 'NSXVManager' }],
                },
              },
            },
            port_ranges: {
              examples: {
                response: {
                  value: [
                    {
                      display: '5432',
                      end: 5432,
                      iana_name: '',
                      iana_port_display: '',
                      start: 5432,
                    },
                  ],
                },
              },
            },
            protocol: { examples: { response: { value: 'TCP' } } },
            scope: { examples: { response: { value: 'GLOBAL' } } },
            vendor_id: { examples: { response: { value: 'application-211' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show service details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/vc-datacenters',
    describeRoute({
      description: 'List vCenter datacenters',
      operationId: 'listDatacenters',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: null } } },
            end_time: { examples: { response: { value: 1509337402 } } },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      entity_id: '18230:105:192022336',
                      entity_type: 'VCDatacenter',
                      time: 1509282871,
                    },
                    {
                      entity_id: '18230:105:1663983066',
                      entity_type: 'VCDatacenter',
                      time: 1509282803,
                    },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509337402 } } },
            total_count: { examples: { response: { value: 2 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List vCenter datacenters',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/vc-datacenters/:id',
    describeRoute({
      description: 'Show vCenter datacenter details',
      operationId: 'getDatacenter',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VCDatacenterSchema)) },
            entity_id: { examples: { response: { value: '18230:105:192022336' } } },
            entity_type: { examples: { response: { value: 'VCDatacenter' } } },
            name: { examples: { response: { value: 'DataCenter' } } },
            vcenter_manager: {
              examples: {
                response: {
                  value: { entity_id: '18230:8:824494514', entity_type: 'VCenterManager' },
                },
              },
            },
            vendor_id: { examples: { response: { value: 'datacenter-2' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show vCenter datacenter details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/vcenter-managers',
    describeRoute({
      description: 'List vCenter managers',
      operationId: 'listVcenterManagers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: null } } },
            end_time: { examples: { response: { value: 1509344794 } } },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      entity_id: '18230:8:2048038620',
                      entity_type: 'VCenterManager',
                      time: 1509282805,
                    },
                    {
                      entity_id: '18230:8:824494514',
                      entity_type: 'VCenterManager',
                      time: 1509283017,
                    },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509344794 } } },
            total_count: { examples: { response: { value: 2 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List vCenter managers',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/vcenter-managers/:id',
    describeRoute({
      description: 'Show vCenter manager details',
      operationId: 'getVcenterManager',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VCenterManagerSchema)) },
            entity_id: { examples: { response: { value: '18230:8:2048038620' } } },
            entity_type: { examples: { response: { value: 'VCenterManager' } } },
            ip_address: {
              examples: {
                response: {
                  value: {
                    ip_address: '10.197.17.68',
                    netmask: '255.255.255.255',
                    network_address: '10.197.17.68/32',
                  },
                },
              },
            },
            name: { examples: { response: { value: '10.197.17.68' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show vCenter manager details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/vmknics',
    describeRoute({
      description: 'List vmknics',
      operationId: 'listVmknics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: 'MTA=' } } },
            end_time: { examples: { response: { value: 1509337586 } } },
            results: {
              examples: {
                response: {
                  value: [
                    { entity_id: '18230:17:1928372608', entity_type: 'Vmknic', time: 1509283321 },
                    { entity_id: '18230:17:695819318', entity_type: 'Vmknic', time: 1509282819 },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509337586 } } },
            total_count: { examples: { response: { value: 11 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List vmknics',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/vmknics/:id',
    describeRoute({
      description: 'Show vmknic details',
      operationId: 'getVmknic',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VmknicSchema)) },
            entity_id: { examples: { response: { value: '18230:17:695819318' } } },
            entity_type: { examples: { response: { value: 'Vmknic' } } },
            host: {
              examples: {
                response: { value: { entity_id: '18230:4:652218965', entity_type: 'Host' } },
              },
            },
            ip_addresses: {
              examples: {
                response: {
                  value: [
                    {
                      ip_address: '10.197.17.64',
                      netmask: '255.255.252.0',
                      network_address: '10.197.16.0/22',
                    },
                  ],
                },
              },
            },
            layer2_network: { examples: { response: { value: null } } },
            name: { examples: { response: { value: '[10.197.17.64]-[vmk0]' } } },
            vlan: { examples: { response: { value: { begin: 0, end: 0 } } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show vmknic details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/vms',
    describeRoute({
      description: 'List vms',
      operationId: 'listVms',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: 'MTA=' } } },
            end_time: { examples: { response: { value: 1509335034 } } },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      entity_id: '18230:1:1158969162',
                      entity_type: 'VirtualMachine',
                      time: 1509283414,
                    },
                    {
                      entity_id: '18230:1:875338851',
                      entity_type: 'VirtualMachine',
                      time: 1509283476,
                    },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509335034 } } },
            total_count: { examples: { response: { value: 39 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List vms',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/vms/:id',
    describeRoute({
      description: 'Show vm details',
      operationId: 'getVm',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseVirtualMachineSchema)) },
            applied_to_destination_rules: { examples: { response: { value: [] } } },
            applied_to_source_rules: { examples: { response: { value: [] } } },
            cluster: {
              examples: {
                response: { value: { entity_id: '18230:66:1293137396', entity_type: 'Cluster' } },
              },
            },
            datacenter: {
              examples: {
                response: {
                  value: { entity_id: '18230:105:1663983066', entity_type: 'VCDatacenter' },
                },
              },
            },
            datastores: {
              examples: {
                response: {
                  value: [{ entity_id: '18230:80:682061552', entity_type: 'Datastore' }],
                },
              },
            },
            default_gateway: { examples: { response: { value: '' } } },
            destination_firewall_rules: { examples: { response: { value: [] } } },
            destination_inversion_rules: { examples: { response: { value: [] } } },
            entity_id: { examples: { response: { value: '18230:1:1158969162' } } },
            entity_type: { examples: { response: { value: 'VirtualMachine' } } },
            folders: {
              examples: {
                response: { value: [{ entity_id: '18230:81:520432789', entity_type: 'Folder' }] },
              },
            },
            host: {
              examples: {
                response: { value: { entity_id: '18230:4:652218965', entity_type: 'Host' } },
              },
            },
            ip_addresses: {
              examples: {
                response: {
                  value: [
                    {
                      ip_address: '10.197.17.74',
                      netmask: '255.255.255.0',
                      network_address: '10.197.17.0/24',
                    },
                  ],
                },
              },
            },
            ip_sets: { examples: { response: { value: [] } } },
            layer2_networks: { examples: { response: { value: [] } } },
            name: {
              examples: {
                response: { value: 'NSX_Controller_9e80ec74-57ce-4671-8fd7-b5884a997535' },
              },
            },
            nsx_manager: { examples: { response: { value: null } } },
            resource_pool: {
              examples: {
                response: {
                  value: { entity_id: '18230:79:313158344', entity_type: 'ResourcePool' },
                },
              },
            },
            security_groups: { examples: { response: { value: [] } } },
            security_tags: { examples: { response: { value: [] } } },
            source_firewall_rules: { examples: { response: { value: [] } } },
            source_inversion_rules: { examples: { response: { value: [] } } },
            vcenter_manager: {
              examples: {
                response: {
                  value: { entity_id: '18230:8:2048038620', entity_type: 'VCenterManager' },
                },
              },
            },
            vendor_id: { examples: { response: { value: 'vm-181' } } },
            vlans: { examples: { response: { value: [] } } },
            vnics: {
              examples: {
                response: { value: [{ entity_id: '18230:18:863301374', entity_type: 'Vnic' }] },
              },
            },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show vm details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
  .get(
    '/entities/vnics',
    describeRoute({
      description: 'List vnics',
      operationId: 'listVnics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedListResponseWithTimeSchema)),
            },
            cursor: { examples: { response: { value: 'MTA=' } } },
            end_time: { examples: { response: { value: 1509335034 } } },
            results: {
              examples: {
                response: {
                  value: [
                    { entity_id: '18230:18:1158969162', entity_type: 'Vnic', time: 1509283414 },
                    { entity_id: '18230:18:875338851', entity_type: 'Vnic', time: 1509283476 },
                  ],
                },
              },
            },
            start_time: { examples: { response: { value: 1509335034 } } },
            total_count: { examples: { response: { value: 39 } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List vnics',
      tags: ['Entities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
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
          end_time: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/vnics/:id',
    describeRoute({
      description: 'Show vnic details',
      operationId: 'getVnic',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseVnicSchema)) },
            entity_id: { examples: { response: { value: '18230:18:1285494944' } } },
            entity_type: { examples: { response: { value: 'Vnic' } } },
            ip_addresses: { examples: { response: { value: [] } } },
            layer2_network: { examples: { response: { value: null } } },
            name: { examples: { response: { value: '[USA  Edge-0]-[Network adapter 8]' } } },
            vlan: { examples: { response: { value: { begin: 0, end: 0 } } } },
            vm: {
              examples: {
                response: {
                  value: { entity_id: '18230:1:1158972882', entity_type: 'VirtualMachine' },
                },
              },
            },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show vnic details',
      tags: ['Entities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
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
