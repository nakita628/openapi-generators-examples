import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateAppRequestSchema,
  CreateLeaseRequestSchema,
  CreateMachineRequestSchema,
  CreateVolumeRequestSchema,
  ExtendVolumeRequestSchema,
  MachineExecRequestSchema,
  SignalRequestSchema,
  StopRequestSchema,
  UpdateMachineRequestSchema,
  UpdateVolumeRequestSchema,
} from '../components'

export const appsHandler = new Hono()
  .get(
    '/apps',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ org_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/apps', sValidator('json', Schema.toStandardSchemaV1(CreateAppRequestSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/apps/:app_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateMachineRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateMachineRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/cordon',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/exec',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MachineExecRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/lease',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/lease',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateLeaseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/lease',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/metadata',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String, key: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String, key: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/ps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ timeout: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/signal',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SignalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/start',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/stop',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StopRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/uncordon',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/wait',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateVolumeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateVolumeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/volumes/:volume_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apps/:app_name/volumes/:volume_id/extend',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExtendVolumeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
