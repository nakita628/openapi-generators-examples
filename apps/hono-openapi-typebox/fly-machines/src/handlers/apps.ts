import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AppSchema,
  CreateAppRequestSchema,
  CreateLeaseRequestSchema,
  CreateMachineRequestSchema,
  CreateVolumeRequestSchema,
  ErrorResponseSchema,
  ExtendVolumeRequestSchema,
  ExtendVolumeResponseSchema,
  LeaseSchema,
  ListAppsResponseSchema,
  MachineSchema,
  MachineEventSchema,
  MachineExecRequestSchema,
  MachineVersionSchema,
  ProcessStatSchema,
  SignalRequestSchema,
  StopRequestSchema,
  UpdateMachineRequestSchema,
  UpdateVolumeRequestSchema,
  VolumeSchema,
  VolumeSnapshotSchema,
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

export const appsHandler = new Hono()
  .get(
    '/apps',
    describeRoute({
      operationId: 'Apps_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListAppsResponseSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['Apps'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ org_slug: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps',
    describeRoute({
      operationId: 'Apps_create',
      responses: {
        '201': { content: {}, description: 'Created' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Apps'],
    }),
    validator('json', toStandardSchemaV1(CreateAppRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name',
    describeRoute({
      operationId: 'Apps_show',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AppSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ app_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name',
    describeRoute({
      operationId: 'Apps_delete',
      responses: { '202': { content: {}, description: 'Accepted' } },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ app_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines',
    describeRoute({
      operationId: 'Machines_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(MachineSchema))) },
          },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ app_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          region: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines',
    describeRoute({
      operationId: 'Machines_create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MachineSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ app_name: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateMachineRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id',
    describeRoute({
      operationId: 'Machines_show',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MachineSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id',
    describeRoute({
      operationId: 'Machines_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MachineSchema)) } },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateMachineRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id',
    describeRoute({
      operationId: 'Machines_delete',
      responses: { '200': { content: {}, description: 'OK' } },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/cordon',
    describeRoute({
      description:
        '“Cordoning” a machine refers to disabling its services, so the proxy won’t route requests to it. In flyctl this is used by blue/green deployments; one set of machines is started up with services disabled, and when they are all healthy, the services are enabled on the new machines and disabled on the old ones.',
      operationId: 'Machines_cordon',
      responses: { '200': { content: {}, description: 'OK' } },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/events',
    describeRoute({
      operationId: 'Machines_list_events',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MachineEventSchema))),
            },
          },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/exec',
    describeRoute({
      operationId: 'Machines_exec',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Raw command output bytes are written back',
        },
        '400': {
          content: {
            'application/octet-stream': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MachineExecRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/lease',
    describeRoute({
      operationId: 'Machines_show_lease',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LeaseSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/lease',
    describeRoute({
      operationId: 'Machines_create_lease',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LeaseSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CreateLeaseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/lease',
    describeRoute({
      operationId: 'Machines_release_lease',
      responses: { '200': { content: {}, description: 'OK' } },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/metadata',
    describeRoute({
      operationId: 'Machines_show_metadata',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    describeRoute({
      operationId: 'Machines_update_metadata',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ app_name: Type.String(), machine_id: Type.String(), key: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    describeRoute({
      operationId: 'Machines_delete_metadata',
      responses: { '204': { content: {}, description: 'No Content' } },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ app_name: Type.String(), machine_id: Type.String(), key: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/ps',
    describeRoute({
      operationId: 'Machines_list_processes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ProcessStatSchema))),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ sort_by: Type.Optional(Type.String()), order: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/restart',
    describeRoute({
      operationId: 'Machines_restart',
      responses: {
        '200': { content: {}, description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ timeout: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/signal',
    describeRoute({
      operationId: 'Machines_signal',
      responses: {
        '200': { content: {}, description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(SignalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/start',
    describeRoute({
      operationId: 'Machines_start',
      responses: { '200': { content: {}, description: 'OK' } },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/stop',
    describeRoute({
      operationId: 'Machines_stop',
      responses: {
        '200': { content: {}, description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(StopRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/uncordon',
    describeRoute({
      description:
        '“Cordoning” a machine refers to disabling its services, so the proxy won’t route requests to it. In flyctl this is used by blue/green deployments; one set of machines is started up with services disabled, and when they are all healthy, the services are enabled on the new machines and disabled on the old ones.',
      operationId: 'Machines_uncordon',
      responses: { '200': { content: {}, description: 'OK' } },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/versions',
    describeRoute({
      operationId: 'Machines_list_versions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MachineVersionSchema))),
            },
          },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/wait',
    describeRoute({
      operationId: 'Machines_wait',
      responses: {
        '200': { content: {}, description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          instance_id: Type.Optional(Type.String()),
          timeout: Type.Optional(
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
          state: Type.Optional(
            Type.Union([
              Type.Literal('started'),
              Type.Literal('stopped'),
              Type.Literal('destroyed'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes',
    describeRoute({
      operationId: 'Volumes_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(VolumeSchema))) },
          },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ app_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes',
    describeRoute({
      operationId: 'Volumes_create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VolumeSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ app_name: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateVolumeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id',
    describeRoute({
      operationId: 'Volumes_get_by_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VolumeSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), volume_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id',
    describeRoute({
      operationId: 'Volumes_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VolumeSchema)) } },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Volumes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), volume_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateVolumeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/volumes/:volume_id',
    describeRoute({
      operationId: 'Volume_delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VolumeSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), volume_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apps/:app_name/volumes/:volume_id/extend',
    describeRoute({
      operationId: 'Volumes_extend',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExtendVolumeResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), volume_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ExtendVolumeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    describeRoute({
      operationId: 'Volumes_list_snapshots',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VolumeSnapshotSchema))),
            },
          },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), volume_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    describeRoute({
      operationId: 'createVolumeSnapshot',
      responses: { '200': { content: {}, description: 'OK' } },
      tags: ['Volumes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app_name: Type.String(), volume_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
