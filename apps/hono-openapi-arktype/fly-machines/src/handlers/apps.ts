import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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

export const appsHandler = new Hono()
  .get(
    '/apps',
    describeRoute({
      operationId: 'Apps_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListAppsResponseSchema) } },
          description: 'OK',
        },
      },
      tags: ['Apps'],
    }),
    validator('query', type({ org_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps',
    describeRoute({
      operationId: 'Apps_create',
      responses: {
        '201': { content: {}, description: 'Created' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      tags: ['Apps'],
    }),
    validator('json', CreateAppRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name',
    describeRoute({
      operationId: 'Apps_show',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppSchema) } },
          description: 'OK',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ app_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name',
    describeRoute({
      operationId: 'Apps_delete',
      responses: { '202': { content: {}, description: 'Accepted' } },
      tags: ['Apps'],
    }),
    validator('param', type({ app_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines',
    describeRoute({
      operationId: 'Machines_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MachineSchema).array()) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string' })),
    validator(
      'query',
      type({
        'include_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'region?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines',
    describeRoute({
      operationId: 'Machines_create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MachineSchema) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string' })),
    validator('json', CreateMachineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id',
    describeRoute({
      operationId: 'Machines_show',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MachineSchema) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id',
    describeRoute({
      operationId: 'Machines_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MachineSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    validator('json', UpdateMachineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id',
    describeRoute({
      operationId: 'Machines_delete',
      responses: { '200': { content: {}, description: 'OK' } },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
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
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/events',
    describeRoute({
      operationId: 'Machines_list_events',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MachineEventSchema).array()) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/exec',
    describeRoute({
      operationId: 'Machines_exec',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(type('string')) },
            'application/json': { schema: resolver(type('string')) },
          },
          description: 'Raw command output bytes are written back',
        },
        '400': {
          content: {
            'application/octet-stream': { schema: resolver(ErrorResponseSchema) },
            'application/json': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    validator('json', MachineExecRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/lease',
    describeRoute({
      operationId: 'Machines_show_lease',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LeaseSchema) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/lease',
    describeRoute({
      operationId: 'Machines_create_lease',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LeaseSchema) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    validator('json', CreateLeaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/lease',
    describeRoute({
      operationId: 'Machines_release_lease',
      responses: { '200': { content: {}, description: 'OK' } },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/metadata',
    describeRoute({
      operationId: 'Machines_show_metadata',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ '[string]': 'string' })) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    describeRoute({
      operationId: 'Machines_update_metadata',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    describeRoute({
      operationId: 'Machines_delete_metadata',
      responses: { '204': { content: {}, description: 'No Content' } },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/ps',
    describeRoute({
      operationId: 'Machines_list_processes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ProcessStatSchema).array()) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    validator('query', type({ 'sort_by?': 'string', 'order?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/restart',
    describeRoute({
      operationId: 'Machines_restart',
      responses: {
        '200': { content: {}, description: 'OK' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    validator('query', type({ 'timeout?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/signal',
    describeRoute({
      operationId: 'Machines_signal',
      responses: {
        '200': { content: {}, description: 'OK' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    validator('json', SignalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/start',
    describeRoute({
      operationId: 'Machines_start',
      responses: { '200': { content: {}, description: 'OK' } },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/stop',
    describeRoute({
      operationId: 'Machines_stop',
      responses: {
        '200': { content: {}, description: 'OK' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    validator('json', StopRequestSchema),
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
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/versions',
    describeRoute({
      operationId: 'Machines_list_versions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MachineVersionSchema).array()) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/wait',
    describeRoute({
      operationId: 'Machines_wait',
      responses: {
        '200': { content: {}, description: 'OK' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', type({ app_name: 'string', machine_id: 'string' })),
    validator(
      'query',
      type({
        'instance_id?': 'string',
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'state?': "'started' | 'stopped' | 'destroyed'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes',
    describeRoute({
      operationId: 'Volumes_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(VolumeSchema).array()) } },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator('param', type({ app_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes',
    describeRoute({
      operationId: 'Volumes_create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumeSchema) } },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator('param', type({ app_name: 'string' })),
    validator('json', CreateVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id',
    describeRoute({
      operationId: 'Volumes_get_by_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumeSchema) } },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator('param', type({ app_name: 'string', volume_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id',
    describeRoute({
      operationId: 'Volumes_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumeSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      tags: ['Volumes'],
    }),
    validator('param', type({ app_name: 'string', volume_id: 'string' })),
    validator('json', UpdateVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/volumes/:volume_id',
    describeRoute({
      operationId: 'Volume_delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumeSchema) } },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator('param', type({ app_name: 'string', volume_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apps/:app_name/volumes/:volume_id/extend',
    describeRoute({
      operationId: 'Volumes_extend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExtendVolumeResponseSchema) } },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator('param', type({ app_name: 'string', volume_id: 'string' })),
    validator('json', ExtendVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    describeRoute({
      operationId: 'Volumes_list_snapshots',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(VolumeSnapshotSchema).array()) } },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator('param', type({ app_name: 'string', volume_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    describeRoute({
      operationId: 'createVolumeSnapshot',
      responses: { '200': { content: {}, description: 'OK' } },
      tags: ['Volumes'],
    }),
    validator('param', type({ app_name: 'string', volume_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
