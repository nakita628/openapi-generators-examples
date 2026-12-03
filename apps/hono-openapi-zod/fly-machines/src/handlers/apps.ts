import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('query', z.object({ org_slug: z.string() })),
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
    validator('param', z.object({ app_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name',
    describeRoute({
      operationId: 'Apps_delete',
      responses: { '202': { content: {}, description: 'Accepted' } },
      tags: ['Apps'],
    }),
    validator('param', z.object({ app_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines',
    describeRoute({
      operationId: 'Machines_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MachineSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', z.object({ app_name: z.string() })),
    validator(
      'query',
      z.object({
        include_deleted: z.stringbool().exactOptional(),
        region: z.string().exactOptional(),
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
    validator('param', z.object({ app_name: z.string() })),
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
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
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
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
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
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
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
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/events',
    describeRoute({
      operationId: 'Machines_list_events',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MachineEventSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/exec',
    describeRoute({
      operationId: 'Machines_exec',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(z.string()) },
            'application/json': { schema: resolver(z.string()) },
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
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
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
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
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
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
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
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/metadata',
    describeRoute({
      operationId: 'Machines_show_metadata',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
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
    validator('param', z.object({ app_name: z.string(), machine_id: z.string(), key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    describeRoute({
      operationId: 'Machines_delete_metadata',
      responses: { '204': { content: {}, description: 'No Content' } },
      tags: ['Machines'],
    }),
    validator('param', z.object({ app_name: z.string(), machine_id: z.string(), key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/ps',
    describeRoute({
      operationId: 'Machines_list_processes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ProcessStatSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    validator(
      'query',
      z.object({ sort_by: z.string().exactOptional(), order: z.string().exactOptional() }),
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
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    validator('query', z.object({ timeout: z.string().exactOptional() })),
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
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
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
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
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
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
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
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/versions',
    describeRoute({
      operationId: 'Machines_list_versions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MachineVersionSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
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
    validator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    validator(
      'query',
      z.object({
        instance_id: z.string().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        state: z.enum(['started', 'stopped', 'destroyed']).exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(VolumeSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator('param', z.object({ app_name: z.string() })),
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
    validator('param', z.object({ app_name: z.string() })),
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
    validator('param', z.object({ app_name: z.string(), volume_id: z.string() })),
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
    validator('param', z.object({ app_name: z.string(), volume_id: z.string() })),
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
    validator('param', z.object({ app_name: z.string(), volume_id: z.string() })),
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
    validator('param', z.object({ app_name: z.string(), volume_id: z.string() })),
    validator('json', ExtendVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    describeRoute({
      operationId: 'Volumes_list_snapshots',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(VolumeSnapshotSchema)) } },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator('param', z.object({ app_name: z.string(), volume_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    describeRoute({
      operationId: 'createVolumeSnapshot',
      responses: { '200': { content: {}, description: 'OK' } },
      tags: ['Volumes'],
    }),
    validator('param', z.object({ app_name: z.string(), volume_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
