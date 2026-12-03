import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CableTerminationSchema,
  DeviceRoleSchema,
  InventoryItemRoleSchema,
  ManufacturerSchema,
  RackRoleSchema,
  WritableCableSchema,
  WritableConsolePortSchema,
  WritableConsolePortTemplateSchema,
  WritableConsoleServerPortSchema,
  WritableConsoleServerPortTemplateSchema,
  WritableDeviceBaySchema,
  WritableDeviceBayTemplateSchema,
  WritableDeviceTypeSchema,
  WritableDeviceWithConfigContextSchema,
  WritableFrontPortSchema,
  WritableFrontPortTemplateSchema,
  WritableInterfaceSchema,
  WritableInterfaceTemplateSchema,
  WritableInventoryItemSchema,
  WritableInventoryItemTemplateSchema,
  WritableLocationSchema,
  WritableModuleSchema,
  WritableModuleBaySchema,
  WritableModuleBayTemplateSchema,
  WritableModuleTypeSchema,
  WritablePlatformSchema,
  WritablePowerFeedSchema,
  WritablePowerOutletSchema,
  WritablePowerOutletTemplateSchema,
  WritablePowerPanelSchema,
  WritablePowerPortSchema,
  WritablePowerPortTemplateSchema,
  WritableRackSchema,
  WritableRackReservationSchema,
  WritableRearPortSchema,
  WritableRearPortTemplateSchema,
  WritableRegionSchema,
  WritableSiteSchema,
  WritableSiteGroupSchema,
  WritableVirtualChassisSchema,
  WritableVirtualDeviceContextSchema,
} from '../components'

export const dcimHandler = new Hono()
  .get(
    '/dcim/cable-terminations/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          cable: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          termination_type: Schema.optionalKey(Schema.String),
          termination_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          cable__n: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          termination_type__n: Schema.optionalKey(Schema.String),
          termination_id__n: Schema.optionalKey(Schema.String),
          termination_id__lte: Schema.optionalKey(Schema.String),
          termination_id__lt: Schema.optionalKey(Schema.String),
          termination_id__gte: Schema.optionalKey(Schema.String),
          termination_id__gt: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/cable-terminations/',
    sValidator('json', Schema.toStandardSchemaV1(CableTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/cable-terminations/',
    sValidator('json', Schema.toStandardSchemaV1(CableTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/cable-terminations/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/cable-terminations/',
    sValidator('json', Schema.toStandardSchemaV1(CableTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/cable-terminations/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/cable-terminations/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CableTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/cable-terminations/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/cable-terminations/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CableTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/cables/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          length: Schema.optionalKey(Schema.String),
          length_unit: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          termination_a_type: Schema.optionalKey(Schema.String),
          termination_a_id: Schema.optionalKey(Schema.String),
          termination_b_type: Schema.optionalKey(Schema.String),
          termination_b_id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          length__n: Schema.optionalKey(Schema.String),
          length__lte: Schema.optionalKey(Schema.String),
          length__lt: Schema.optionalKey(Schema.String),
          length__gte: Schema.optionalKey(Schema.String),
          length__gt: Schema.optionalKey(Schema.String),
          length_unit__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          termination_a_type__n: Schema.optionalKey(Schema.String),
          termination_a_id__n: Schema.optionalKey(Schema.String),
          termination_a_id__lte: Schema.optionalKey(Schema.String),
          termination_a_id__lt: Schema.optionalKey(Schema.String),
          termination_a_id__gte: Schema.optionalKey(Schema.String),
          termination_a_id__gt: Schema.optionalKey(Schema.String),
          termination_b_type__n: Schema.optionalKey(Schema.String),
          termination_b_id__n: Schema.optionalKey(Schema.String),
          termination_b_id__lte: Schema.optionalKey(Schema.String),
          termination_b_id__lt: Schema.optionalKey(Schema.String),
          termination_b_id__gte: Schema.optionalKey(Schema.String),
          termination_b_id__gt: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/cables/',
    sValidator('json', Schema.toStandardSchemaV1(WritableCableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/cables/',
    sValidator('json', Schema.toStandardSchemaV1(WritableCableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/cables/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/cables/',
    sValidator('json', Schema.toStandardSchemaV1(WritableCableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/cables/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/cables/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableCableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/cables/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/cables/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableCableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/connected-device/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ peer_device: Schema.String, peer_interface: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-port-templates/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          moduletype_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          moduletype_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-port-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableConsolePortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-port-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableConsolePortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/console-port-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/console-port-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableConsolePortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableConsolePortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/console-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableConsolePortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-ports/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          module_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          occupied: Schema.optionalKey(Schema.String),
          connected: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          module_id__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-ports/',
    sValidator('json', Schema.toStandardSchemaV1(WritableConsolePortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-ports/',
    sValidator('json', Schema.toStandardSchemaV1(WritableConsolePortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/console-ports/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/console-ports/',
    sValidator('json', Schema.toStandardSchemaV1(WritableConsolePortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableConsolePortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/console-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableConsolePortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-ports/:id/trace/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-port-templates/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          moduletype_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          moduletype_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-server-port-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableConsoleServerPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-server-port-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableConsoleServerPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/console-server-port-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/console-server-port-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableConsoleServerPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-server-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableConsoleServerPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-server-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/console-server-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableConsoleServerPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-ports/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          module_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          occupied: Schema.optionalKey(Schema.String),
          connected: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          module_id__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-server-ports/',
    sValidator('json', Schema.toStandardSchemaV1(WritableConsoleServerPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-server-ports/',
    sValidator('json', Schema.toStandardSchemaV1(WritableConsoleServerPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/console-server-ports/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/console-server-ports/',
    sValidator('json', Schema.toStandardSchemaV1(WritableConsoleServerPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-server-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableConsoleServerPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-server-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/console-server-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableConsoleServerPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-ports/:id/trace/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bay-templates/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-bay-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceBayTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/device-bay-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceBayTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/device-bay-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/device-bay-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceBayTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bay-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-bay-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceBayTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-bay-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/device-bay-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceBayTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bays/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-bays/',
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceBaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/device-bays/',
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceBaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/device-bays/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/device-bays/',
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceBaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bays/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-bays/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceBaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-bays/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/device-bays/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceBaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-roles/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          vm_role: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
          color__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-roles/',
    sValidator('json', Schema.toStandardSchemaV1(DeviceRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/device-roles/',
    sValidator('json', Schema.toStandardSchemaV1(DeviceRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/device-roles/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/device-roles/',
    sValidator('json', Schema.toStandardSchemaV1(DeviceRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-roles/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-roles/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeviceRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-roles/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/device-roles/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeviceRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-types/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          part_number: Schema.optionalKey(Schema.String),
          u_height: Schema.optionalKey(Schema.String),
          is_full_depth: Schema.optionalKey(Schema.String),
          subdevice_role: Schema.optionalKey(Schema.String),
          airflow: Schema.optionalKey(Schema.String),
          weight: Schema.optionalKey(Schema.String),
          weight_unit: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          has_front_image: Schema.optionalKey(Schema.String),
          has_rear_image: Schema.optionalKey(Schema.String),
          console_ports: Schema.optionalKey(Schema.String),
          console_server_ports: Schema.optionalKey(Schema.String),
          power_ports: Schema.optionalKey(Schema.String),
          power_outlets: Schema.optionalKey(Schema.String),
          interfaces: Schema.optionalKey(Schema.String),
          pass_through_ports: Schema.optionalKey(Schema.String),
          module_bays: Schema.optionalKey(Schema.String),
          device_bays: Schema.optionalKey(Schema.String),
          inventory_items: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          model__n: Schema.optionalKey(Schema.String),
          model__ic: Schema.optionalKey(Schema.String),
          model__nic: Schema.optionalKey(Schema.String),
          model__iew: Schema.optionalKey(Schema.String),
          model__niew: Schema.optionalKey(Schema.String),
          model__isw: Schema.optionalKey(Schema.String),
          model__nisw: Schema.optionalKey(Schema.String),
          model__ie: Schema.optionalKey(Schema.String),
          model__nie: Schema.optionalKey(Schema.String),
          model__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          part_number__n: Schema.optionalKey(Schema.String),
          part_number__ic: Schema.optionalKey(Schema.String),
          part_number__nic: Schema.optionalKey(Schema.String),
          part_number__iew: Schema.optionalKey(Schema.String),
          part_number__niew: Schema.optionalKey(Schema.String),
          part_number__isw: Schema.optionalKey(Schema.String),
          part_number__nisw: Schema.optionalKey(Schema.String),
          part_number__ie: Schema.optionalKey(Schema.String),
          part_number__nie: Schema.optionalKey(Schema.String),
          part_number__empty: Schema.optionalKey(Schema.String),
          u_height__n: Schema.optionalKey(Schema.String),
          u_height__lte: Schema.optionalKey(Schema.String),
          u_height__lt: Schema.optionalKey(Schema.String),
          u_height__gte: Schema.optionalKey(Schema.String),
          u_height__gt: Schema.optionalKey(Schema.String),
          subdevice_role__n: Schema.optionalKey(Schema.String),
          airflow__n: Schema.optionalKey(Schema.String),
          weight__n: Schema.optionalKey(Schema.String),
          weight__lte: Schema.optionalKey(Schema.String),
          weight__lt: Schema.optionalKey(Schema.String),
          weight__gte: Schema.optionalKey(Schema.String),
          weight__gt: Schema.optionalKey(Schema.String),
          weight_unit__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-types/',
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/device-types/',
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/device-types/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/device-types/',
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-types/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-types/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-types/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/device-types/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/devices/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          asset_tag: Schema.optionalKey(Schema.String),
          face: Schema.optionalKey(Schema.String),
          position: Schema.optionalKey(Schema.String),
          airflow: Schema.optionalKey(Schema.String),
          vc_position: Schema.optionalKey(Schema.String),
          vc_priority: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          contact_role: Schema.optionalKey(Schema.String),
          contact_group: Schema.optionalKey(Schema.String),
          local_context_data: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          device_type: Schema.optionalKey(Schema.String),
          device_type_id: Schema.optionalKey(Schema.String),
          role_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          parent_device_id: Schema.optionalKey(Schema.String),
          platform_id: Schema.optionalKey(Schema.String),
          platform: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          cluster_id: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          is_full_depth: Schema.optionalKey(Schema.String),
          mac_address: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          has_primary_ip: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis_member: Schema.optionalKey(Schema.String),
          console_ports: Schema.optionalKey(Schema.String),
          console_server_ports: Schema.optionalKey(Schema.String),
          power_ports: Schema.optionalKey(Schema.String),
          power_outlets: Schema.optionalKey(Schema.String),
          interfaces: Schema.optionalKey(Schema.String),
          pass_through_ports: Schema.optionalKey(Schema.String),
          module_bays: Schema.optionalKey(Schema.String),
          device_bays: Schema.optionalKey(Schema.String),
          primary_ip4_id: Schema.optionalKey(Schema.String),
          primary_ip6_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          asset_tag__n: Schema.optionalKey(Schema.String),
          asset_tag__ic: Schema.optionalKey(Schema.String),
          asset_tag__nic: Schema.optionalKey(Schema.String),
          asset_tag__iew: Schema.optionalKey(Schema.String),
          asset_tag__niew: Schema.optionalKey(Schema.String),
          asset_tag__isw: Schema.optionalKey(Schema.String),
          asset_tag__nisw: Schema.optionalKey(Schema.String),
          asset_tag__ie: Schema.optionalKey(Schema.String),
          asset_tag__nie: Schema.optionalKey(Schema.String),
          asset_tag__empty: Schema.optionalKey(Schema.String),
          face__n: Schema.optionalKey(Schema.String),
          position__n: Schema.optionalKey(Schema.String),
          position__lte: Schema.optionalKey(Schema.String),
          position__lt: Schema.optionalKey(Schema.String),
          position__gte: Schema.optionalKey(Schema.String),
          position__gt: Schema.optionalKey(Schema.String),
          airflow__n: Schema.optionalKey(Schema.String),
          vc_position__n: Schema.optionalKey(Schema.String),
          vc_position__lte: Schema.optionalKey(Schema.String),
          vc_position__lt: Schema.optionalKey(Schema.String),
          vc_position__gte: Schema.optionalKey(Schema.String),
          vc_position__gt: Schema.optionalKey(Schema.String),
          vc_priority__n: Schema.optionalKey(Schema.String),
          vc_priority__lte: Schema.optionalKey(Schema.String),
          vc_priority__lt: Schema.optionalKey(Schema.String),
          vc_priority__gte: Schema.optionalKey(Schema.String),
          vc_priority__gt: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          contact__n: Schema.optionalKey(Schema.String),
          contact_role__n: Schema.optionalKey(Schema.String),
          contact_group__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
          device_type__n: Schema.optionalKey(Schema.String),
          device_type_id__n: Schema.optionalKey(Schema.String),
          role_id__n: Schema.optionalKey(Schema.String),
          role__n: Schema.optionalKey(Schema.String),
          parent_device_id__n: Schema.optionalKey(Schema.String),
          platform_id__n: Schema.optionalKey(Schema.String),
          platform__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          cluster_id__n: Schema.optionalKey(Schema.String),
          model__n: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          mac_address__n: Schema.optionalKey(Schema.String),
          mac_address__ic: Schema.optionalKey(Schema.String),
          mac_address__nic: Schema.optionalKey(Schema.String),
          mac_address__iew: Schema.optionalKey(Schema.String),
          mac_address__niew: Schema.optionalKey(Schema.String),
          mac_address__isw: Schema.optionalKey(Schema.String),
          mac_address__nisw: Schema.optionalKey(Schema.String),
          mac_address__ie: Schema.optionalKey(Schema.String),
          mac_address__nie: Schema.optionalKey(Schema.String),
          serial__n: Schema.optionalKey(Schema.String),
          serial__ic: Schema.optionalKey(Schema.String),
          serial__nic: Schema.optionalKey(Schema.String),
          serial__iew: Schema.optionalKey(Schema.String),
          serial__niew: Schema.optionalKey(Schema.String),
          serial__isw: Schema.optionalKey(Schema.String),
          serial__nisw: Schema.optionalKey(Schema.String),
          serial__ie: Schema.optionalKey(Schema.String),
          serial__nie: Schema.optionalKey(Schema.String),
          serial__empty: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          primary_ip4_id__n: Schema.optionalKey(Schema.String),
          primary_ip6_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/devices/',
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceWithConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/devices/',
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceWithConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/devices/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/devices/',
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceWithConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/devices/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/devices/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceWithConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/devices/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/devices/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableDeviceWithConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/devices/:id/napalm/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ method: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-port-templates/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          moduletype_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
          color__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          moduletype_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/front-port-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableFrontPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/front-port-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableFrontPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/front-port-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/front-port-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableFrontPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/front-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableFrontPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/front-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/front-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableFrontPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-ports/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          module_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          occupied: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
          color__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          module_id__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/front-ports/',
    sValidator('json', Schema.toStandardSchemaV1(WritableFrontPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/front-ports/',
    sValidator('json', Schema.toStandardSchemaV1(WritableFrontPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/front-ports/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/front-ports/',
    sValidator('json', Schema.toStandardSchemaV1(WritableFrontPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/front-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableFrontPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/front-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/front-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableFrontPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-ports/:id/paths/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interface-templates/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          mgmt_only: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          moduletype_id: Schema.optionalKey(Schema.String),
          poe_mode: Schema.optionalKey(Schema.String),
          poe_type: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          moduletype_id__n: Schema.optionalKey(Schema.String),
          poe_mode__n: Schema.optionalKey(Schema.String),
          poe_type__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/interface-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableInterfaceTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/interface-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableInterfaceTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/interface-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/interface-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableInterfaceTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interface-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/interface-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableInterfaceTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/interface-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/interface-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableInterfaceTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interfaces/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.String),
          mtu: Schema.optionalKey(Schema.String),
          mgmt_only: Schema.optionalKey(Schema.String),
          poe_mode: Schema.optionalKey(Schema.String),
          poe_type: Schema.optionalKey(Schema.String),
          mode: Schema.optionalKey(Schema.String),
          rf_role: Schema.optionalKey(Schema.String),
          rf_channel: Schema.optionalKey(Schema.String),
          rf_channel_frequency: Schema.optionalKey(Schema.String),
          rf_channel_width: Schema.optionalKey(Schema.String),
          tx_power: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          module_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          occupied: Schema.optionalKey(Schema.String),
          connected: Schema.optionalKey(Schema.String),
          kind: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(Schema.String),
          bridge_id: Schema.optionalKey(Schema.String),
          lag_id: Schema.optionalKey(Schema.String),
          speed: Schema.optionalKey(Schema.String),
          duplex: Schema.optionalKey(Schema.String),
          mac_address: Schema.optionalKey(Schema.String),
          wwn: Schema.optionalKey(Schema.String),
          vlan_id: Schema.optionalKey(Schema.String),
          vlan: Schema.optionalKey(Schema.String),
          vrf_id: Schema.optionalKey(Schema.String),
          vrf: Schema.optionalKey(Schema.String),
          vdc_id: Schema.optionalKey(Schema.String),
          vdc_identifier: Schema.optionalKey(Schema.String),
          vdc: Schema.optionalKey(Schema.String),
          l2vpn_id: Schema.optionalKey(Schema.String),
          l2vpn: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          mtu__n: Schema.optionalKey(Schema.String),
          mtu__lte: Schema.optionalKey(Schema.String),
          mtu__lt: Schema.optionalKey(Schema.String),
          mtu__gte: Schema.optionalKey(Schema.String),
          mtu__gt: Schema.optionalKey(Schema.String),
          poe_mode__n: Schema.optionalKey(Schema.String),
          poe_type__n: Schema.optionalKey(Schema.String),
          mode__n: Schema.optionalKey(Schema.String),
          rf_role__n: Schema.optionalKey(Schema.String),
          rf_channel__n: Schema.optionalKey(Schema.String),
          rf_channel_frequency__n: Schema.optionalKey(Schema.String),
          rf_channel_frequency__lte: Schema.optionalKey(Schema.String),
          rf_channel_frequency__lt: Schema.optionalKey(Schema.String),
          rf_channel_frequency__gte: Schema.optionalKey(Schema.String),
          rf_channel_frequency__gt: Schema.optionalKey(Schema.String),
          rf_channel_width__n: Schema.optionalKey(Schema.String),
          rf_channel_width__lte: Schema.optionalKey(Schema.String),
          rf_channel_width__lt: Schema.optionalKey(Schema.String),
          rf_channel_width__gte: Schema.optionalKey(Schema.String),
          rf_channel_width__gt: Schema.optionalKey(Schema.String),
          tx_power__n: Schema.optionalKey(Schema.String),
          tx_power__lte: Schema.optionalKey(Schema.String),
          tx_power__lt: Schema.optionalKey(Schema.String),
          tx_power__gte: Schema.optionalKey(Schema.String),
          tx_power__gt: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          module_id__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          parent_id__n: Schema.optionalKey(Schema.String),
          bridge_id__n: Schema.optionalKey(Schema.String),
          lag_id__n: Schema.optionalKey(Schema.String),
          speed__n: Schema.optionalKey(Schema.String),
          speed__lte: Schema.optionalKey(Schema.String),
          speed__lt: Schema.optionalKey(Schema.String),
          speed__gte: Schema.optionalKey(Schema.String),
          speed__gt: Schema.optionalKey(Schema.String),
          duplex__n: Schema.optionalKey(Schema.String),
          mac_address__n: Schema.optionalKey(Schema.String),
          mac_address__ic: Schema.optionalKey(Schema.String),
          mac_address__nic: Schema.optionalKey(Schema.String),
          mac_address__iew: Schema.optionalKey(Schema.String),
          mac_address__niew: Schema.optionalKey(Schema.String),
          mac_address__isw: Schema.optionalKey(Schema.String),
          mac_address__nisw: Schema.optionalKey(Schema.String),
          mac_address__ie: Schema.optionalKey(Schema.String),
          mac_address__nie: Schema.optionalKey(Schema.String),
          wwn__n: Schema.optionalKey(Schema.String),
          wwn__ic: Schema.optionalKey(Schema.String),
          wwn__nic: Schema.optionalKey(Schema.String),
          wwn__iew: Schema.optionalKey(Schema.String),
          wwn__niew: Schema.optionalKey(Schema.String),
          wwn__isw: Schema.optionalKey(Schema.String),
          wwn__nisw: Schema.optionalKey(Schema.String),
          wwn__ie: Schema.optionalKey(Schema.String),
          wwn__nie: Schema.optionalKey(Schema.String),
          vrf_id__n: Schema.optionalKey(Schema.String),
          vrf__n: Schema.optionalKey(Schema.String),
          vdc_id__n: Schema.optionalKey(Schema.String),
          vdc_identifier__n: Schema.optionalKey(Schema.String),
          vdc__n: Schema.optionalKey(Schema.String),
          l2vpn_id__n: Schema.optionalKey(Schema.String),
          l2vpn__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/interfaces/',
    sValidator('json', Schema.toStandardSchemaV1(WritableInterfaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/interfaces/',
    sValidator('json', Schema.toStandardSchemaV1(WritableInterfaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/interfaces/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/interfaces/',
    sValidator('json', Schema.toStandardSchemaV1(WritableInterfaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interfaces/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/interfaces/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableInterfaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/interfaces/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/interfaces/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableInterfaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interfaces/:id/trace/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-item-roles/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
          color__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/inventory-item-roles/',
    sValidator('json', Schema.toStandardSchemaV1(InventoryItemRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/inventory-item-roles/',
    sValidator('json', Schema.toStandardSchemaV1(InventoryItemRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/inventory-item-roles/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/inventory-item-roles/',
    sValidator('json', Schema.toStandardSchemaV1(InventoryItemRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-item-roles/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/inventory-item-roles/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InventoryItemRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/inventory-item-roles/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/inventory-item-roles/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InventoryItemRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-item-templates/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          part_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          role_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          component_type: Schema.optionalKey(Schema.String),
          component_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          part_id__n: Schema.optionalKey(Schema.String),
          part_id__ic: Schema.optionalKey(Schema.String),
          part_id__nic: Schema.optionalKey(Schema.String),
          part_id__iew: Schema.optionalKey(Schema.String),
          part_id__niew: Schema.optionalKey(Schema.String),
          part_id__isw: Schema.optionalKey(Schema.String),
          part_id__nisw: Schema.optionalKey(Schema.String),
          part_id__ie: Schema.optionalKey(Schema.String),
          part_id__nie: Schema.optionalKey(Schema.String),
          part_id__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          parent_id__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
          role_id__n: Schema.optionalKey(Schema.String),
          role__n: Schema.optionalKey(Schema.String),
          component_type__n: Schema.optionalKey(Schema.String),
          component_id__n: Schema.optionalKey(Schema.String),
          component_id__lte: Schema.optionalKey(Schema.String),
          component_id__lt: Schema.optionalKey(Schema.String),
          component_id__gte: Schema.optionalKey(Schema.String),
          component_id__gt: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/inventory-item-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableInventoryItemTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/inventory-item-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableInventoryItemTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/inventory-item-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/inventory-item-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableInventoryItemTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-item-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/inventory-item-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableInventoryItemTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/inventory-item-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/inventory-item-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableInventoryItemTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-items/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          part_id: Schema.optionalKey(Schema.String),
          asset_tag: Schema.optionalKey(Schema.String),
          discovered: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          role_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          component_type: Schema.optionalKey(Schema.String),
          component_id: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          part_id__n: Schema.optionalKey(Schema.String),
          part_id__ic: Schema.optionalKey(Schema.String),
          part_id__nic: Schema.optionalKey(Schema.String),
          part_id__iew: Schema.optionalKey(Schema.String),
          part_id__niew: Schema.optionalKey(Schema.String),
          part_id__isw: Schema.optionalKey(Schema.String),
          part_id__nisw: Schema.optionalKey(Schema.String),
          part_id__ie: Schema.optionalKey(Schema.String),
          part_id__nie: Schema.optionalKey(Schema.String),
          part_id__empty: Schema.optionalKey(Schema.String),
          asset_tag__n: Schema.optionalKey(Schema.String),
          asset_tag__ic: Schema.optionalKey(Schema.String),
          asset_tag__nic: Schema.optionalKey(Schema.String),
          asset_tag__iew: Schema.optionalKey(Schema.String),
          asset_tag__niew: Schema.optionalKey(Schema.String),
          asset_tag__isw: Schema.optionalKey(Schema.String),
          asset_tag__nisw: Schema.optionalKey(Schema.String),
          asset_tag__ie: Schema.optionalKey(Schema.String),
          asset_tag__nie: Schema.optionalKey(Schema.String),
          asset_tag__empty: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          parent_id__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
          role_id__n: Schema.optionalKey(Schema.String),
          role__n: Schema.optionalKey(Schema.String),
          component_type__n: Schema.optionalKey(Schema.String),
          component_id__n: Schema.optionalKey(Schema.String),
          component_id__lte: Schema.optionalKey(Schema.String),
          component_id__lt: Schema.optionalKey(Schema.String),
          component_id__gte: Schema.optionalKey(Schema.String),
          component_id__gt: Schema.optionalKey(Schema.String),
          serial__n: Schema.optionalKey(Schema.String),
          serial__ic: Schema.optionalKey(Schema.String),
          serial__nic: Schema.optionalKey(Schema.String),
          serial__iew: Schema.optionalKey(Schema.String),
          serial__niew: Schema.optionalKey(Schema.String),
          serial__isw: Schema.optionalKey(Schema.String),
          serial__nisw: Schema.optionalKey(Schema.String),
          serial__ie: Schema.optionalKey(Schema.String),
          serial__nie: Schema.optionalKey(Schema.String),
          serial__empty: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/inventory-items/',
    sValidator('json', Schema.toStandardSchemaV1(WritableInventoryItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/inventory-items/',
    sValidator('json', Schema.toStandardSchemaV1(WritableInventoryItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/inventory-items/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/inventory-items/',
    sValidator('json', Schema.toStandardSchemaV1(WritableInventoryItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-items/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/inventory-items/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableInventoryItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/inventory-items/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/inventory-items/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableInventoryItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/locations/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          contact_role: Schema.optionalKey(Schema.String),
          contact_group: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(Schema.String),
          parent: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          contact__n: Schema.optionalKey(Schema.String),
          contact_role__n: Schema.optionalKey(Schema.String),
          contact_group__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          parent_id__n: Schema.optionalKey(Schema.String),
          parent__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/locations/',
    sValidator('json', Schema.toStandardSchemaV1(WritableLocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/locations/',
    sValidator('json', Schema.toStandardSchemaV1(WritableLocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/locations/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/locations/',
    sValidator('json', Schema.toStandardSchemaV1(WritableLocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/locations/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/locations/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableLocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/locations/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/locations/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableLocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/manufacturers/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          contact_role: Schema.optionalKey(Schema.String),
          contact_group: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          contact__n: Schema.optionalKey(Schema.String),
          contact_role__n: Schema.optionalKey(Schema.String),
          contact_group__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/manufacturers/',
    sValidator('json', Schema.toStandardSchemaV1(ManufacturerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/manufacturers/',
    sValidator('json', Schema.toStandardSchemaV1(ManufacturerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/manufacturers/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/manufacturers/',
    sValidator('json', Schema.toStandardSchemaV1(ManufacturerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/manufacturers/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/manufacturers/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManufacturerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/manufacturers/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/manufacturers/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManufacturerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-bay-templates/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/module-bay-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleBayTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/module-bay-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleBayTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/module-bay-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/module-bay-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleBayTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-bay-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/module-bay-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleBayTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/module-bay-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/module-bay-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleBayTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-bays/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/module-bays/',
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleBaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/module-bays/',
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleBaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/module-bays/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/module-bays/',
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleBaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-bays/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/module-bays/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleBaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/module-bays/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/module-bays/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleBaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-types/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          part_number: Schema.optionalKey(Schema.String),
          weight: Schema.optionalKey(Schema.String),
          weight_unit: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          console_ports: Schema.optionalKey(Schema.String),
          console_server_ports: Schema.optionalKey(Schema.String),
          power_ports: Schema.optionalKey(Schema.String),
          power_outlets: Schema.optionalKey(Schema.String),
          interfaces: Schema.optionalKey(Schema.String),
          pass_through_ports: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          model__n: Schema.optionalKey(Schema.String),
          model__ic: Schema.optionalKey(Schema.String),
          model__nic: Schema.optionalKey(Schema.String),
          model__iew: Schema.optionalKey(Schema.String),
          model__niew: Schema.optionalKey(Schema.String),
          model__isw: Schema.optionalKey(Schema.String),
          model__nisw: Schema.optionalKey(Schema.String),
          model__ie: Schema.optionalKey(Schema.String),
          model__nie: Schema.optionalKey(Schema.String),
          model__empty: Schema.optionalKey(Schema.String),
          part_number__n: Schema.optionalKey(Schema.String),
          part_number__ic: Schema.optionalKey(Schema.String),
          part_number__nic: Schema.optionalKey(Schema.String),
          part_number__iew: Schema.optionalKey(Schema.String),
          part_number__niew: Schema.optionalKey(Schema.String),
          part_number__isw: Schema.optionalKey(Schema.String),
          part_number__nisw: Schema.optionalKey(Schema.String),
          part_number__ie: Schema.optionalKey(Schema.String),
          part_number__nie: Schema.optionalKey(Schema.String),
          part_number__empty: Schema.optionalKey(Schema.String),
          weight__n: Schema.optionalKey(Schema.String),
          weight__lte: Schema.optionalKey(Schema.String),
          weight__lt: Schema.optionalKey(Schema.String),
          weight__gte: Schema.optionalKey(Schema.String),
          weight__gt: Schema.optionalKey(Schema.String),
          weight_unit__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/module-types/',
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/module-types/',
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/module-types/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/module-types/',
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-types/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/module-types/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/module-types/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/module-types/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/modules/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          asset_tag: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          module_type_id: Schema.optionalKey(Schema.String),
          module_type: Schema.optionalKey(Schema.String),
          module_bay_id: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          asset_tag__n: Schema.optionalKey(Schema.String),
          asset_tag__ic: Schema.optionalKey(Schema.String),
          asset_tag__nic: Schema.optionalKey(Schema.String),
          asset_tag__iew: Schema.optionalKey(Schema.String),
          asset_tag__niew: Schema.optionalKey(Schema.String),
          asset_tag__isw: Schema.optionalKey(Schema.String),
          asset_tag__nisw: Schema.optionalKey(Schema.String),
          asset_tag__ie: Schema.optionalKey(Schema.String),
          asset_tag__nie: Schema.optionalKey(Schema.String),
          asset_tag__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
          module_type_id__n: Schema.optionalKey(Schema.String),
          module_type__n: Schema.optionalKey(Schema.String),
          module_bay_id__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          serial__n: Schema.optionalKey(Schema.String),
          serial__ic: Schema.optionalKey(Schema.String),
          serial__nic: Schema.optionalKey(Schema.String),
          serial__iew: Schema.optionalKey(Schema.String),
          serial__niew: Schema.optionalKey(Schema.String),
          serial__isw: Schema.optionalKey(Schema.String),
          serial__nisw: Schema.optionalKey(Schema.String),
          serial__ie: Schema.optionalKey(Schema.String),
          serial__nie: Schema.optionalKey(Schema.String),
          serial__empty: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/modules/',
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/modules/',
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/modules/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/modules/',
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/modules/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/modules/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/modules/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/modules/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableModuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/platforms/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          napalm_driver: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          napalm_driver__n: Schema.optionalKey(Schema.String),
          napalm_driver__ic: Schema.optionalKey(Schema.String),
          napalm_driver__nic: Schema.optionalKey(Schema.String),
          napalm_driver__iew: Schema.optionalKey(Schema.String),
          napalm_driver__niew: Schema.optionalKey(Schema.String),
          napalm_driver__isw: Schema.optionalKey(Schema.String),
          napalm_driver__nisw: Schema.optionalKey(Schema.String),
          napalm_driver__ie: Schema.optionalKey(Schema.String),
          napalm_driver__nie: Schema.optionalKey(Schema.String),
          napalm_driver__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/platforms/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePlatformSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/platforms/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePlatformSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/platforms/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/platforms/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePlatformSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/platforms/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/platforms/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritablePlatformSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/platforms/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/platforms/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritablePlatformSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-feeds/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          supply: Schema.optionalKey(Schema.String),
          phase: Schema.optionalKey(Schema.String),
          voltage: Schema.optionalKey(Schema.String),
          amperage: Schema.optionalKey(Schema.String),
          max_utilization: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          occupied: Schema.optionalKey(Schema.String),
          connected: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          power_panel_id: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          supply__n: Schema.optionalKey(Schema.String),
          phase__n: Schema.optionalKey(Schema.String),
          voltage__n: Schema.optionalKey(Schema.String),
          voltage__lte: Schema.optionalKey(Schema.String),
          voltage__lt: Schema.optionalKey(Schema.String),
          voltage__gte: Schema.optionalKey(Schema.String),
          voltage__gt: Schema.optionalKey(Schema.String),
          amperage__n: Schema.optionalKey(Schema.String),
          amperage__lte: Schema.optionalKey(Schema.String),
          amperage__lt: Schema.optionalKey(Schema.String),
          amperage__gte: Schema.optionalKey(Schema.String),
          amperage__gt: Schema.optionalKey(Schema.String),
          max_utilization__n: Schema.optionalKey(Schema.String),
          max_utilization__lte: Schema.optionalKey(Schema.String),
          max_utilization__lt: Schema.optionalKey(Schema.String),
          max_utilization__gte: Schema.optionalKey(Schema.String),
          max_utilization__gt: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          power_panel_id__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-feeds/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerFeedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-feeds/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerFeedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/power-feeds/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/power-feeds/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerFeedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-feeds/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-feeds/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerFeedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-feeds/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-feeds/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerFeedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-feeds/:id/trace/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlet-templates/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          feed_leg: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          moduletype_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          feed_leg__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          moduletype_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-outlet-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerOutletTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-outlet-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerOutletTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/power-outlet-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/power-outlet-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerOutletTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlet-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-outlet-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerOutletTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-outlet-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-outlet-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerOutletTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlets/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          feed_leg: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          module_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          occupied: Schema.optionalKey(Schema.String),
          connected: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          feed_leg__n: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          module_id__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-outlets/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerOutletSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-outlets/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerOutletSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/power-outlets/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/power-outlets/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerOutletSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlets/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-outlets/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerOutletSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-outlets/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-outlets/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerOutletSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlets/:id/trace/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-panels/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          contact_role: Schema.optionalKey(Schema.String),
          contact_group: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          contact__n: Schema.optionalKey(Schema.String),
          contact_role__n: Schema.optionalKey(Schema.String),
          contact_group__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-panels/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerPanelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-panels/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerPanelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/power-panels/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/power-panels/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerPanelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-panels/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-panels/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerPanelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-panels/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-panels/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerPanelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-port-templates/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          maximum_draw: Schema.optionalKey(Schema.String),
          allocated_draw: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          moduletype_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          maximum_draw__n: Schema.optionalKey(Schema.String),
          maximum_draw__lte: Schema.optionalKey(Schema.String),
          maximum_draw__lt: Schema.optionalKey(Schema.String),
          maximum_draw__gte: Schema.optionalKey(Schema.String),
          maximum_draw__gt: Schema.optionalKey(Schema.String),
          allocated_draw__n: Schema.optionalKey(Schema.String),
          allocated_draw__lte: Schema.optionalKey(Schema.String),
          allocated_draw__lt: Schema.optionalKey(Schema.String),
          allocated_draw__gte: Schema.optionalKey(Schema.String),
          allocated_draw__gt: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          moduletype_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-port-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-port-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/power-port-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/power-port-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-ports/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          maximum_draw: Schema.optionalKey(Schema.String),
          allocated_draw: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          module_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          occupied: Schema.optionalKey(Schema.String),
          connected: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          maximum_draw__n: Schema.optionalKey(Schema.String),
          maximum_draw__lte: Schema.optionalKey(Schema.String),
          maximum_draw__lt: Schema.optionalKey(Schema.String),
          maximum_draw__gte: Schema.optionalKey(Schema.String),
          maximum_draw__gt: Schema.optionalKey(Schema.String),
          allocated_draw__n: Schema.optionalKey(Schema.String),
          allocated_draw__lte: Schema.optionalKey(Schema.String),
          allocated_draw__lt: Schema.optionalKey(Schema.String),
          allocated_draw__gte: Schema.optionalKey(Schema.String),
          allocated_draw__gt: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          module_id__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-ports/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-ports/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/power-ports/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/power-ports/',
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritablePowerPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-ports/:id/trace/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-reservations/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          user_id__n: Schema.optionalKey(Schema.String),
          user__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/rack-reservations/',
    sValidator('json', Schema.toStandardSchemaV1(WritableRackReservationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/rack-reservations/',
    sValidator('json', Schema.toStandardSchemaV1(WritableRackReservationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/rack-reservations/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/rack-reservations/',
    sValidator('json', Schema.toStandardSchemaV1(WritableRackReservationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-reservations/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/rack-reservations/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableRackReservationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rack-reservations/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/rack-reservations/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableRackReservationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-roles/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
          color__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/rack-roles/',
    sValidator('json', Schema.toStandardSchemaV1(RackRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/rack-roles/',
    sValidator('json', Schema.toStandardSchemaV1(RackRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/rack-roles/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/rack-roles/',
    sValidator('json', Schema.toStandardSchemaV1(RackRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-roles/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/rack-roles/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RackRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rack-roles/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/rack-roles/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RackRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/racks/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          facility_id: Schema.optionalKey(Schema.String),
          asset_tag: Schema.optionalKey(Schema.String),
          u_height: Schema.optionalKey(Schema.String),
          desc_units: Schema.optionalKey(Schema.String),
          outer_width: Schema.optionalKey(Schema.String),
          outer_depth: Schema.optionalKey(Schema.String),
          outer_unit: Schema.optionalKey(Schema.String),
          mounting_depth: Schema.optionalKey(Schema.String),
          weight: Schema.optionalKey(Schema.String),
          max_weight: Schema.optionalKey(Schema.String),
          weight_unit: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          contact_role: Schema.optionalKey(Schema.String),
          contact_group: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          width: Schema.optionalKey(Schema.String),
          role_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          facility_id__n: Schema.optionalKey(Schema.String),
          facility_id__ic: Schema.optionalKey(Schema.String),
          facility_id__nic: Schema.optionalKey(Schema.String),
          facility_id__iew: Schema.optionalKey(Schema.String),
          facility_id__niew: Schema.optionalKey(Schema.String),
          facility_id__isw: Schema.optionalKey(Schema.String),
          facility_id__nisw: Schema.optionalKey(Schema.String),
          facility_id__ie: Schema.optionalKey(Schema.String),
          facility_id__nie: Schema.optionalKey(Schema.String),
          facility_id__empty: Schema.optionalKey(Schema.String),
          asset_tag__n: Schema.optionalKey(Schema.String),
          asset_tag__ic: Schema.optionalKey(Schema.String),
          asset_tag__nic: Schema.optionalKey(Schema.String),
          asset_tag__iew: Schema.optionalKey(Schema.String),
          asset_tag__niew: Schema.optionalKey(Schema.String),
          asset_tag__isw: Schema.optionalKey(Schema.String),
          asset_tag__nisw: Schema.optionalKey(Schema.String),
          asset_tag__ie: Schema.optionalKey(Schema.String),
          asset_tag__nie: Schema.optionalKey(Schema.String),
          asset_tag__empty: Schema.optionalKey(Schema.String),
          u_height__n: Schema.optionalKey(Schema.String),
          u_height__lte: Schema.optionalKey(Schema.String),
          u_height__lt: Schema.optionalKey(Schema.String),
          u_height__gte: Schema.optionalKey(Schema.String),
          u_height__gt: Schema.optionalKey(Schema.String),
          outer_width__n: Schema.optionalKey(Schema.String),
          outer_width__lte: Schema.optionalKey(Schema.String),
          outer_width__lt: Schema.optionalKey(Schema.String),
          outer_width__gte: Schema.optionalKey(Schema.String),
          outer_width__gt: Schema.optionalKey(Schema.String),
          outer_depth__n: Schema.optionalKey(Schema.String),
          outer_depth__lte: Schema.optionalKey(Schema.String),
          outer_depth__lt: Schema.optionalKey(Schema.String),
          outer_depth__gte: Schema.optionalKey(Schema.String),
          outer_depth__gt: Schema.optionalKey(Schema.String),
          outer_unit__n: Schema.optionalKey(Schema.String),
          mounting_depth__n: Schema.optionalKey(Schema.String),
          mounting_depth__lte: Schema.optionalKey(Schema.String),
          mounting_depth__lt: Schema.optionalKey(Schema.String),
          mounting_depth__gte: Schema.optionalKey(Schema.String),
          mounting_depth__gt: Schema.optionalKey(Schema.String),
          weight__n: Schema.optionalKey(Schema.String),
          weight__lte: Schema.optionalKey(Schema.String),
          weight__lt: Schema.optionalKey(Schema.String),
          weight__gte: Schema.optionalKey(Schema.String),
          weight__gt: Schema.optionalKey(Schema.String),
          max_weight__n: Schema.optionalKey(Schema.String),
          max_weight__lte: Schema.optionalKey(Schema.String),
          max_weight__lt: Schema.optionalKey(Schema.String),
          max_weight__gte: Schema.optionalKey(Schema.String),
          max_weight__gt: Schema.optionalKey(Schema.String),
          weight_unit__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          contact__n: Schema.optionalKey(Schema.String),
          contact_role__n: Schema.optionalKey(Schema.String),
          contact_group__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          width__n: Schema.optionalKey(Schema.String),
          role_id__n: Schema.optionalKey(Schema.String),
          role__n: Schema.optionalKey(Schema.String),
          serial__n: Schema.optionalKey(Schema.String),
          serial__ic: Schema.optionalKey(Schema.String),
          serial__nic: Schema.optionalKey(Schema.String),
          serial__iew: Schema.optionalKey(Schema.String),
          serial__niew: Schema.optionalKey(Schema.String),
          serial__isw: Schema.optionalKey(Schema.String),
          serial__nisw: Schema.optionalKey(Schema.String),
          serial__ie: Schema.optionalKey(Schema.String),
          serial__nie: Schema.optionalKey(Schema.String),
          serial__empty: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/racks/', sValidator('json', Schema.toStandardSchemaV1(WritableRackSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/dcim/racks/',
    sValidator('json', Schema.toStandardSchemaV1(WritableRackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/racks/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/racks/',
    sValidator('json', Schema.toStandardSchemaV1(WritableRackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/racks/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/racks/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableRackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/racks/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/racks/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableRackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/racks/:id/elevation/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          face: Schema.Literals(['front', 'rear']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('front')),
          ),
          render: Schema.Literals(['json', 'svg']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          unit_width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(220))),
          unit_height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(22))),
          legend_width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          margin_width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
          exclude: Schema.optionalKey(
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
          expand_devices: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          include_images: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-port-templates/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          positions: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          devicetype_id: Schema.optionalKey(Schema.String),
          moduletype_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
          color__empty: Schema.optionalKey(Schema.String),
          positions__n: Schema.optionalKey(Schema.String),
          positions__lte: Schema.optionalKey(Schema.String),
          positions__lt: Schema.optionalKey(Schema.String),
          positions__gte: Schema.optionalKey(Schema.String),
          positions__gt: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
          moduletype_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/rear-port-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableRearPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/rear-port-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableRearPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/rear-port-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/rear-port-templates/',
    sValidator('json', Schema.toStandardSchemaV1(WritableRearPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/rear-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableRearPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rear-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/rear-port-templates/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableRearPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-ports/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          positions: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          cable_end: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_chassis_id: Schema.optionalKey(Schema.String),
          virtual_chassis: Schema.optionalKey(Schema.String),
          module_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          occupied: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          label__n: Schema.optionalKey(Schema.String),
          label__ic: Schema.optionalKey(Schema.String),
          label__nic: Schema.optionalKey(Schema.String),
          label__iew: Schema.optionalKey(Schema.String),
          label__niew: Schema.optionalKey(Schema.String),
          label__isw: Schema.optionalKey(Schema.String),
          label__nisw: Schema.optionalKey(Schema.String),
          label__ie: Schema.optionalKey(Schema.String),
          label__nie: Schema.optionalKey(Schema.String),
          label__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
          color__empty: Schema.optionalKey(Schema.String),
          positions__n: Schema.optionalKey(Schema.String),
          positions__lte: Schema.optionalKey(Schema.String),
          positions__lt: Schema.optionalKey(Schema.String),
          positions__gte: Schema.optionalKey(Schema.String),
          positions__gt: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          cable_end__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          rack__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          virtual_chassis__n: Schema.optionalKey(Schema.String),
          module_id__n: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/rear-ports/',
    sValidator('json', Schema.toStandardSchemaV1(WritableRearPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/rear-ports/',
    sValidator('json', Schema.toStandardSchemaV1(WritableRearPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/rear-ports/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/rear-ports/',
    sValidator('json', Schema.toStandardSchemaV1(WritableRearPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/rear-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableRearPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rear-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/rear-ports/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableRearPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-ports/:id/paths/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/regions/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          contact_role: Schema.optionalKey(Schema.String),
          contact_group: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(Schema.String),
          parent: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          contact__n: Schema.optionalKey(Schema.String),
          contact_role__n: Schema.optionalKey(Schema.String),
          contact_group__n: Schema.optionalKey(Schema.String),
          parent_id__n: Schema.optionalKey(Schema.String),
          parent__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/regions/',
    sValidator('json', Schema.toStandardSchemaV1(WritableRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/regions/',
    sValidator('json', Schema.toStandardSchemaV1(WritableRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/regions/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/regions/',
    sValidator('json', Schema.toStandardSchemaV1(WritableRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/regions/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/regions/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/regions/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/regions/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/site-groups/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          contact_role: Schema.optionalKey(Schema.String),
          contact_group: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(Schema.String),
          parent: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          contact__n: Schema.optionalKey(Schema.String),
          contact_role__n: Schema.optionalKey(Schema.String),
          contact_group__n: Schema.optionalKey(Schema.String),
          parent_id__n: Schema.optionalKey(Schema.String),
          parent__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/site-groups/',
    sValidator('json', Schema.toStandardSchemaV1(WritableSiteGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/site-groups/',
    sValidator('json', Schema.toStandardSchemaV1(WritableSiteGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/site-groups/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/site-groups/',
    sValidator('json', Schema.toStandardSchemaV1(WritableSiteGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/site-groups/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/site-groups/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableSiteGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/site-groups/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/site-groups/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableSiteGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/sites/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          facility: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(Schema.String),
          longitude: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          contact_role: Schema.optionalKey(Schema.String),
          contact_group: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          group_id: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
          asn: Schema.optionalKey(Schema.String),
          asn_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          facility__n: Schema.optionalKey(Schema.String),
          facility__ic: Schema.optionalKey(Schema.String),
          facility__nic: Schema.optionalKey(Schema.String),
          facility__iew: Schema.optionalKey(Schema.String),
          facility__niew: Schema.optionalKey(Schema.String),
          facility__isw: Schema.optionalKey(Schema.String),
          facility__nisw: Schema.optionalKey(Schema.String),
          facility__ie: Schema.optionalKey(Schema.String),
          facility__nie: Schema.optionalKey(Schema.String),
          facility__empty: Schema.optionalKey(Schema.String),
          latitude__n: Schema.optionalKey(Schema.String),
          latitude__lte: Schema.optionalKey(Schema.String),
          latitude__lt: Schema.optionalKey(Schema.String),
          latitude__gte: Schema.optionalKey(Schema.String),
          latitude__gt: Schema.optionalKey(Schema.String),
          longitude__n: Schema.optionalKey(Schema.String),
          longitude__lte: Schema.optionalKey(Schema.String),
          longitude__lt: Schema.optionalKey(Schema.String),
          longitude__gte: Schema.optionalKey(Schema.String),
          longitude__gt: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          contact__n: Schema.optionalKey(Schema.String),
          contact_role__n: Schema.optionalKey(Schema.String),
          contact_group__n: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          group_id__n: Schema.optionalKey(Schema.String),
          group__n: Schema.optionalKey(Schema.String),
          asn__n: Schema.optionalKey(Schema.String),
          asn_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/sites/', sValidator('json', Schema.toStandardSchemaV1(WritableSiteSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/dcim/sites/',
    sValidator('json', Schema.toStandardSchemaV1(WritableSiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/sites/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/sites/',
    sValidator('json', Schema.toStandardSchemaV1(WritableSiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/sites/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/sites/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableSiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/sites/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/sites/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableSiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-chassis/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          master_id: Schema.optionalKey(Schema.String),
          master: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          domain__n: Schema.optionalKey(Schema.String),
          domain__ic: Schema.optionalKey(Schema.String),
          domain__nic: Schema.optionalKey(Schema.String),
          domain__iew: Schema.optionalKey(Schema.String),
          domain__niew: Schema.optionalKey(Schema.String),
          domain__isw: Schema.optionalKey(Schema.String),
          domain__nisw: Schema.optionalKey(Schema.String),
          domain__ie: Schema.optionalKey(Schema.String),
          domain__nie: Schema.optionalKey(Schema.String),
          domain__empty: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          master_id__n: Schema.optionalKey(Schema.String),
          master__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/virtual-chassis/',
    sValidator('json', Schema.toStandardSchemaV1(WritableVirtualChassisSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/virtual-chassis/',
    sValidator('json', Schema.toStandardSchemaV1(WritableVirtualChassisSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/virtual-chassis/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/virtual-chassis/',
    sValidator('json', Schema.toStandardSchemaV1(WritableVirtualChassisSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-chassis/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/virtual-chassis/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableVirtualChassisSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/virtual-chassis/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/virtual-chassis/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableVirtualChassisSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-device-contexts/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          has_primary_ip: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/virtual-device-contexts/',
    sValidator('json', Schema.toStandardSchemaV1(WritableVirtualDeviceContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/virtual-device-contexts/',
    sValidator('json', Schema.toStandardSchemaV1(WritableVirtualDeviceContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/virtual-device-contexts/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/virtual-device-contexts/',
    sValidator('json', Schema.toStandardSchemaV1(WritableVirtualDeviceContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-device-contexts/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/virtual-device-contexts/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableVirtualDeviceContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/virtual-device-contexts/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/virtual-device-contexts/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WritableVirtualDeviceContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
