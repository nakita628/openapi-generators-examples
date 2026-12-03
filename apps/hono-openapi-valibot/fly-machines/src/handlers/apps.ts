import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.object({ org_slug: v.string() })),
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
    validator('param', v.object({ app_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name',
    describeRoute({
      operationId: 'Apps_delete',
      responses: { '202': { content: {}, description: 'Accepted' } },
      tags: ['Apps'],
    }),
    validator('param', v.object({ app_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines',
    describeRoute({
      operationId: 'Machines_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MachineSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', v.object({ app_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          include_deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          region: v.string(),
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
          content: { 'application/json': { schema: resolver(MachineSchema) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', v.object({ app_name: v.string() })),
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
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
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
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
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
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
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
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/events',
    describeRoute({
      operationId: 'Machines_list_events',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MachineEventSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/exec',
    describeRoute({
      operationId: 'Machines_exec',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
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
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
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
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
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
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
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
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/metadata',
    describeRoute({
      operationId: 'Machines_show_metadata',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.record(v.string(), v.string())) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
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
    validator('param', v.object({ app_name: v.string(), machine_id: v.string(), key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    describeRoute({
      operationId: 'Machines_delete_metadata',
      responses: { '204': { content: {}, description: 'No Content' } },
      tags: ['Machines'],
    }),
    validator('param', v.object({ app_name: v.string(), machine_id: v.string(), key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/ps',
    describeRoute({
      operationId: 'Machines_list_processes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ProcessStatSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    validator('query', v.partial(v.object({ sort_by: v.string(), order: v.string() }))),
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
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    validator('query', v.partial(v.object({ timeout: v.string() }))),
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
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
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
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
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
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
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
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/versions',
    describeRoute({
      operationId: 'Machines_list_versions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MachineVersionSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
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
    validator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          instance_id: v.string(),
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          state: v.picklist(['started', 'stopped', 'destroyed']),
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
          content: { 'application/json': { schema: resolver(v.array(VolumeSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator('param', v.object({ app_name: v.string() })),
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
    validator('param', v.object({ app_name: v.string() })),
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
    validator('param', v.object({ app_name: v.string(), volume_id: v.string() })),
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
    validator('param', v.object({ app_name: v.string(), volume_id: v.string() })),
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
    validator('param', v.object({ app_name: v.string(), volume_id: v.string() })),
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
    validator('param', v.object({ app_name: v.string(), volume_id: v.string() })),
    validator('json', ExtendVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    describeRoute({
      operationId: 'Volumes_list_snapshots',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(VolumeSnapshotSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator('param', v.object({ app_name: v.string(), volume_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    describeRoute({
      operationId: 'createVolumeSnapshot',
      responses: { '200': { content: {}, description: 'OK' } },
      tags: ['Volumes'],
    }),
    validator('param', v.object({ app_name: v.string(), volume_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
