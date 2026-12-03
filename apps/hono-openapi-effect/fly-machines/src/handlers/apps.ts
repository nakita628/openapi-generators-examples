import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListAppsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      tags: ['Apps'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ org_slug: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Apps'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateAppRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name',
    describeRoute({
      operationId: 'Apps_show',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AppSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name',
    describeRoute({
      operationId: 'Apps_delete',
      responses: { '202': { content: {}, description: 'Accepted' } },
      tags: ['Apps'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines',
    describeRoute({
      operationId: 'Machines_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MachineSchema))),
            },
          },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          region: Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MachineSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateMachineRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id',
    describeRoute({
      operationId: 'Machines_show',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MachineSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id',
    describeRoute({
      operationId: 'Machines_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MachineSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateMachineRequestSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MachineEventSchema))),
            },
          },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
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
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Raw command output bytes are written back',
        },
        '400': {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MachineExecRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/lease',
    describeRoute({
      operationId: 'Machines_show_lease',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LeaseSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/lease',
    describeRoute({
      operationId: 'Machines_create_lease',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LeaseSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateLeaseRequestSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String, key: Schema.String }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String, key: Schema.String }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProcessStatSchema))),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
        }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ timeout: Schema.optionalKey(Schema.String) })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SignalRequestSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StopRequestSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MachineVersionSchema))),
            },
          },
          description: 'OK',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Machines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instance_id: Schema.optionalKey(Schema.String),
          timeout: Schema.optionalKey(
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
          state: Schema.optionalKey(Schema.Literals(['started', 'stopped', 'destroyed'])),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VolumeSchema))),
            },
          },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes',
    describeRoute({
      operationId: 'Volumes_create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VolumeSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateVolumeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id',
    describeRoute({
      operationId: 'Volumes_get_by_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VolumeSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id',
    describeRoute({
      operationId: 'Volumes_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VolumeSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      tags: ['Volumes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateVolumeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/volumes/:volume_id',
    describeRoute({
      operationId: 'Volume_delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VolumeSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(ExtendVolumeResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ExtendVolumeRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VolumeSnapshotSchema))),
            },
          },
          description: 'OK',
        },
      },
      tags: ['Volumes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
