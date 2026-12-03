import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        cable: Type.Optional(Type.String()),
        cable_end: Type.Optional(Type.String()),
        termination_type: Type.Optional(Type.String()),
        termination_id: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        cable__n: Type.Optional(Type.String()),
        cable_end__n: Type.Optional(Type.String()),
        termination_type__n: Type.Optional(Type.String()),
        termination_id__n: Type.Optional(Type.String()),
        termination_id__lte: Type.Optional(Type.String()),
        termination_id__lt: Type.Optional(Type.String()),
        termination_id__gte: Type.Optional(Type.String()),
        termination_id__gt: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/cable-terminations/', tbValidator('json', CableTerminationSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/cable-terminations/', tbValidator('json', CableTerminationSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/cable-terminations/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/cable-terminations/', tbValidator('json', CableTerminationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/cable-terminations/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/cable-terminations/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', CableTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/cable-terminations/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/cable-terminations/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', CableTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/cables/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        length: Type.Optional(Type.String()),
        length_unit: Type.Optional(Type.String()),
        tenant_group_id: Type.Optional(Type.String()),
        tenant_group: Type.Optional(Type.String()),
        tenant_id: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        termination_a_type: Type.Optional(Type.String()),
        termination_a_id: Type.Optional(Type.String()),
        termination_b_type: Type.Optional(Type.String()),
        termination_b_id: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        color: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        rack_id: Type.Optional(Type.String()),
        rack: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        location: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        label__n: Type.Optional(Type.String()),
        label__ic: Type.Optional(Type.String()),
        label__nic: Type.Optional(Type.String()),
        label__iew: Type.Optional(Type.String()),
        label__niew: Type.Optional(Type.String()),
        label__isw: Type.Optional(Type.String()),
        label__nisw: Type.Optional(Type.String()),
        label__ie: Type.Optional(Type.String()),
        label__nie: Type.Optional(Type.String()),
        label__empty: Type.Optional(Type.String()),
        length__n: Type.Optional(Type.String()),
        length__lte: Type.Optional(Type.String()),
        length__lt: Type.Optional(Type.String()),
        length__gte: Type.Optional(Type.String()),
        length__gt: Type.Optional(Type.String()),
        length_unit__n: Type.Optional(Type.String()),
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
        termination_a_type__n: Type.Optional(Type.String()),
        termination_a_id__n: Type.Optional(Type.String()),
        termination_a_id__lte: Type.Optional(Type.String()),
        termination_a_id__lt: Type.Optional(Type.String()),
        termination_a_id__gte: Type.Optional(Type.String()),
        termination_a_id__gt: Type.Optional(Type.String()),
        termination_b_type__n: Type.Optional(Type.String()),
        termination_b_id__n: Type.Optional(Type.String()),
        termination_b_id__lte: Type.Optional(Type.String()),
        termination_b_id__lt: Type.Optional(Type.String()),
        termination_b_id__gte: Type.Optional(Type.String()),
        termination_b_id__gt: Type.Optional(Type.String()),
        type__n: Type.Optional(Type.String()),
        status__n: Type.Optional(Type.String()),
        color__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/cables/', tbValidator('json', WritableCableSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/cables/', tbValidator('json', WritableCableSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/cables/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/cables/', tbValidator('json', WritableCableSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/cables/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/cables/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableCableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/cables/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/cables/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableCableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/connected-device/',
    tbValidator(
      'query',
      Type.Object({ peer_device: Type.String(), peer_interface: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-port-templates/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        devicetype_id: Type.Optional(Type.String()),
        moduletype_id: Type.Optional(Type.String()),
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
        type__n: Type.Optional(Type.String()),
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
        devicetype_id__n: Type.Optional(Type.String()),
        moduletype_id__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-port-templates/',
    tbValidator('json', WritableConsolePortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-port-templates/',
    tbValidator('json', WritableConsolePortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/console-port-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/console-port-templates/',
    tbValidator('json', WritableConsolePortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-port-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-port-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableConsolePortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-port-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/console-port-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableConsolePortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-ports/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        cable_end: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        location: Type.Optional(Type.String()),
        rack_id: Type.Optional(Type.String()),
        rack: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        virtual_chassis_id: Type.Optional(Type.String()),
        virtual_chassis: Type.Optional(Type.String()),
        module_id: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        cabled: Type.Optional(Type.String()),
        occupied: Type.Optional(Type.String()),
        connected: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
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
        label__n: Type.Optional(Type.String()),
        label__ic: Type.Optional(Type.String()),
        label__nic: Type.Optional(Type.String()),
        label__iew: Type.Optional(Type.String()),
        label__niew: Type.Optional(Type.String()),
        label__isw: Type.Optional(Type.String()),
        label__nisw: Type.Optional(Type.String()),
        label__ie: Type.Optional(Type.String()),
        label__nie: Type.Optional(Type.String()),
        label__empty: Type.Optional(Type.String()),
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
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        location_id__n: Type.Optional(Type.String()),
        location__n: Type.Optional(Type.String()),
        rack_id__n: Type.Optional(Type.String()),
        rack__n: Type.Optional(Type.String()),
        device_id__n: Type.Optional(Type.String()),
        device__n: Type.Optional(Type.String()),
        virtual_chassis_id__n: Type.Optional(Type.String()),
        virtual_chassis__n: Type.Optional(Type.String()),
        module_id__n: Type.Optional(Type.String()),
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
        type__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/console-ports/', tbValidator('json', WritableConsolePortSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/console-ports/', tbValidator('json', WritableConsolePortSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/console-ports/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/console-ports/', tbValidator('json', WritableConsolePortSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/console-ports/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-ports/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableConsolePortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-ports/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/console-ports/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableConsolePortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-ports/:id/trace/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-port-templates/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        devicetype_id: Type.Optional(Type.String()),
        moduletype_id: Type.Optional(Type.String()),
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
        type__n: Type.Optional(Type.String()),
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
        devicetype_id__n: Type.Optional(Type.String()),
        moduletype_id__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-server-port-templates/',
    tbValidator('json', WritableConsoleServerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-server-port-templates/',
    tbValidator('json', WritableConsoleServerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/console-server-port-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/console-server-port-templates/',
    tbValidator('json', WritableConsoleServerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-port-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-server-port-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableConsoleServerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-server-port-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/console-server-port-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableConsoleServerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-ports/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        cable_end: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        location: Type.Optional(Type.String()),
        rack_id: Type.Optional(Type.String()),
        rack: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        virtual_chassis_id: Type.Optional(Type.String()),
        virtual_chassis: Type.Optional(Type.String()),
        module_id: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        cabled: Type.Optional(Type.String()),
        occupied: Type.Optional(Type.String()),
        connected: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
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
        label__n: Type.Optional(Type.String()),
        label__ic: Type.Optional(Type.String()),
        label__nic: Type.Optional(Type.String()),
        label__iew: Type.Optional(Type.String()),
        label__niew: Type.Optional(Type.String()),
        label__isw: Type.Optional(Type.String()),
        label__nisw: Type.Optional(Type.String()),
        label__ie: Type.Optional(Type.String()),
        label__nie: Type.Optional(Type.String()),
        label__empty: Type.Optional(Type.String()),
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
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        location_id__n: Type.Optional(Type.String()),
        location__n: Type.Optional(Type.String()),
        rack_id__n: Type.Optional(Type.String()),
        rack__n: Type.Optional(Type.String()),
        device_id__n: Type.Optional(Type.String()),
        device__n: Type.Optional(Type.String()),
        virtual_chassis_id__n: Type.Optional(Type.String()),
        virtual_chassis__n: Type.Optional(Type.String()),
        module_id__n: Type.Optional(Type.String()),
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
        type__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-server-ports/',
    tbValidator('json', WritableConsoleServerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-server-ports/',
    tbValidator('json', WritableConsoleServerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/console-server-ports/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/console-server-ports/',
    tbValidator('json', WritableConsoleServerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-ports/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-server-ports/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableConsoleServerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-server-ports/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/console-server-ports/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableConsoleServerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-ports/:id/trace/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bay-templates/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        devicetype_id: Type.Optional(Type.String()),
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
        devicetype_id__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-bay-templates/',
    tbValidator('json', WritableDeviceBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/device-bay-templates/',
    tbValidator('json', WritableDeviceBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/device-bay-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/device-bay-templates/',
    tbValidator('json', WritableDeviceBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bay-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-bay-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableDeviceBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-bay-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/device-bay-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableDeviceBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bays/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        location: Type.Optional(Type.String()),
        rack_id: Type.Optional(Type.String()),
        rack: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        virtual_chassis_id: Type.Optional(Type.String()),
        virtual_chassis: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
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
        label__n: Type.Optional(Type.String()),
        label__ic: Type.Optional(Type.String()),
        label__nic: Type.Optional(Type.String()),
        label__iew: Type.Optional(Type.String()),
        label__niew: Type.Optional(Type.String()),
        label__isw: Type.Optional(Type.String()),
        label__nisw: Type.Optional(Type.String()),
        label__ie: Type.Optional(Type.String()),
        label__nie: Type.Optional(Type.String()),
        label__empty: Type.Optional(Type.String()),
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
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        location_id__n: Type.Optional(Type.String()),
        location__n: Type.Optional(Type.String()),
        rack_id__n: Type.Optional(Type.String()),
        rack__n: Type.Optional(Type.String()),
        device_id__n: Type.Optional(Type.String()),
        device__n: Type.Optional(Type.String()),
        virtual_chassis_id__n: Type.Optional(Type.String()),
        virtual_chassis__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/device-bays/', tbValidator('json', WritableDeviceBaySchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/device-bays/', tbValidator('json', WritableDeviceBaySchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/device-bays/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/device-bays/', tbValidator('json', WritableDeviceBaySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/device-bays/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-bays/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableDeviceBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-bays/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/device-bays/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableDeviceBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-roles/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        color: Type.Optional(Type.String()),
        vm_role: Type.Optional(Type.String()),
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
        color__n: Type.Optional(Type.String()),
        color__ic: Type.Optional(Type.String()),
        color__nic: Type.Optional(Type.String()),
        color__iew: Type.Optional(Type.String()),
        color__niew: Type.Optional(Type.String()),
        color__isw: Type.Optional(Type.String()),
        color__nisw: Type.Optional(Type.String()),
        color__ie: Type.Optional(Type.String()),
        color__nie: Type.Optional(Type.String()),
        color__empty: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/device-roles/', tbValidator('json', DeviceRoleSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/device-roles/', tbValidator('json', DeviceRoleSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/device-roles/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/device-roles/', tbValidator('json', DeviceRoleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/device-roles/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-roles/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', DeviceRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-roles/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/device-roles/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', DeviceRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-types/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        part_number: Type.Optional(Type.String()),
        u_height: Type.Optional(Type.String()),
        is_full_depth: Type.Optional(Type.String()),
        subdevice_role: Type.Optional(Type.String()),
        airflow: Type.Optional(Type.String()),
        weight: Type.Optional(Type.String()),
        weight_unit: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        manufacturer_id: Type.Optional(Type.String()),
        manufacturer: Type.Optional(Type.String()),
        has_front_image: Type.Optional(Type.String()),
        has_rear_image: Type.Optional(Type.String()),
        console_ports: Type.Optional(Type.String()),
        console_server_ports: Type.Optional(Type.String()),
        power_ports: Type.Optional(Type.String()),
        power_outlets: Type.Optional(Type.String()),
        interfaces: Type.Optional(Type.String()),
        pass_through_ports: Type.Optional(Type.String()),
        module_bays: Type.Optional(Type.String()),
        device_bays: Type.Optional(Type.String()),
        inventory_items: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        model__n: Type.Optional(Type.String()),
        model__ic: Type.Optional(Type.String()),
        model__nic: Type.Optional(Type.String()),
        model__iew: Type.Optional(Type.String()),
        model__niew: Type.Optional(Type.String()),
        model__isw: Type.Optional(Type.String()),
        model__nisw: Type.Optional(Type.String()),
        model__ie: Type.Optional(Type.String()),
        model__nie: Type.Optional(Type.String()),
        model__empty: Type.Optional(Type.String()),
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
        part_number__n: Type.Optional(Type.String()),
        part_number__ic: Type.Optional(Type.String()),
        part_number__nic: Type.Optional(Type.String()),
        part_number__iew: Type.Optional(Type.String()),
        part_number__niew: Type.Optional(Type.String()),
        part_number__isw: Type.Optional(Type.String()),
        part_number__nisw: Type.Optional(Type.String()),
        part_number__ie: Type.Optional(Type.String()),
        part_number__nie: Type.Optional(Type.String()),
        part_number__empty: Type.Optional(Type.String()),
        u_height__n: Type.Optional(Type.String()),
        u_height__lte: Type.Optional(Type.String()),
        u_height__lt: Type.Optional(Type.String()),
        u_height__gte: Type.Optional(Type.String()),
        u_height__gt: Type.Optional(Type.String()),
        subdevice_role__n: Type.Optional(Type.String()),
        airflow__n: Type.Optional(Type.String()),
        weight__n: Type.Optional(Type.String()),
        weight__lte: Type.Optional(Type.String()),
        weight__lt: Type.Optional(Type.String()),
        weight__gte: Type.Optional(Type.String()),
        weight__gt: Type.Optional(Type.String()),
        weight_unit__n: Type.Optional(Type.String()),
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
        manufacturer_id__n: Type.Optional(Type.String()),
        manufacturer__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/device-types/', tbValidator('json', WritableDeviceTypeSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/device-types/', tbValidator('json', WritableDeviceTypeSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/device-types/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/device-types/', tbValidator('json', WritableDeviceTypeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/device-types/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-types/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableDeviceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-types/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/device-types/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableDeviceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/devices/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        asset_tag: Type.Optional(Type.String()),
        face: Type.Optional(Type.String()),
        position: Type.Optional(Type.String()),
        airflow: Type.Optional(Type.String()),
        vc_position: Type.Optional(Type.String()),
        vc_priority: Type.Optional(Type.String()),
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
        local_context_data: Type.Optional(Type.String()),
        manufacturer_id: Type.Optional(Type.String()),
        manufacturer: Type.Optional(Type.String()),
        device_type: Type.Optional(Type.String()),
        device_type_id: Type.Optional(Type.String()),
        role_id: Type.Optional(Type.String()),
        role: Type.Optional(Type.String()),
        parent_device_id: Type.Optional(Type.String()),
        platform_id: Type.Optional(Type.String()),
        platform: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        rack_id: Type.Optional(Type.String()),
        cluster_id: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        is_full_depth: Type.Optional(Type.String()),
        mac_address: Type.Optional(Type.String()),
        serial: Type.Optional(Type.String()),
        has_primary_ip: Type.Optional(Type.String()),
        virtual_chassis_id: Type.Optional(Type.String()),
        virtual_chassis_member: Type.Optional(Type.String()),
        console_ports: Type.Optional(Type.String()),
        console_server_ports: Type.Optional(Type.String()),
        power_ports: Type.Optional(Type.String()),
        power_outlets: Type.Optional(Type.String()),
        interfaces: Type.Optional(Type.String()),
        pass_through_ports: Type.Optional(Type.String()),
        module_bays: Type.Optional(Type.String()),
        device_bays: Type.Optional(Type.String()),
        primary_ip4_id: Type.Optional(Type.String()),
        primary_ip6_id: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        asset_tag__n: Type.Optional(Type.String()),
        asset_tag__ic: Type.Optional(Type.String()),
        asset_tag__nic: Type.Optional(Type.String()),
        asset_tag__iew: Type.Optional(Type.String()),
        asset_tag__niew: Type.Optional(Type.String()),
        asset_tag__isw: Type.Optional(Type.String()),
        asset_tag__nisw: Type.Optional(Type.String()),
        asset_tag__ie: Type.Optional(Type.String()),
        asset_tag__nie: Type.Optional(Type.String()),
        asset_tag__empty: Type.Optional(Type.String()),
        face__n: Type.Optional(Type.String()),
        position__n: Type.Optional(Type.String()),
        position__lte: Type.Optional(Type.String()),
        position__lt: Type.Optional(Type.String()),
        position__gte: Type.Optional(Type.String()),
        position__gt: Type.Optional(Type.String()),
        airflow__n: Type.Optional(Type.String()),
        vc_position__n: Type.Optional(Type.String()),
        vc_position__lte: Type.Optional(Type.String()),
        vc_position__lt: Type.Optional(Type.String()),
        vc_position__gte: Type.Optional(Type.String()),
        vc_position__gt: Type.Optional(Type.String()),
        vc_priority__n: Type.Optional(Type.String()),
        vc_priority__lte: Type.Optional(Type.String()),
        vc_priority__lt: Type.Optional(Type.String()),
        vc_priority__gte: Type.Optional(Type.String()),
        vc_priority__gt: Type.Optional(Type.String()),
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
        manufacturer_id__n: Type.Optional(Type.String()),
        manufacturer__n: Type.Optional(Type.String()),
        device_type__n: Type.Optional(Type.String()),
        device_type_id__n: Type.Optional(Type.String()),
        role_id__n: Type.Optional(Type.String()),
        role__n: Type.Optional(Type.String()),
        parent_device_id__n: Type.Optional(Type.String()),
        platform_id__n: Type.Optional(Type.String()),
        platform__n: Type.Optional(Type.String()),
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        location_id__n: Type.Optional(Type.String()),
        rack_id__n: Type.Optional(Type.String()),
        cluster_id__n: Type.Optional(Type.String()),
        model__n: Type.Optional(Type.String()),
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
        status__n: Type.Optional(Type.String()),
        mac_address__n: Type.Optional(Type.String()),
        mac_address__ic: Type.Optional(Type.String()),
        mac_address__nic: Type.Optional(Type.String()),
        mac_address__iew: Type.Optional(Type.String()),
        mac_address__niew: Type.Optional(Type.String()),
        mac_address__isw: Type.Optional(Type.String()),
        mac_address__nisw: Type.Optional(Type.String()),
        mac_address__ie: Type.Optional(Type.String()),
        mac_address__nie: Type.Optional(Type.String()),
        serial__n: Type.Optional(Type.String()),
        serial__ic: Type.Optional(Type.String()),
        serial__nic: Type.Optional(Type.String()),
        serial__iew: Type.Optional(Type.String()),
        serial__niew: Type.Optional(Type.String()),
        serial__isw: Type.Optional(Type.String()),
        serial__nisw: Type.Optional(Type.String()),
        serial__ie: Type.Optional(Type.String()),
        serial__nie: Type.Optional(Type.String()),
        serial__empty: Type.Optional(Type.String()),
        virtual_chassis_id__n: Type.Optional(Type.String()),
        primary_ip4_id__n: Type.Optional(Type.String()),
        primary_ip6_id__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/devices/', tbValidator('json', WritableDeviceWithConfigContextSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/devices/', tbValidator('json', WritableDeviceWithConfigContextSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/devices/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/devices/', tbValidator('json', WritableDeviceWithConfigContextSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/devices/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/devices/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableDeviceWithConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/devices/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/devices/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableDeviceWithConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/devices/:id/napalm/',
    tbValidator(
      'param',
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
    tbValidator('query', Type.Object({ method: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-port-templates/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        color: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        devicetype_id: Type.Optional(Type.String()),
        moduletype_id: Type.Optional(Type.String()),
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
        type__n: Type.Optional(Type.String()),
        color__n: Type.Optional(Type.String()),
        color__ic: Type.Optional(Type.String()),
        color__nic: Type.Optional(Type.String()),
        color__iew: Type.Optional(Type.String()),
        color__niew: Type.Optional(Type.String()),
        color__isw: Type.Optional(Type.String()),
        color__nisw: Type.Optional(Type.String()),
        color__ie: Type.Optional(Type.String()),
        color__nie: Type.Optional(Type.String()),
        color__empty: Type.Optional(Type.String()),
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
        devicetype_id__n: Type.Optional(Type.String()),
        moduletype_id__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/front-port-templates/',
    tbValidator('json', WritableFrontPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/front-port-templates/',
    tbValidator('json', WritableFrontPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/front-port-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/front-port-templates/',
    tbValidator('json', WritableFrontPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-port-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/front-port-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableFrontPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/front-port-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/front-port-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableFrontPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-ports/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        color: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        cable_end: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        location: Type.Optional(Type.String()),
        rack_id: Type.Optional(Type.String()),
        rack: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        virtual_chassis_id: Type.Optional(Type.String()),
        virtual_chassis: Type.Optional(Type.String()),
        module_id: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        cabled: Type.Optional(Type.String()),
        occupied: Type.Optional(Type.String()),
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
        label__n: Type.Optional(Type.String()),
        label__ic: Type.Optional(Type.String()),
        label__nic: Type.Optional(Type.String()),
        label__iew: Type.Optional(Type.String()),
        label__niew: Type.Optional(Type.String()),
        label__isw: Type.Optional(Type.String()),
        label__nisw: Type.Optional(Type.String()),
        label__ie: Type.Optional(Type.String()),
        label__nie: Type.Optional(Type.String()),
        label__empty: Type.Optional(Type.String()),
        type__n: Type.Optional(Type.String()),
        color__n: Type.Optional(Type.String()),
        color__ic: Type.Optional(Type.String()),
        color__nic: Type.Optional(Type.String()),
        color__iew: Type.Optional(Type.String()),
        color__niew: Type.Optional(Type.String()),
        color__isw: Type.Optional(Type.String()),
        color__nisw: Type.Optional(Type.String()),
        color__ie: Type.Optional(Type.String()),
        color__nie: Type.Optional(Type.String()),
        color__empty: Type.Optional(Type.String()),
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
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        location_id__n: Type.Optional(Type.String()),
        location__n: Type.Optional(Type.String()),
        rack_id__n: Type.Optional(Type.String()),
        rack__n: Type.Optional(Type.String()),
        device_id__n: Type.Optional(Type.String()),
        device__n: Type.Optional(Type.String()),
        virtual_chassis_id__n: Type.Optional(Type.String()),
        virtual_chassis__n: Type.Optional(Type.String()),
        module_id__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/front-ports/', tbValidator('json', WritableFrontPortSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/front-ports/', tbValidator('json', WritableFrontPortSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/front-ports/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/front-ports/', tbValidator('json', WritableFrontPortSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/front-ports/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/front-ports/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableFrontPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/front-ports/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/front-ports/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableFrontPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-ports/:id/paths/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interface-templates/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        mgmt_only: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        devicetype_id: Type.Optional(Type.String()),
        moduletype_id: Type.Optional(Type.String()),
        poe_mode: Type.Optional(Type.String()),
        poe_type: Type.Optional(Type.String()),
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
        type__n: Type.Optional(Type.String()),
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
        devicetype_id__n: Type.Optional(Type.String()),
        moduletype_id__n: Type.Optional(Type.String()),
        poe_mode__n: Type.Optional(Type.String()),
        poe_type__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/interface-templates/',
    tbValidator('json', WritableInterfaceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/interface-templates/',
    tbValidator('json', WritableInterfaceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/interface-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/interface-templates/',
    tbValidator('json', WritableInterfaceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interface-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/interface-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableInterfaceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/interface-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/interface-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableInterfaceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interfaces/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        enabled: Type.Optional(Type.String()),
        mtu: Type.Optional(Type.String()),
        mgmt_only: Type.Optional(Type.String()),
        poe_mode: Type.Optional(Type.String()),
        poe_type: Type.Optional(Type.String()),
        mode: Type.Optional(Type.String()),
        rf_role: Type.Optional(Type.String()),
        rf_channel: Type.Optional(Type.String()),
        rf_channel_frequency: Type.Optional(Type.String()),
        rf_channel_width: Type.Optional(Type.String()),
        tx_power: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        cable_end: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        location: Type.Optional(Type.String()),
        rack_id: Type.Optional(Type.String()),
        rack: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        virtual_chassis_id: Type.Optional(Type.String()),
        virtual_chassis: Type.Optional(Type.String()),
        module_id: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        cabled: Type.Optional(Type.String()),
        occupied: Type.Optional(Type.String()),
        connected: Type.Optional(Type.String()),
        kind: Type.Optional(Type.String()),
        parent_id: Type.Optional(Type.String()),
        bridge_id: Type.Optional(Type.String()),
        lag_id: Type.Optional(Type.String()),
        speed: Type.Optional(Type.String()),
        duplex: Type.Optional(Type.String()),
        mac_address: Type.Optional(Type.String()),
        wwn: Type.Optional(Type.String()),
        vlan_id: Type.Optional(Type.String()),
        vlan: Type.Optional(Type.String()),
        vrf_id: Type.Optional(Type.String()),
        vrf: Type.Optional(Type.String()),
        vdc_id: Type.Optional(Type.String()),
        vdc_identifier: Type.Optional(Type.String()),
        vdc: Type.Optional(Type.String()),
        l2vpn_id: Type.Optional(Type.String()),
        l2vpn: Type.Optional(Type.String()),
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
        label__n: Type.Optional(Type.String()),
        label__ic: Type.Optional(Type.String()),
        label__nic: Type.Optional(Type.String()),
        label__iew: Type.Optional(Type.String()),
        label__niew: Type.Optional(Type.String()),
        label__isw: Type.Optional(Type.String()),
        label__nisw: Type.Optional(Type.String()),
        label__ie: Type.Optional(Type.String()),
        label__nie: Type.Optional(Type.String()),
        label__empty: Type.Optional(Type.String()),
        type__n: Type.Optional(Type.String()),
        mtu__n: Type.Optional(Type.String()),
        mtu__lte: Type.Optional(Type.String()),
        mtu__lt: Type.Optional(Type.String()),
        mtu__gte: Type.Optional(Type.String()),
        mtu__gt: Type.Optional(Type.String()),
        poe_mode__n: Type.Optional(Type.String()),
        poe_type__n: Type.Optional(Type.String()),
        mode__n: Type.Optional(Type.String()),
        rf_role__n: Type.Optional(Type.String()),
        rf_channel__n: Type.Optional(Type.String()),
        rf_channel_frequency__n: Type.Optional(Type.String()),
        rf_channel_frequency__lte: Type.Optional(Type.String()),
        rf_channel_frequency__lt: Type.Optional(Type.String()),
        rf_channel_frequency__gte: Type.Optional(Type.String()),
        rf_channel_frequency__gt: Type.Optional(Type.String()),
        rf_channel_width__n: Type.Optional(Type.String()),
        rf_channel_width__lte: Type.Optional(Type.String()),
        rf_channel_width__lt: Type.Optional(Type.String()),
        rf_channel_width__gte: Type.Optional(Type.String()),
        rf_channel_width__gt: Type.Optional(Type.String()),
        tx_power__n: Type.Optional(Type.String()),
        tx_power__lte: Type.Optional(Type.String()),
        tx_power__lt: Type.Optional(Type.String()),
        tx_power__gte: Type.Optional(Type.String()),
        tx_power__gt: Type.Optional(Type.String()),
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
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        location_id__n: Type.Optional(Type.String()),
        location__n: Type.Optional(Type.String()),
        rack_id__n: Type.Optional(Type.String()),
        rack__n: Type.Optional(Type.String()),
        virtual_chassis_id__n: Type.Optional(Type.String()),
        virtual_chassis__n: Type.Optional(Type.String()),
        module_id__n: Type.Optional(Type.String()),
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
        parent_id__n: Type.Optional(Type.String()),
        bridge_id__n: Type.Optional(Type.String()),
        lag_id__n: Type.Optional(Type.String()),
        speed__n: Type.Optional(Type.String()),
        speed__lte: Type.Optional(Type.String()),
        speed__lt: Type.Optional(Type.String()),
        speed__gte: Type.Optional(Type.String()),
        speed__gt: Type.Optional(Type.String()),
        duplex__n: Type.Optional(Type.String()),
        mac_address__n: Type.Optional(Type.String()),
        mac_address__ic: Type.Optional(Type.String()),
        mac_address__nic: Type.Optional(Type.String()),
        mac_address__iew: Type.Optional(Type.String()),
        mac_address__niew: Type.Optional(Type.String()),
        mac_address__isw: Type.Optional(Type.String()),
        mac_address__nisw: Type.Optional(Type.String()),
        mac_address__ie: Type.Optional(Type.String()),
        mac_address__nie: Type.Optional(Type.String()),
        wwn__n: Type.Optional(Type.String()),
        wwn__ic: Type.Optional(Type.String()),
        wwn__nic: Type.Optional(Type.String()),
        wwn__iew: Type.Optional(Type.String()),
        wwn__niew: Type.Optional(Type.String()),
        wwn__isw: Type.Optional(Type.String()),
        wwn__nisw: Type.Optional(Type.String()),
        wwn__ie: Type.Optional(Type.String()),
        wwn__nie: Type.Optional(Type.String()),
        vrf_id__n: Type.Optional(Type.String()),
        vrf__n: Type.Optional(Type.String()),
        vdc_id__n: Type.Optional(Type.String()),
        vdc_identifier__n: Type.Optional(Type.String()),
        vdc__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/interfaces/', tbValidator('json', WritableInterfaceSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/interfaces/', tbValidator('json', WritableInterfaceSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/interfaces/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/interfaces/', tbValidator('json', WritableInterfaceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/interfaces/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/interfaces/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableInterfaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/interfaces/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/interfaces/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableInterfaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interfaces/:id/trace/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-item-roles/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        color: Type.Optional(Type.String()),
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
        color__n: Type.Optional(Type.String()),
        color__ic: Type.Optional(Type.String()),
        color__nic: Type.Optional(Type.String()),
        color__iew: Type.Optional(Type.String()),
        color__niew: Type.Optional(Type.String()),
        color__isw: Type.Optional(Type.String()),
        color__nisw: Type.Optional(Type.String()),
        color__ie: Type.Optional(Type.String()),
        color__nie: Type.Optional(Type.String()),
        color__empty: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/inventory-item-roles/', tbValidator('json', InventoryItemRoleSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/inventory-item-roles/', tbValidator('json', InventoryItemRoleSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/inventory-item-roles/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/inventory-item-roles/', tbValidator('json', InventoryItemRoleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/inventory-item-roles/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/inventory-item-roles/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', InventoryItemRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/inventory-item-roles/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/inventory-item-roles/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', InventoryItemRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-item-templates/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        part_id: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        devicetype_id: Type.Optional(Type.String()),
        parent_id: Type.Optional(Type.String()),
        manufacturer_id: Type.Optional(Type.String()),
        manufacturer: Type.Optional(Type.String()),
        role_id: Type.Optional(Type.String()),
        role: Type.Optional(Type.String()),
        component_type: Type.Optional(Type.String()),
        component_id: Type.Optional(Type.String()),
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
        label__n: Type.Optional(Type.String()),
        label__ic: Type.Optional(Type.String()),
        label__nic: Type.Optional(Type.String()),
        label__iew: Type.Optional(Type.String()),
        label__niew: Type.Optional(Type.String()),
        label__isw: Type.Optional(Type.String()),
        label__nisw: Type.Optional(Type.String()),
        label__ie: Type.Optional(Type.String()),
        label__nie: Type.Optional(Type.String()),
        label__empty: Type.Optional(Type.String()),
        part_id__n: Type.Optional(Type.String()),
        part_id__ic: Type.Optional(Type.String()),
        part_id__nic: Type.Optional(Type.String()),
        part_id__iew: Type.Optional(Type.String()),
        part_id__niew: Type.Optional(Type.String()),
        part_id__isw: Type.Optional(Type.String()),
        part_id__nisw: Type.Optional(Type.String()),
        part_id__ie: Type.Optional(Type.String()),
        part_id__nie: Type.Optional(Type.String()),
        part_id__empty: Type.Optional(Type.String()),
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
        devicetype_id__n: Type.Optional(Type.String()),
        parent_id__n: Type.Optional(Type.String()),
        manufacturer_id__n: Type.Optional(Type.String()),
        manufacturer__n: Type.Optional(Type.String()),
        role_id__n: Type.Optional(Type.String()),
        role__n: Type.Optional(Type.String()),
        component_type__n: Type.Optional(Type.String()),
        component_id__n: Type.Optional(Type.String()),
        component_id__lte: Type.Optional(Type.String()),
        component_id__lt: Type.Optional(Type.String()),
        component_id__gte: Type.Optional(Type.String()),
        component_id__gt: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/inventory-item-templates/',
    tbValidator('json', WritableInventoryItemTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/inventory-item-templates/',
    tbValidator('json', WritableInventoryItemTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/inventory-item-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/inventory-item-templates/',
    tbValidator('json', WritableInventoryItemTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-item-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/inventory-item-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableInventoryItemTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/inventory-item-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/inventory-item-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableInventoryItemTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-items/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        part_id: Type.Optional(Type.String()),
        asset_tag: Type.Optional(Type.String()),
        discovered: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        location: Type.Optional(Type.String()),
        rack_id: Type.Optional(Type.String()),
        rack: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        virtual_chassis_id: Type.Optional(Type.String()),
        virtual_chassis: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        parent_id: Type.Optional(Type.String()),
        manufacturer_id: Type.Optional(Type.String()),
        manufacturer: Type.Optional(Type.String()),
        role_id: Type.Optional(Type.String()),
        role: Type.Optional(Type.String()),
        component_type: Type.Optional(Type.String()),
        component_id: Type.Optional(Type.String()),
        serial: Type.Optional(Type.String()),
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
        label__n: Type.Optional(Type.String()),
        label__ic: Type.Optional(Type.String()),
        label__nic: Type.Optional(Type.String()),
        label__iew: Type.Optional(Type.String()),
        label__niew: Type.Optional(Type.String()),
        label__isw: Type.Optional(Type.String()),
        label__nisw: Type.Optional(Type.String()),
        label__ie: Type.Optional(Type.String()),
        label__nie: Type.Optional(Type.String()),
        label__empty: Type.Optional(Type.String()),
        part_id__n: Type.Optional(Type.String()),
        part_id__ic: Type.Optional(Type.String()),
        part_id__nic: Type.Optional(Type.String()),
        part_id__iew: Type.Optional(Type.String()),
        part_id__niew: Type.Optional(Type.String()),
        part_id__isw: Type.Optional(Type.String()),
        part_id__nisw: Type.Optional(Type.String()),
        part_id__ie: Type.Optional(Type.String()),
        part_id__nie: Type.Optional(Type.String()),
        part_id__empty: Type.Optional(Type.String()),
        asset_tag__n: Type.Optional(Type.String()),
        asset_tag__ic: Type.Optional(Type.String()),
        asset_tag__nic: Type.Optional(Type.String()),
        asset_tag__iew: Type.Optional(Type.String()),
        asset_tag__niew: Type.Optional(Type.String()),
        asset_tag__isw: Type.Optional(Type.String()),
        asset_tag__nisw: Type.Optional(Type.String()),
        asset_tag__ie: Type.Optional(Type.String()),
        asset_tag__nie: Type.Optional(Type.String()),
        asset_tag__empty: Type.Optional(Type.String()),
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        location_id__n: Type.Optional(Type.String()),
        location__n: Type.Optional(Type.String()),
        rack_id__n: Type.Optional(Type.String()),
        rack__n: Type.Optional(Type.String()),
        device_id__n: Type.Optional(Type.String()),
        device__n: Type.Optional(Type.String()),
        virtual_chassis_id__n: Type.Optional(Type.String()),
        virtual_chassis__n: Type.Optional(Type.String()),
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
        parent_id__n: Type.Optional(Type.String()),
        manufacturer_id__n: Type.Optional(Type.String()),
        manufacturer__n: Type.Optional(Type.String()),
        role_id__n: Type.Optional(Type.String()),
        role__n: Type.Optional(Type.String()),
        component_type__n: Type.Optional(Type.String()),
        component_id__n: Type.Optional(Type.String()),
        component_id__lte: Type.Optional(Type.String()),
        component_id__lt: Type.Optional(Type.String()),
        component_id__gte: Type.Optional(Type.String()),
        component_id__gt: Type.Optional(Type.String()),
        serial__n: Type.Optional(Type.String()),
        serial__ic: Type.Optional(Type.String()),
        serial__nic: Type.Optional(Type.String()),
        serial__iew: Type.Optional(Type.String()),
        serial__niew: Type.Optional(Type.String()),
        serial__isw: Type.Optional(Type.String()),
        serial__nisw: Type.Optional(Type.String()),
        serial__ie: Type.Optional(Type.String()),
        serial__nie: Type.Optional(Type.String()),
        serial__empty: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/inventory-items/', tbValidator('json', WritableInventoryItemSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/inventory-items/', tbValidator('json', WritableInventoryItemSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/inventory-items/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/inventory-items/', tbValidator('json', WritableInventoryItemSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/inventory-items/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/inventory-items/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableInventoryItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/inventory-items/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/inventory-items/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableInventoryItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/locations/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        tenant_group_id: Type.Optional(Type.String()),
        tenant_group: Type.Optional(Type.String()),
        tenant_id: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        contact: Type.Optional(Type.String()),
        contact_role: Type.Optional(Type.String()),
        contact_group: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        parent_id: Type.Optional(Type.String()),
        parent: Type.Optional(Type.String()),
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
        status__n: Type.Optional(Type.String()),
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
        contact__n: Type.Optional(Type.String()),
        contact_role__n: Type.Optional(Type.String()),
        contact_group__n: Type.Optional(Type.String()),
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
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        parent_id__n: Type.Optional(Type.String()),
        parent__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/locations/', tbValidator('json', WritableLocationSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/locations/', tbValidator('json', WritableLocationSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/locations/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/locations/', tbValidator('json', WritableLocationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/locations/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/locations/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/locations/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/locations/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/manufacturers/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        contact: Type.Optional(Type.String()),
        contact_role: Type.Optional(Type.String()),
        contact_group: Type.Optional(Type.String()),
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
        contact__n: Type.Optional(Type.String()),
        contact_role__n: Type.Optional(Type.String()),
        contact_group__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/manufacturers/', tbValidator('json', ManufacturerSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/manufacturers/', tbValidator('json', ManufacturerSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/manufacturers/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/manufacturers/', tbValidator('json', ManufacturerSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/manufacturers/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/manufacturers/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', ManufacturerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/manufacturers/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/manufacturers/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', ManufacturerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-bay-templates/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        devicetype_id: Type.Optional(Type.String()),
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
        devicetype_id__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/module-bay-templates/',
    tbValidator('json', WritableModuleBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/module-bay-templates/',
    tbValidator('json', WritableModuleBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/module-bay-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/module-bay-templates/',
    tbValidator('json', WritableModuleBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-bay-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/module-bay-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableModuleBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/module-bay-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/module-bay-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableModuleBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-bays/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        location: Type.Optional(Type.String()),
        rack_id: Type.Optional(Type.String()),
        rack: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        virtual_chassis_id: Type.Optional(Type.String()),
        virtual_chassis: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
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
        label__n: Type.Optional(Type.String()),
        label__ic: Type.Optional(Type.String()),
        label__nic: Type.Optional(Type.String()),
        label__iew: Type.Optional(Type.String()),
        label__niew: Type.Optional(Type.String()),
        label__isw: Type.Optional(Type.String()),
        label__nisw: Type.Optional(Type.String()),
        label__ie: Type.Optional(Type.String()),
        label__nie: Type.Optional(Type.String()),
        label__empty: Type.Optional(Type.String()),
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
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        location_id__n: Type.Optional(Type.String()),
        location__n: Type.Optional(Type.String()),
        rack_id__n: Type.Optional(Type.String()),
        rack__n: Type.Optional(Type.String()),
        device_id__n: Type.Optional(Type.String()),
        device__n: Type.Optional(Type.String()),
        virtual_chassis_id__n: Type.Optional(Type.String()),
        virtual_chassis__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/module-bays/', tbValidator('json', WritableModuleBaySchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/module-bays/', tbValidator('json', WritableModuleBaySchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/module-bays/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/module-bays/', tbValidator('json', WritableModuleBaySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/module-bays/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/module-bays/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableModuleBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/module-bays/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/module-bays/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableModuleBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-types/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        part_number: Type.Optional(Type.String()),
        weight: Type.Optional(Type.String()),
        weight_unit: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        manufacturer_id: Type.Optional(Type.String()),
        manufacturer: Type.Optional(Type.String()),
        console_ports: Type.Optional(Type.String()),
        console_server_ports: Type.Optional(Type.String()),
        power_ports: Type.Optional(Type.String()),
        power_outlets: Type.Optional(Type.String()),
        interfaces: Type.Optional(Type.String()),
        pass_through_ports: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        model__n: Type.Optional(Type.String()),
        model__ic: Type.Optional(Type.String()),
        model__nic: Type.Optional(Type.String()),
        model__iew: Type.Optional(Type.String()),
        model__niew: Type.Optional(Type.String()),
        model__isw: Type.Optional(Type.String()),
        model__nisw: Type.Optional(Type.String()),
        model__ie: Type.Optional(Type.String()),
        model__nie: Type.Optional(Type.String()),
        model__empty: Type.Optional(Type.String()),
        part_number__n: Type.Optional(Type.String()),
        part_number__ic: Type.Optional(Type.String()),
        part_number__nic: Type.Optional(Type.String()),
        part_number__iew: Type.Optional(Type.String()),
        part_number__niew: Type.Optional(Type.String()),
        part_number__isw: Type.Optional(Type.String()),
        part_number__nisw: Type.Optional(Type.String()),
        part_number__ie: Type.Optional(Type.String()),
        part_number__nie: Type.Optional(Type.String()),
        part_number__empty: Type.Optional(Type.String()),
        weight__n: Type.Optional(Type.String()),
        weight__lte: Type.Optional(Type.String()),
        weight__lt: Type.Optional(Type.String()),
        weight__gte: Type.Optional(Type.String()),
        weight__gt: Type.Optional(Type.String()),
        weight_unit__n: Type.Optional(Type.String()),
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
        manufacturer_id__n: Type.Optional(Type.String()),
        manufacturer__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/module-types/', tbValidator('json', WritableModuleTypeSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/module-types/', tbValidator('json', WritableModuleTypeSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/module-types/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/module-types/', tbValidator('json', WritableModuleTypeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/module-types/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/module-types/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableModuleTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/module-types/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/module-types/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableModuleTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/modules/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        asset_tag: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        manufacturer_id: Type.Optional(Type.String()),
        manufacturer: Type.Optional(Type.String()),
        module_type_id: Type.Optional(Type.String()),
        module_type: Type.Optional(Type.String()),
        module_bay_id: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        serial: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        status__n: Type.Optional(Type.String()),
        asset_tag__n: Type.Optional(Type.String()),
        asset_tag__ic: Type.Optional(Type.String()),
        asset_tag__nic: Type.Optional(Type.String()),
        asset_tag__iew: Type.Optional(Type.String()),
        asset_tag__niew: Type.Optional(Type.String()),
        asset_tag__isw: Type.Optional(Type.String()),
        asset_tag__nisw: Type.Optional(Type.String()),
        asset_tag__ie: Type.Optional(Type.String()),
        asset_tag__nie: Type.Optional(Type.String()),
        asset_tag__empty: Type.Optional(Type.String()),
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
        manufacturer_id__n: Type.Optional(Type.String()),
        manufacturer__n: Type.Optional(Type.String()),
        module_type_id__n: Type.Optional(Type.String()),
        module_type__n: Type.Optional(Type.String()),
        module_bay_id__n: Type.Optional(Type.String()),
        device_id__n: Type.Optional(Type.String()),
        serial__n: Type.Optional(Type.String()),
        serial__ic: Type.Optional(Type.String()),
        serial__nic: Type.Optional(Type.String()),
        serial__iew: Type.Optional(Type.String()),
        serial__niew: Type.Optional(Type.String()),
        serial__isw: Type.Optional(Type.String()),
        serial__nisw: Type.Optional(Type.String()),
        serial__ie: Type.Optional(Type.String()),
        serial__nie: Type.Optional(Type.String()),
        serial__empty: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/modules/', tbValidator('json', WritableModuleSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/modules/', tbValidator('json', WritableModuleSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/modules/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/modules/', tbValidator('json', WritableModuleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/modules/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/modules/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableModuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/modules/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/modules/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableModuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/platforms/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        napalm_driver: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        manufacturer_id: Type.Optional(Type.String()),
        manufacturer: Type.Optional(Type.String()),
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
        napalm_driver__n: Type.Optional(Type.String()),
        napalm_driver__ic: Type.Optional(Type.String()),
        napalm_driver__nic: Type.Optional(Type.String()),
        napalm_driver__iew: Type.Optional(Type.String()),
        napalm_driver__niew: Type.Optional(Type.String()),
        napalm_driver__isw: Type.Optional(Type.String()),
        napalm_driver__nisw: Type.Optional(Type.String()),
        napalm_driver__ie: Type.Optional(Type.String()),
        napalm_driver__nie: Type.Optional(Type.String()),
        napalm_driver__empty: Type.Optional(Type.String()),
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
        manufacturer_id__n: Type.Optional(Type.String()),
        manufacturer__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/platforms/', tbValidator('json', WritablePlatformSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/platforms/', tbValidator('json', WritablePlatformSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/platforms/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/platforms/', tbValidator('json', WritablePlatformSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/platforms/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/platforms/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritablePlatformSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/platforms/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/platforms/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritablePlatformSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-feeds/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        supply: Type.Optional(Type.String()),
        phase: Type.Optional(Type.String()),
        voltage: Type.Optional(Type.String()),
        amperage: Type.Optional(Type.String()),
        max_utilization: Type.Optional(Type.String()),
        cable_end: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        cabled: Type.Optional(Type.String()),
        occupied: Type.Optional(Type.String()),
        connected: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        power_panel_id: Type.Optional(Type.String()),
        rack_id: Type.Optional(Type.String()),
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
        status__n: Type.Optional(Type.String()),
        type__n: Type.Optional(Type.String()),
        supply__n: Type.Optional(Type.String()),
        phase__n: Type.Optional(Type.String()),
        voltage__n: Type.Optional(Type.String()),
        voltage__lte: Type.Optional(Type.String()),
        voltage__lt: Type.Optional(Type.String()),
        voltage__gte: Type.Optional(Type.String()),
        voltage__gt: Type.Optional(Type.String()),
        amperage__n: Type.Optional(Type.String()),
        amperage__lte: Type.Optional(Type.String()),
        amperage__lt: Type.Optional(Type.String()),
        amperage__gte: Type.Optional(Type.String()),
        amperage__gt: Type.Optional(Type.String()),
        max_utilization__n: Type.Optional(Type.String()),
        max_utilization__lte: Type.Optional(Type.String()),
        max_utilization__lt: Type.Optional(Type.String()),
        max_utilization__gte: Type.Optional(Type.String()),
        max_utilization__gt: Type.Optional(Type.String()),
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
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        power_panel_id__n: Type.Optional(Type.String()),
        rack_id__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/power-feeds/', tbValidator('json', WritablePowerFeedSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/power-feeds/', tbValidator('json', WritablePowerFeedSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/power-feeds/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/power-feeds/', tbValidator('json', WritablePowerFeedSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/power-feeds/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-feeds/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritablePowerFeedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-feeds/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-feeds/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritablePowerFeedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-feeds/:id/trace/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlet-templates/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        feed_leg: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        devicetype_id: Type.Optional(Type.String()),
        moduletype_id: Type.Optional(Type.String()),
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
        type__n: Type.Optional(Type.String()),
        feed_leg__n: Type.Optional(Type.String()),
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
        devicetype_id__n: Type.Optional(Type.String()),
        moduletype_id__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-outlet-templates/',
    tbValidator('json', WritablePowerOutletTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-outlet-templates/',
    tbValidator('json', WritablePowerOutletTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/power-outlet-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/power-outlet-templates/',
    tbValidator('json', WritablePowerOutletTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlet-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-outlet-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritablePowerOutletTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-outlet-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-outlet-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritablePowerOutletTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlets/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        feed_leg: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        cable_end: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        location: Type.Optional(Type.String()),
        rack_id: Type.Optional(Type.String()),
        rack: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        virtual_chassis_id: Type.Optional(Type.String()),
        virtual_chassis: Type.Optional(Type.String()),
        module_id: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        cabled: Type.Optional(Type.String()),
        occupied: Type.Optional(Type.String()),
        connected: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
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
        label__n: Type.Optional(Type.String()),
        label__ic: Type.Optional(Type.String()),
        label__nic: Type.Optional(Type.String()),
        label__iew: Type.Optional(Type.String()),
        label__niew: Type.Optional(Type.String()),
        label__isw: Type.Optional(Type.String()),
        label__nisw: Type.Optional(Type.String()),
        label__ie: Type.Optional(Type.String()),
        label__nie: Type.Optional(Type.String()),
        label__empty: Type.Optional(Type.String()),
        feed_leg__n: Type.Optional(Type.String()),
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
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        location_id__n: Type.Optional(Type.String()),
        location__n: Type.Optional(Type.String()),
        rack_id__n: Type.Optional(Type.String()),
        rack__n: Type.Optional(Type.String()),
        device_id__n: Type.Optional(Type.String()),
        device__n: Type.Optional(Type.String()),
        virtual_chassis_id__n: Type.Optional(Type.String()),
        virtual_chassis__n: Type.Optional(Type.String()),
        module_id__n: Type.Optional(Type.String()),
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
        type__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/power-outlets/', tbValidator('json', WritablePowerOutletSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/power-outlets/', tbValidator('json', WritablePowerOutletSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/power-outlets/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/power-outlets/', tbValidator('json', WritablePowerOutletSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/power-outlets/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-outlets/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritablePowerOutletSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-outlets/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-outlets/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritablePowerOutletSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlets/:id/trace/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-panels/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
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
        location_id: Type.Optional(Type.String()),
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
        location_id__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/power-panels/', tbValidator('json', WritablePowerPanelSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/power-panels/', tbValidator('json', WritablePowerPanelSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/power-panels/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/power-panels/', tbValidator('json', WritablePowerPanelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/power-panels/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-panels/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritablePowerPanelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-panels/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-panels/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritablePowerPanelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-port-templates/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        maximum_draw: Type.Optional(Type.String()),
        allocated_draw: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        devicetype_id: Type.Optional(Type.String()),
        moduletype_id: Type.Optional(Type.String()),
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
        type__n: Type.Optional(Type.String()),
        maximum_draw__n: Type.Optional(Type.String()),
        maximum_draw__lte: Type.Optional(Type.String()),
        maximum_draw__lt: Type.Optional(Type.String()),
        maximum_draw__gte: Type.Optional(Type.String()),
        maximum_draw__gt: Type.Optional(Type.String()),
        allocated_draw__n: Type.Optional(Type.String()),
        allocated_draw__lte: Type.Optional(Type.String()),
        allocated_draw__lt: Type.Optional(Type.String()),
        allocated_draw__gte: Type.Optional(Type.String()),
        allocated_draw__gt: Type.Optional(Type.String()),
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
        devicetype_id__n: Type.Optional(Type.String()),
        moduletype_id__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-port-templates/',
    tbValidator('json', WritablePowerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-port-templates/',
    tbValidator('json', WritablePowerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/power-port-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/power-port-templates/',
    tbValidator('json', WritablePowerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-port-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-port-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritablePowerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-port-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-port-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritablePowerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-ports/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        maximum_draw: Type.Optional(Type.String()),
        allocated_draw: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        cable_end: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        location: Type.Optional(Type.String()),
        rack_id: Type.Optional(Type.String()),
        rack: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        virtual_chassis_id: Type.Optional(Type.String()),
        virtual_chassis: Type.Optional(Type.String()),
        module_id: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        cabled: Type.Optional(Type.String()),
        occupied: Type.Optional(Type.String()),
        connected: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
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
        label__n: Type.Optional(Type.String()),
        label__ic: Type.Optional(Type.String()),
        label__nic: Type.Optional(Type.String()),
        label__iew: Type.Optional(Type.String()),
        label__niew: Type.Optional(Type.String()),
        label__isw: Type.Optional(Type.String()),
        label__nisw: Type.Optional(Type.String()),
        label__ie: Type.Optional(Type.String()),
        label__nie: Type.Optional(Type.String()),
        label__empty: Type.Optional(Type.String()),
        maximum_draw__n: Type.Optional(Type.String()),
        maximum_draw__lte: Type.Optional(Type.String()),
        maximum_draw__lt: Type.Optional(Type.String()),
        maximum_draw__gte: Type.Optional(Type.String()),
        maximum_draw__gt: Type.Optional(Type.String()),
        allocated_draw__n: Type.Optional(Type.String()),
        allocated_draw__lte: Type.Optional(Type.String()),
        allocated_draw__lt: Type.Optional(Type.String()),
        allocated_draw__gte: Type.Optional(Type.String()),
        allocated_draw__gt: Type.Optional(Type.String()),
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
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        location_id__n: Type.Optional(Type.String()),
        location__n: Type.Optional(Type.String()),
        rack_id__n: Type.Optional(Type.String()),
        rack__n: Type.Optional(Type.String()),
        device_id__n: Type.Optional(Type.String()),
        device__n: Type.Optional(Type.String()),
        virtual_chassis_id__n: Type.Optional(Type.String()),
        virtual_chassis__n: Type.Optional(Type.String()),
        module_id__n: Type.Optional(Type.String()),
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
        type__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/power-ports/', tbValidator('json', WritablePowerPortSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/power-ports/', tbValidator('json', WritablePowerPortSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/power-ports/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/power-ports/', tbValidator('json', WritablePowerPortSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/power-ports/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-ports/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritablePowerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-ports/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-ports/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritablePowerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-ports/:id/trace/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-reservations/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        tenant_group_id: Type.Optional(Type.String()),
        tenant_group: Type.Optional(Type.String()),
        tenant_id: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        rack_id: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        location: Type.Optional(Type.String()),
        user_id: Type.Optional(Type.String()),
        user: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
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
        rack_id__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        location_id__n: Type.Optional(Type.String()),
        location__n: Type.Optional(Type.String()),
        user_id__n: Type.Optional(Type.String()),
        user__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/rack-reservations/', tbValidator('json', WritableRackReservationSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/rack-reservations/', tbValidator('json', WritableRackReservationSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/rack-reservations/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/rack-reservations/', tbValidator('json', WritableRackReservationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/rack-reservations/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/rack-reservations/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableRackReservationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rack-reservations/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/rack-reservations/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableRackReservationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-roles/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        color: Type.Optional(Type.String()),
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
        color__n: Type.Optional(Type.String()),
        color__ic: Type.Optional(Type.String()),
        color__nic: Type.Optional(Type.String()),
        color__iew: Type.Optional(Type.String()),
        color__niew: Type.Optional(Type.String()),
        color__isw: Type.Optional(Type.String()),
        color__nisw: Type.Optional(Type.String()),
        color__ie: Type.Optional(Type.String()),
        color__nie: Type.Optional(Type.String()),
        color__empty: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/rack-roles/', tbValidator('json', RackRoleSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/rack-roles/', tbValidator('json', RackRoleSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/rack-roles/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/rack-roles/', tbValidator('json', RackRoleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/rack-roles/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/rack-roles/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', RackRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rack-roles/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/rack-roles/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', RackRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/racks/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        facility_id: Type.Optional(Type.String()),
        asset_tag: Type.Optional(Type.String()),
        u_height: Type.Optional(Type.String()),
        desc_units: Type.Optional(Type.String()),
        outer_width: Type.Optional(Type.String()),
        outer_depth: Type.Optional(Type.String()),
        outer_unit: Type.Optional(Type.String()),
        mounting_depth: Type.Optional(Type.String()),
        weight: Type.Optional(Type.String()),
        max_weight: Type.Optional(Type.String()),
        weight_unit: Type.Optional(Type.String()),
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
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        location: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        width: Type.Optional(Type.String()),
        role_id: Type.Optional(Type.String()),
        role: Type.Optional(Type.String()),
        serial: Type.Optional(Type.String()),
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
        facility_id__n: Type.Optional(Type.String()),
        facility_id__ic: Type.Optional(Type.String()),
        facility_id__nic: Type.Optional(Type.String()),
        facility_id__iew: Type.Optional(Type.String()),
        facility_id__niew: Type.Optional(Type.String()),
        facility_id__isw: Type.Optional(Type.String()),
        facility_id__nisw: Type.Optional(Type.String()),
        facility_id__ie: Type.Optional(Type.String()),
        facility_id__nie: Type.Optional(Type.String()),
        facility_id__empty: Type.Optional(Type.String()),
        asset_tag__n: Type.Optional(Type.String()),
        asset_tag__ic: Type.Optional(Type.String()),
        asset_tag__nic: Type.Optional(Type.String()),
        asset_tag__iew: Type.Optional(Type.String()),
        asset_tag__niew: Type.Optional(Type.String()),
        asset_tag__isw: Type.Optional(Type.String()),
        asset_tag__nisw: Type.Optional(Type.String()),
        asset_tag__ie: Type.Optional(Type.String()),
        asset_tag__nie: Type.Optional(Type.String()),
        asset_tag__empty: Type.Optional(Type.String()),
        u_height__n: Type.Optional(Type.String()),
        u_height__lte: Type.Optional(Type.String()),
        u_height__lt: Type.Optional(Type.String()),
        u_height__gte: Type.Optional(Type.String()),
        u_height__gt: Type.Optional(Type.String()),
        outer_width__n: Type.Optional(Type.String()),
        outer_width__lte: Type.Optional(Type.String()),
        outer_width__lt: Type.Optional(Type.String()),
        outer_width__gte: Type.Optional(Type.String()),
        outer_width__gt: Type.Optional(Type.String()),
        outer_depth__n: Type.Optional(Type.String()),
        outer_depth__lte: Type.Optional(Type.String()),
        outer_depth__lt: Type.Optional(Type.String()),
        outer_depth__gte: Type.Optional(Type.String()),
        outer_depth__gt: Type.Optional(Type.String()),
        outer_unit__n: Type.Optional(Type.String()),
        mounting_depth__n: Type.Optional(Type.String()),
        mounting_depth__lte: Type.Optional(Type.String()),
        mounting_depth__lt: Type.Optional(Type.String()),
        mounting_depth__gte: Type.Optional(Type.String()),
        mounting_depth__gt: Type.Optional(Type.String()),
        weight__n: Type.Optional(Type.String()),
        weight__lte: Type.Optional(Type.String()),
        weight__lt: Type.Optional(Type.String()),
        weight__gte: Type.Optional(Type.String()),
        weight__gt: Type.Optional(Type.String()),
        max_weight__n: Type.Optional(Type.String()),
        max_weight__lte: Type.Optional(Type.String()),
        max_weight__lt: Type.Optional(Type.String()),
        max_weight__gte: Type.Optional(Type.String()),
        max_weight__gt: Type.Optional(Type.String()),
        weight_unit__n: Type.Optional(Type.String()),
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
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        location_id__n: Type.Optional(Type.String()),
        location__n: Type.Optional(Type.String()),
        status__n: Type.Optional(Type.String()),
        type__n: Type.Optional(Type.String()),
        width__n: Type.Optional(Type.String()),
        role_id__n: Type.Optional(Type.String()),
        role__n: Type.Optional(Type.String()),
        serial__n: Type.Optional(Type.String()),
        serial__ic: Type.Optional(Type.String()),
        serial__nic: Type.Optional(Type.String()),
        serial__iew: Type.Optional(Type.String()),
        serial__niew: Type.Optional(Type.String()),
        serial__isw: Type.Optional(Type.String()),
        serial__nisw: Type.Optional(Type.String()),
        serial__ie: Type.Optional(Type.String()),
        serial__nie: Type.Optional(Type.String()),
        serial__empty: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/racks/', tbValidator('json', WritableRackSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/racks/', tbValidator('json', WritableRackSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/racks/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/racks/', tbValidator('json', WritableRackSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/racks/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/racks/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableRackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/racks/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/racks/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableRackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/racks/:id/elevation/',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 1 })),
        face: Type.Optional(
          Type.Union([Type.Literal('front'), Type.Literal('rear')], { default: 'front' }),
        ),
        render: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('svg')], { default: 'json' }),
        ),
        unit_width: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '220' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        unit_height: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '22' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        legend_width: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        margin_width: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '15' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        exclude: Type.Optional(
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
        expand_devices: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_images: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-port-templates/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        color: Type.Optional(Type.String()),
        positions: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        devicetype_id: Type.Optional(Type.String()),
        moduletype_id: Type.Optional(Type.String()),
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
        type__n: Type.Optional(Type.String()),
        color__n: Type.Optional(Type.String()),
        color__ic: Type.Optional(Type.String()),
        color__nic: Type.Optional(Type.String()),
        color__iew: Type.Optional(Type.String()),
        color__niew: Type.Optional(Type.String()),
        color__isw: Type.Optional(Type.String()),
        color__nisw: Type.Optional(Type.String()),
        color__ie: Type.Optional(Type.String()),
        color__nie: Type.Optional(Type.String()),
        color__empty: Type.Optional(Type.String()),
        positions__n: Type.Optional(Type.String()),
        positions__lte: Type.Optional(Type.String()),
        positions__lt: Type.Optional(Type.String()),
        positions__gte: Type.Optional(Type.String()),
        positions__gt: Type.Optional(Type.String()),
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
        devicetype_id__n: Type.Optional(Type.String()),
        moduletype_id__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/rear-port-templates/', tbValidator('json', WritableRearPortTemplateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/dcim/rear-port-templates/',
    tbValidator('json', WritableRearPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/rear-port-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/rear-port-templates/',
    tbValidator('json', WritableRearPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-port-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/rear-port-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableRearPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rear-port-templates/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/rear-port-templates/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableRearPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-ports/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        color: Type.Optional(Type.String()),
        positions: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        cable_end: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        location: Type.Optional(Type.String()),
        rack_id: Type.Optional(Type.String()),
        rack: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        virtual_chassis_id: Type.Optional(Type.String()),
        virtual_chassis: Type.Optional(Type.String()),
        module_id: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        cabled: Type.Optional(Type.String()),
        occupied: Type.Optional(Type.String()),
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
        label__n: Type.Optional(Type.String()),
        label__ic: Type.Optional(Type.String()),
        label__nic: Type.Optional(Type.String()),
        label__iew: Type.Optional(Type.String()),
        label__niew: Type.Optional(Type.String()),
        label__isw: Type.Optional(Type.String()),
        label__nisw: Type.Optional(Type.String()),
        label__ie: Type.Optional(Type.String()),
        label__nie: Type.Optional(Type.String()),
        label__empty: Type.Optional(Type.String()),
        type__n: Type.Optional(Type.String()),
        color__n: Type.Optional(Type.String()),
        color__ic: Type.Optional(Type.String()),
        color__nic: Type.Optional(Type.String()),
        color__iew: Type.Optional(Type.String()),
        color__niew: Type.Optional(Type.String()),
        color__isw: Type.Optional(Type.String()),
        color__nisw: Type.Optional(Type.String()),
        color__ie: Type.Optional(Type.String()),
        color__nie: Type.Optional(Type.String()),
        color__empty: Type.Optional(Type.String()),
        positions__n: Type.Optional(Type.String()),
        positions__lte: Type.Optional(Type.String()),
        positions__lt: Type.Optional(Type.String()),
        positions__gte: Type.Optional(Type.String()),
        positions__gt: Type.Optional(Type.String()),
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
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        location_id__n: Type.Optional(Type.String()),
        location__n: Type.Optional(Type.String()),
        rack_id__n: Type.Optional(Type.String()),
        rack__n: Type.Optional(Type.String()),
        device_id__n: Type.Optional(Type.String()),
        device__n: Type.Optional(Type.String()),
        virtual_chassis_id__n: Type.Optional(Type.String()),
        virtual_chassis__n: Type.Optional(Type.String()),
        module_id__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/rear-ports/', tbValidator('json', WritableRearPortSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/rear-ports/', tbValidator('json', WritableRearPortSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/rear-ports/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/rear-ports/', tbValidator('json', WritableRearPortSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/rear-ports/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/rear-ports/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableRearPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rear-ports/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/rear-ports/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableRearPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-ports/:id/paths/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/regions/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        contact: Type.Optional(Type.String()),
        contact_role: Type.Optional(Type.String()),
        contact_group: Type.Optional(Type.String()),
        parent_id: Type.Optional(Type.String()),
        parent: Type.Optional(Type.String()),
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
        contact__n: Type.Optional(Type.String()),
        contact_role__n: Type.Optional(Type.String()),
        contact_group__n: Type.Optional(Type.String()),
        parent_id__n: Type.Optional(Type.String()),
        parent__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/regions/', tbValidator('json', WritableRegionSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/regions/', tbValidator('json', WritableRegionSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/regions/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/regions/', tbValidator('json', WritableRegionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/regions/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/regions/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/regions/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/regions/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/site-groups/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        contact: Type.Optional(Type.String()),
        contact_role: Type.Optional(Type.String()),
        contact_group: Type.Optional(Type.String()),
        parent_id: Type.Optional(Type.String()),
        parent: Type.Optional(Type.String()),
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
        contact__n: Type.Optional(Type.String()),
        contact_role__n: Type.Optional(Type.String()),
        contact_group__n: Type.Optional(Type.String()),
        parent_id__n: Type.Optional(Type.String()),
        parent__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/site-groups/', tbValidator('json', WritableSiteGroupSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/site-groups/', tbValidator('json', WritableSiteGroupSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/site-groups/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/site-groups/', tbValidator('json', WritableSiteGroupSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/site-groups/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/site-groups/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableSiteGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/site-groups/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/site-groups/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableSiteGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/sites/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        facility: Type.Optional(Type.String()),
        latitude: Type.Optional(Type.String()),
        longitude: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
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
        status: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        group_id: Type.Optional(Type.String()),
        group: Type.Optional(Type.String()),
        asn: Type.Optional(Type.String()),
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
        facility__n: Type.Optional(Type.String()),
        facility__ic: Type.Optional(Type.String()),
        facility__nic: Type.Optional(Type.String()),
        facility__iew: Type.Optional(Type.String()),
        facility__niew: Type.Optional(Type.String()),
        facility__isw: Type.Optional(Type.String()),
        facility__nisw: Type.Optional(Type.String()),
        facility__ie: Type.Optional(Type.String()),
        facility__nie: Type.Optional(Type.String()),
        facility__empty: Type.Optional(Type.String()),
        latitude__n: Type.Optional(Type.String()),
        latitude__lte: Type.Optional(Type.String()),
        latitude__lt: Type.Optional(Type.String()),
        latitude__gte: Type.Optional(Type.String()),
        latitude__gt: Type.Optional(Type.String()),
        longitude__n: Type.Optional(Type.String()),
        longitude__lte: Type.Optional(Type.String()),
        longitude__lt: Type.Optional(Type.String()),
        longitude__gte: Type.Optional(Type.String()),
        longitude__gt: Type.Optional(Type.String()),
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
        contact__n: Type.Optional(Type.String()),
        contact_role__n: Type.Optional(Type.String()),
        contact_group__n: Type.Optional(Type.String()),
        status__n: Type.Optional(Type.String()),
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        group_id__n: Type.Optional(Type.String()),
        group__n: Type.Optional(Type.String()),
        asn__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/sites/', tbValidator('json', WritableSiteSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/sites/', tbValidator('json', WritableSiteSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/sites/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/sites/', tbValidator('json', WritableSiteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/sites/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/sites/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableSiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/sites/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/sites/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableSiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-chassis/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        domain: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        master_id: Type.Optional(Type.String()),
        master: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        tenant_id: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        domain__n: Type.Optional(Type.String()),
        domain__ic: Type.Optional(Type.String()),
        domain__nic: Type.Optional(Type.String()),
        domain__iew: Type.Optional(Type.String()),
        domain__niew: Type.Optional(Type.String()),
        domain__isw: Type.Optional(Type.String()),
        domain__nisw: Type.Optional(Type.String()),
        domain__ie: Type.Optional(Type.String()),
        domain__nie: Type.Optional(Type.String()),
        domain__empty: Type.Optional(Type.String()),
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
        master_id__n: Type.Optional(Type.String()),
        master__n: Type.Optional(Type.String()),
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        tenant_id__n: Type.Optional(Type.String()),
        tenant__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/virtual-chassis/', tbValidator('json', WritableVirtualChassisSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/virtual-chassis/', tbValidator('json', WritableVirtualChassisSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/virtual-chassis/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/virtual-chassis/', tbValidator('json', WritableVirtualChassisSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/virtual-chassis/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/virtual-chassis/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableVirtualChassisSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/virtual-chassis/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/virtual-chassis/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableVirtualChassisSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-device-contexts/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        tenant_group_id: Type.Optional(Type.String()),
        tenant_group: Type.Optional(Type.String()),
        tenant_id: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        has_primary_ip: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        device__n: Type.Optional(Type.String()),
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
        device_id__n: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/virtual-device-contexts/',
    tbValidator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/virtual-device-contexts/',
    tbValidator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/virtual-device-contexts/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/virtual-device-contexts/',
    tbValidator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-device-contexts/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/virtual-device-contexts/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/virtual-device-contexts/:id/',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/virtual-device-contexts/:id/',
    tbValidator(
      'param',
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
    tbValidator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
