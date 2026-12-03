import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        id: z.string().exactOptional(),
        cable: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        termination_type: z.string().exactOptional(),
        termination_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        cable__n: z.string().exactOptional(),
        cable_end__n: z.string().exactOptional(),
        termination_type__n: z.string().exactOptional(),
        termination_id__n: z.string().exactOptional(),
        termination_id__lte: z.string().exactOptional(),
        termination_id__lt: z.string().exactOptional(),
        termination_id__gte: z.string().exactOptional(),
        termination_id__gt: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/cable-terminations/', sValidator('json', CableTerminationSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/cable-terminations/', sValidator('json', CableTerminationSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/cable-terminations/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/cable-terminations/', sValidator('json', CableTerminationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/cable-terminations/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/cable-terminations/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', CableTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/cable-terminations/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/cable-terminations/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', CableTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/cables/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        label: z.string().exactOptional(),
        length: z.string().exactOptional(),
        length_unit: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        termination_a_type: z.string().exactOptional(),
        termination_a_id: z.string().exactOptional(),
        termination_b_type: z.string().exactOptional(),
        termination_b_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        status: z.string().exactOptional(),
        color: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        length__n: z.string().exactOptional(),
        length__lte: z.string().exactOptional(),
        length__lt: z.string().exactOptional(),
        length__gte: z.string().exactOptional(),
        length__gt: z.string().exactOptional(),
        length_unit__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        termination_a_type__n: z.string().exactOptional(),
        termination_a_id__n: z.string().exactOptional(),
        termination_a_id__lte: z.string().exactOptional(),
        termination_a_id__lt: z.string().exactOptional(),
        termination_a_id__gte: z.string().exactOptional(),
        termination_a_id__gt: z.string().exactOptional(),
        termination_b_type__n: z.string().exactOptional(),
        termination_b_id__n: z.string().exactOptional(),
        termination_b_id__lte: z.string().exactOptional(),
        termination_b_id__lt: z.string().exactOptional(),
        termination_b_id__gte: z.string().exactOptional(),
        termination_b_id__gt: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        color__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/cables/', sValidator('json', WritableCableSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/cables/', sValidator('json', WritableCableSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/cables/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/cables/', sValidator('json', WritableCableSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/cables/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/cables/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableCableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/cables/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/cables/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableCableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/connected-device/',
    sValidator('query', z.object({ peer_device: z.string(), peer_interface: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-port-templates/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        moduletype_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        moduletype_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-port-templates/',
    sValidator('json', WritableConsolePortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-port-templates/',
    sValidator('json', WritableConsolePortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/console-port-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/console-port-templates/',
    sValidator('json', WritableConsolePortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableConsolePortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/console-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableConsolePortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-ports/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        module_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        connected: z.string().exactOptional(),
        type: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        cable_end__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        module_id__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/console-ports/', sValidator('json', WritableConsolePortSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/console-ports/', sValidator('json', WritableConsolePortSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/console-ports/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/console-ports/', sValidator('json', WritableConsolePortSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/console-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableConsolePortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/console-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableConsolePortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-ports/:id/trace/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-port-templates/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        moduletype_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        moduletype_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-server-port-templates/',
    sValidator('json', WritableConsoleServerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-server-port-templates/',
    sValidator('json', WritableConsoleServerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/console-server-port-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/console-server-port-templates/',
    sValidator('json', WritableConsoleServerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-server-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableConsoleServerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-server-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/console-server-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableConsoleServerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-ports/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        module_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        connected: z.string().exactOptional(),
        type: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        cable_end__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        module_id__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-server-ports/',
    sValidator('json', WritableConsoleServerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-server-ports/',
    sValidator('json', WritableConsoleServerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/console-server-ports/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/console-server-ports/',
    sValidator('json', WritableConsoleServerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/console-server-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableConsoleServerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-server-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/console-server-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableConsoleServerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-ports/:id/trace/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bay-templates/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-bay-templates/',
    sValidator('json', WritableDeviceBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/device-bay-templates/',
    sValidator('json', WritableDeviceBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/device-bay-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/device-bay-templates/',
    sValidator('json', WritableDeviceBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bay-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-bay-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableDeviceBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-bay-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/device-bay-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableDeviceBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bays/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/device-bays/', sValidator('json', WritableDeviceBaySchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/device-bays/', sValidator('json', WritableDeviceBaySchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/device-bays/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/device-bays/', sValidator('json', WritableDeviceBaySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/device-bays/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-bays/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableDeviceBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-bays/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/device-bays/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableDeviceBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-roles/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        color: z.string().exactOptional(),
        vm_role: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        color__n: z.string().exactOptional(),
        color__ic: z.string().exactOptional(),
        color__nic: z.string().exactOptional(),
        color__iew: z.string().exactOptional(),
        color__niew: z.string().exactOptional(),
        color__isw: z.string().exactOptional(),
        color__nisw: z.string().exactOptional(),
        color__ie: z.string().exactOptional(),
        color__nie: z.string().exactOptional(),
        color__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/device-roles/', sValidator('json', DeviceRoleSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/device-roles/', sValidator('json', DeviceRoleSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/device-roles/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/device-roles/', sValidator('json', DeviceRoleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/device-roles/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-roles/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', DeviceRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-roles/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/device-roles/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', DeviceRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-types/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        model: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        part_number: z.string().exactOptional(),
        u_height: z.string().exactOptional(),
        is_full_depth: z.string().exactOptional(),
        subdevice_role: z.string().exactOptional(),
        airflow: z.string().exactOptional(),
        weight: z.string().exactOptional(),
        weight_unit: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        has_front_image: z.string().exactOptional(),
        has_rear_image: z.string().exactOptional(),
        console_ports: z.string().exactOptional(),
        console_server_ports: z.string().exactOptional(),
        power_ports: z.string().exactOptional(),
        power_outlets: z.string().exactOptional(),
        interfaces: z.string().exactOptional(),
        pass_through_ports: z.string().exactOptional(),
        module_bays: z.string().exactOptional(),
        device_bays: z.string().exactOptional(),
        inventory_items: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        model__n: z.string().exactOptional(),
        model__ic: z.string().exactOptional(),
        model__nic: z.string().exactOptional(),
        model__iew: z.string().exactOptional(),
        model__niew: z.string().exactOptional(),
        model__isw: z.string().exactOptional(),
        model__nisw: z.string().exactOptional(),
        model__ie: z.string().exactOptional(),
        model__nie: z.string().exactOptional(),
        model__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        part_number__n: z.string().exactOptional(),
        part_number__ic: z.string().exactOptional(),
        part_number__nic: z.string().exactOptional(),
        part_number__iew: z.string().exactOptional(),
        part_number__niew: z.string().exactOptional(),
        part_number__isw: z.string().exactOptional(),
        part_number__nisw: z.string().exactOptional(),
        part_number__ie: z.string().exactOptional(),
        part_number__nie: z.string().exactOptional(),
        part_number__empty: z.string().exactOptional(),
        u_height__n: z.string().exactOptional(),
        u_height__lte: z.string().exactOptional(),
        u_height__lt: z.string().exactOptional(),
        u_height__gte: z.string().exactOptional(),
        u_height__gt: z.string().exactOptional(),
        subdevice_role__n: z.string().exactOptional(),
        airflow__n: z.string().exactOptional(),
        weight__n: z.string().exactOptional(),
        weight__lte: z.string().exactOptional(),
        weight__lt: z.string().exactOptional(),
        weight__gte: z.string().exactOptional(),
        weight__gt: z.string().exactOptional(),
        weight_unit__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/device-types/', sValidator('json', WritableDeviceTypeSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/device-types/', sValidator('json', WritableDeviceTypeSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/device-types/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/device-types/', sValidator('json', WritableDeviceTypeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/device-types/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/device-types/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableDeviceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-types/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/device-types/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableDeviceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/devices/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        asset_tag: z.string().exactOptional(),
        face: z.string().exactOptional(),
        position: z.string().exactOptional(),
        airflow: z.string().exactOptional(),
        vc_position: z.string().exactOptional(),
        vc_priority: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        local_context_data: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        device_type: z.string().exactOptional(),
        device_type_id: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        parent_device_id: z.string().exactOptional(),
        platform_id: z.string().exactOptional(),
        platform: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        cluster_id: z.string().exactOptional(),
        model: z.string().exactOptional(),
        name: z.string().exactOptional(),
        status: z.string().exactOptional(),
        is_full_depth: z.string().exactOptional(),
        mac_address: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        has_primary_ip: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis_member: z.string().exactOptional(),
        console_ports: z.string().exactOptional(),
        console_server_ports: z.string().exactOptional(),
        power_ports: z.string().exactOptional(),
        power_outlets: z.string().exactOptional(),
        interfaces: z.string().exactOptional(),
        pass_through_ports: z.string().exactOptional(),
        module_bays: z.string().exactOptional(),
        device_bays: z.string().exactOptional(),
        primary_ip4_id: z.string().exactOptional(),
        primary_ip6_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        asset_tag__n: z.string().exactOptional(),
        asset_tag__ic: z.string().exactOptional(),
        asset_tag__nic: z.string().exactOptional(),
        asset_tag__iew: z.string().exactOptional(),
        asset_tag__niew: z.string().exactOptional(),
        asset_tag__isw: z.string().exactOptional(),
        asset_tag__nisw: z.string().exactOptional(),
        asset_tag__ie: z.string().exactOptional(),
        asset_tag__nie: z.string().exactOptional(),
        asset_tag__empty: z.string().exactOptional(),
        face__n: z.string().exactOptional(),
        position__n: z.string().exactOptional(),
        position__lte: z.string().exactOptional(),
        position__lt: z.string().exactOptional(),
        position__gte: z.string().exactOptional(),
        position__gt: z.string().exactOptional(),
        airflow__n: z.string().exactOptional(),
        vc_position__n: z.string().exactOptional(),
        vc_position__lte: z.string().exactOptional(),
        vc_position__lt: z.string().exactOptional(),
        vc_position__gte: z.string().exactOptional(),
        vc_position__gt: z.string().exactOptional(),
        vc_priority__n: z.string().exactOptional(),
        vc_priority__lte: z.string().exactOptional(),
        vc_priority__lt: z.string().exactOptional(),
        vc_priority__gte: z.string().exactOptional(),
        vc_priority__gt: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        device_type__n: z.string().exactOptional(),
        device_type_id__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        parent_device_id__n: z.string().exactOptional(),
        platform_id__n: z.string().exactOptional(),
        platform__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        cluster_id__n: z.string().exactOptional(),
        model__n: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        mac_address__n: z.string().exactOptional(),
        mac_address__ic: z.string().exactOptional(),
        mac_address__nic: z.string().exactOptional(),
        mac_address__iew: z.string().exactOptional(),
        mac_address__niew: z.string().exactOptional(),
        mac_address__isw: z.string().exactOptional(),
        mac_address__nisw: z.string().exactOptional(),
        mac_address__ie: z.string().exactOptional(),
        mac_address__nie: z.string().exactOptional(),
        serial__n: z.string().exactOptional(),
        serial__ic: z.string().exactOptional(),
        serial__nic: z.string().exactOptional(),
        serial__iew: z.string().exactOptional(),
        serial__niew: z.string().exactOptional(),
        serial__isw: z.string().exactOptional(),
        serial__nisw: z.string().exactOptional(),
        serial__ie: z.string().exactOptional(),
        serial__nie: z.string().exactOptional(),
        serial__empty: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        primary_ip4_id__n: z.string().exactOptional(),
        primary_ip6_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/devices/', sValidator('json', WritableDeviceWithConfigContextSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/devices/', sValidator('json', WritableDeviceWithConfigContextSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/devices/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/devices/', sValidator('json', WritableDeviceWithConfigContextSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/devices/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/devices/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableDeviceWithConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/devices/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/devices/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableDeviceWithConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/devices/:id/napalm/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ method: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-port-templates/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        color: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        moduletype_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        color__n: z.string().exactOptional(),
        color__ic: z.string().exactOptional(),
        color__nic: z.string().exactOptional(),
        color__iew: z.string().exactOptional(),
        color__niew: z.string().exactOptional(),
        color__isw: z.string().exactOptional(),
        color__nisw: z.string().exactOptional(),
        color__ie: z.string().exactOptional(),
        color__nie: z.string().exactOptional(),
        color__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        moduletype_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/front-port-templates/',
    sValidator('json', WritableFrontPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/front-port-templates/',
    sValidator('json', WritableFrontPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/front-port-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/front-port-templates/',
    sValidator('json', WritableFrontPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/front-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableFrontPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/front-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/front-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableFrontPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-ports/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        type: z.string().exactOptional(),
        color: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        module_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        color__n: z.string().exactOptional(),
        color__ic: z.string().exactOptional(),
        color__nic: z.string().exactOptional(),
        color__iew: z.string().exactOptional(),
        color__niew: z.string().exactOptional(),
        color__isw: z.string().exactOptional(),
        color__nisw: z.string().exactOptional(),
        color__ie: z.string().exactOptional(),
        color__nie: z.string().exactOptional(),
        color__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        cable_end__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        module_id__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/front-ports/', sValidator('json', WritableFrontPortSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/front-ports/', sValidator('json', WritableFrontPortSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/front-ports/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/front-ports/', sValidator('json', WritableFrontPortSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/front-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/front-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableFrontPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/front-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/front-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableFrontPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-ports/:id/paths/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interface-templates/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        mgmt_only: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        moduletype_id: z.string().exactOptional(),
        poe_mode: z.string().exactOptional(),
        poe_type: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        moduletype_id__n: z.string().exactOptional(),
        poe_mode__n: z.string().exactOptional(),
        poe_type__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/interface-templates/', sValidator('json', WritableInterfaceTemplateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/dcim/interface-templates/',
    sValidator('json', WritableInterfaceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/interface-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/interface-templates/',
    sValidator('json', WritableInterfaceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interface-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/interface-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableInterfaceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/interface-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/interface-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableInterfaceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interfaces/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        type: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        mtu: z.string().exactOptional(),
        mgmt_only: z.string().exactOptional(),
        poe_mode: z.string().exactOptional(),
        poe_type: z.string().exactOptional(),
        mode: z.string().exactOptional(),
        rf_role: z.string().exactOptional(),
        rf_channel: z.string().exactOptional(),
        rf_channel_frequency: z.string().exactOptional(),
        rf_channel_width: z.string().exactOptional(),
        tx_power: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        module_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        connected: z.string().exactOptional(),
        kind: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        bridge_id: z.string().exactOptional(),
        lag_id: z.string().exactOptional(),
        speed: z.string().exactOptional(),
        duplex: z.string().exactOptional(),
        mac_address: z.string().exactOptional(),
        wwn: z.string().exactOptional(),
        vlan_id: z.string().exactOptional(),
        vlan: z.string().exactOptional(),
        vrf_id: z.string().exactOptional(),
        vrf: z.string().exactOptional(),
        vdc_id: z.string().exactOptional(),
        vdc_identifier: z.string().exactOptional(),
        vdc: z.string().exactOptional(),
        l2vpn_id: z.string().exactOptional(),
        l2vpn: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        mtu__n: z.string().exactOptional(),
        mtu__lte: z.string().exactOptional(),
        mtu__lt: z.string().exactOptional(),
        mtu__gte: z.string().exactOptional(),
        mtu__gt: z.string().exactOptional(),
        poe_mode__n: z.string().exactOptional(),
        poe_type__n: z.string().exactOptional(),
        mode__n: z.string().exactOptional(),
        rf_role__n: z.string().exactOptional(),
        rf_channel__n: z.string().exactOptional(),
        rf_channel_frequency__n: z.string().exactOptional(),
        rf_channel_frequency__lte: z.string().exactOptional(),
        rf_channel_frequency__lt: z.string().exactOptional(),
        rf_channel_frequency__gte: z.string().exactOptional(),
        rf_channel_frequency__gt: z.string().exactOptional(),
        rf_channel_width__n: z.string().exactOptional(),
        rf_channel_width__lte: z.string().exactOptional(),
        rf_channel_width__lt: z.string().exactOptional(),
        rf_channel_width__gte: z.string().exactOptional(),
        rf_channel_width__gt: z.string().exactOptional(),
        tx_power__n: z.string().exactOptional(),
        tx_power__lte: z.string().exactOptional(),
        tx_power__lt: z.string().exactOptional(),
        tx_power__gte: z.string().exactOptional(),
        tx_power__gt: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        cable_end__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        module_id__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        bridge_id__n: z.string().exactOptional(),
        lag_id__n: z.string().exactOptional(),
        speed__n: z.string().exactOptional(),
        speed__lte: z.string().exactOptional(),
        speed__lt: z.string().exactOptional(),
        speed__gte: z.string().exactOptional(),
        speed__gt: z.string().exactOptional(),
        duplex__n: z.string().exactOptional(),
        mac_address__n: z.string().exactOptional(),
        mac_address__ic: z.string().exactOptional(),
        mac_address__nic: z.string().exactOptional(),
        mac_address__iew: z.string().exactOptional(),
        mac_address__niew: z.string().exactOptional(),
        mac_address__isw: z.string().exactOptional(),
        mac_address__nisw: z.string().exactOptional(),
        mac_address__ie: z.string().exactOptional(),
        mac_address__nie: z.string().exactOptional(),
        wwn__n: z.string().exactOptional(),
        wwn__ic: z.string().exactOptional(),
        wwn__nic: z.string().exactOptional(),
        wwn__iew: z.string().exactOptional(),
        wwn__niew: z.string().exactOptional(),
        wwn__isw: z.string().exactOptional(),
        wwn__nisw: z.string().exactOptional(),
        wwn__ie: z.string().exactOptional(),
        wwn__nie: z.string().exactOptional(),
        vrf_id__n: z.string().exactOptional(),
        vrf__n: z.string().exactOptional(),
        vdc_id__n: z.string().exactOptional(),
        vdc_identifier__n: z.string().exactOptional(),
        vdc__n: z.string().exactOptional(),
        l2vpn_id__n: z.string().exactOptional(),
        l2vpn__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/interfaces/', sValidator('json', WritableInterfaceSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/interfaces/', sValidator('json', WritableInterfaceSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/interfaces/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/interfaces/', sValidator('json', WritableInterfaceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/interfaces/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/interfaces/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableInterfaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/interfaces/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/interfaces/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableInterfaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interfaces/:id/trace/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-item-roles/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        color: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        color__n: z.string().exactOptional(),
        color__ic: z.string().exactOptional(),
        color__nic: z.string().exactOptional(),
        color__iew: z.string().exactOptional(),
        color__niew: z.string().exactOptional(),
        color__isw: z.string().exactOptional(),
        color__nisw: z.string().exactOptional(),
        color__ie: z.string().exactOptional(),
        color__nie: z.string().exactOptional(),
        color__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/inventory-item-roles/', sValidator('json', InventoryItemRoleSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/inventory-item-roles/', sValidator('json', InventoryItemRoleSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/inventory-item-roles/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/inventory-item-roles/', sValidator('json', InventoryItemRoleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/inventory-item-roles/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/inventory-item-roles/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', InventoryItemRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/inventory-item-roles/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/inventory-item-roles/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', InventoryItemRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-item-templates/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        part_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        component_type: z.string().exactOptional(),
        component_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        part_id__n: z.string().exactOptional(),
        part_id__ic: z.string().exactOptional(),
        part_id__nic: z.string().exactOptional(),
        part_id__iew: z.string().exactOptional(),
        part_id__niew: z.string().exactOptional(),
        part_id__isw: z.string().exactOptional(),
        part_id__nisw: z.string().exactOptional(),
        part_id__ie: z.string().exactOptional(),
        part_id__nie: z.string().exactOptional(),
        part_id__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        component_type__n: z.string().exactOptional(),
        component_id__n: z.string().exactOptional(),
        component_id__lte: z.string().exactOptional(),
        component_id__lt: z.string().exactOptional(),
        component_id__gte: z.string().exactOptional(),
        component_id__gt: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/inventory-item-templates/',
    sValidator('json', WritableInventoryItemTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/inventory-item-templates/',
    sValidator('json', WritableInventoryItemTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/inventory-item-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/inventory-item-templates/',
    sValidator('json', WritableInventoryItemTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-item-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/inventory-item-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableInventoryItemTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/inventory-item-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/inventory-item-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableInventoryItemTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-items/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        part_id: z.string().exactOptional(),
        asset_tag: z.string().exactOptional(),
        discovered: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        component_type: z.string().exactOptional(),
        component_id: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        part_id__n: z.string().exactOptional(),
        part_id__ic: z.string().exactOptional(),
        part_id__nic: z.string().exactOptional(),
        part_id__iew: z.string().exactOptional(),
        part_id__niew: z.string().exactOptional(),
        part_id__isw: z.string().exactOptional(),
        part_id__nisw: z.string().exactOptional(),
        part_id__ie: z.string().exactOptional(),
        part_id__nie: z.string().exactOptional(),
        part_id__empty: z.string().exactOptional(),
        asset_tag__n: z.string().exactOptional(),
        asset_tag__ic: z.string().exactOptional(),
        asset_tag__nic: z.string().exactOptional(),
        asset_tag__iew: z.string().exactOptional(),
        asset_tag__niew: z.string().exactOptional(),
        asset_tag__isw: z.string().exactOptional(),
        asset_tag__nisw: z.string().exactOptional(),
        asset_tag__ie: z.string().exactOptional(),
        asset_tag__nie: z.string().exactOptional(),
        asset_tag__empty: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        component_type__n: z.string().exactOptional(),
        component_id__n: z.string().exactOptional(),
        component_id__lte: z.string().exactOptional(),
        component_id__lt: z.string().exactOptional(),
        component_id__gte: z.string().exactOptional(),
        component_id__gt: z.string().exactOptional(),
        serial__n: z.string().exactOptional(),
        serial__ic: z.string().exactOptional(),
        serial__nic: z.string().exactOptional(),
        serial__iew: z.string().exactOptional(),
        serial__niew: z.string().exactOptional(),
        serial__isw: z.string().exactOptional(),
        serial__nisw: z.string().exactOptional(),
        serial__ie: z.string().exactOptional(),
        serial__nie: z.string().exactOptional(),
        serial__empty: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/inventory-items/', sValidator('json', WritableInventoryItemSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/inventory-items/', sValidator('json', WritableInventoryItemSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/inventory-items/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/inventory-items/', sValidator('json', WritableInventoryItemSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/inventory-items/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/inventory-items/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableInventoryItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/inventory-items/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/inventory-items/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableInventoryItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/locations/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        status: z.string().exactOptional(),
        description: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/locations/', sValidator('json', WritableLocationSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/locations/', sValidator('json', WritableLocationSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/locations/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/locations/', sValidator('json', WritableLocationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/locations/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/locations/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/locations/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/locations/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/manufacturers/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/manufacturers/', sValidator('json', ManufacturerSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/manufacturers/', sValidator('json', ManufacturerSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/manufacturers/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/manufacturers/', sValidator('json', ManufacturerSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/manufacturers/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/manufacturers/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', ManufacturerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/manufacturers/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/manufacturers/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', ManufacturerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-bay-templates/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/module-bay-templates/',
    sValidator('json', WritableModuleBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/module-bay-templates/',
    sValidator('json', WritableModuleBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/module-bay-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/module-bay-templates/',
    sValidator('json', WritableModuleBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-bay-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/module-bay-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableModuleBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/module-bay-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/module-bay-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableModuleBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-bays/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/module-bays/', sValidator('json', WritableModuleBaySchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/module-bays/', sValidator('json', WritableModuleBaySchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/module-bays/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/module-bays/', sValidator('json', WritableModuleBaySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/module-bays/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/module-bays/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableModuleBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/module-bays/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/module-bays/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableModuleBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-types/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        model: z.string().exactOptional(),
        part_number: z.string().exactOptional(),
        weight: z.string().exactOptional(),
        weight_unit: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        console_ports: z.string().exactOptional(),
        console_server_ports: z.string().exactOptional(),
        power_ports: z.string().exactOptional(),
        power_outlets: z.string().exactOptional(),
        interfaces: z.string().exactOptional(),
        pass_through_ports: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        model__n: z.string().exactOptional(),
        model__ic: z.string().exactOptional(),
        model__nic: z.string().exactOptional(),
        model__iew: z.string().exactOptional(),
        model__niew: z.string().exactOptional(),
        model__isw: z.string().exactOptional(),
        model__nisw: z.string().exactOptional(),
        model__ie: z.string().exactOptional(),
        model__nie: z.string().exactOptional(),
        model__empty: z.string().exactOptional(),
        part_number__n: z.string().exactOptional(),
        part_number__ic: z.string().exactOptional(),
        part_number__nic: z.string().exactOptional(),
        part_number__iew: z.string().exactOptional(),
        part_number__niew: z.string().exactOptional(),
        part_number__isw: z.string().exactOptional(),
        part_number__nisw: z.string().exactOptional(),
        part_number__ie: z.string().exactOptional(),
        part_number__nie: z.string().exactOptional(),
        part_number__empty: z.string().exactOptional(),
        weight__n: z.string().exactOptional(),
        weight__lte: z.string().exactOptional(),
        weight__lt: z.string().exactOptional(),
        weight__gte: z.string().exactOptional(),
        weight__gt: z.string().exactOptional(),
        weight_unit__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/module-types/', sValidator('json', WritableModuleTypeSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/module-types/', sValidator('json', WritableModuleTypeSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/module-types/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/module-types/', sValidator('json', WritableModuleTypeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/module-types/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/module-types/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableModuleTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/module-types/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/module-types/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableModuleTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/modules/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        status: z.string().exactOptional(),
        asset_tag: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        module_type_id: z.string().exactOptional(),
        module_type: z.string().exactOptional(),
        module_bay_id: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        asset_tag__n: z.string().exactOptional(),
        asset_tag__ic: z.string().exactOptional(),
        asset_tag__nic: z.string().exactOptional(),
        asset_tag__iew: z.string().exactOptional(),
        asset_tag__niew: z.string().exactOptional(),
        asset_tag__isw: z.string().exactOptional(),
        asset_tag__nisw: z.string().exactOptional(),
        asset_tag__ie: z.string().exactOptional(),
        asset_tag__nie: z.string().exactOptional(),
        asset_tag__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        module_type_id__n: z.string().exactOptional(),
        module_type__n: z.string().exactOptional(),
        module_bay_id__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        serial__n: z.string().exactOptional(),
        serial__ic: z.string().exactOptional(),
        serial__nic: z.string().exactOptional(),
        serial__iew: z.string().exactOptional(),
        serial__niew: z.string().exactOptional(),
        serial__isw: z.string().exactOptional(),
        serial__nisw: z.string().exactOptional(),
        serial__ie: z.string().exactOptional(),
        serial__nie: z.string().exactOptional(),
        serial__empty: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/modules/', sValidator('json', WritableModuleSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/modules/', sValidator('json', WritableModuleSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/modules/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/modules/', sValidator('json', WritableModuleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/modules/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/modules/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableModuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/modules/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/modules/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableModuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/platforms/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        napalm_driver: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        napalm_driver__n: z.string().exactOptional(),
        napalm_driver__ic: z.string().exactOptional(),
        napalm_driver__nic: z.string().exactOptional(),
        napalm_driver__iew: z.string().exactOptional(),
        napalm_driver__niew: z.string().exactOptional(),
        napalm_driver__isw: z.string().exactOptional(),
        napalm_driver__nisw: z.string().exactOptional(),
        napalm_driver__ie: z.string().exactOptional(),
        napalm_driver__nie: z.string().exactOptional(),
        napalm_driver__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/platforms/', sValidator('json', WritablePlatformSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/platforms/', sValidator('json', WritablePlatformSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/platforms/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/platforms/', sValidator('json', WritablePlatformSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/platforms/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/platforms/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritablePlatformSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/platforms/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/platforms/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritablePlatformSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-feeds/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        status: z.string().exactOptional(),
        type: z.string().exactOptional(),
        supply: z.string().exactOptional(),
        phase: z.string().exactOptional(),
        voltage: z.string().exactOptional(),
        amperage: z.string().exactOptional(),
        max_utilization: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        connected: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        power_panel_id: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        supply__n: z.string().exactOptional(),
        phase__n: z.string().exactOptional(),
        voltage__n: z.string().exactOptional(),
        voltage__lte: z.string().exactOptional(),
        voltage__lt: z.string().exactOptional(),
        voltage__gte: z.string().exactOptional(),
        voltage__gt: z.string().exactOptional(),
        amperage__n: z.string().exactOptional(),
        amperage__lte: z.string().exactOptional(),
        amperage__lt: z.string().exactOptional(),
        amperage__gte: z.string().exactOptional(),
        amperage__gt: z.string().exactOptional(),
        max_utilization__n: z.string().exactOptional(),
        max_utilization__lte: z.string().exactOptional(),
        max_utilization__lt: z.string().exactOptional(),
        max_utilization__gte: z.string().exactOptional(),
        max_utilization__gt: z.string().exactOptional(),
        cable_end__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        power_panel_id__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/power-feeds/', sValidator('json', WritablePowerFeedSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/power-feeds/', sValidator('json', WritablePowerFeedSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/power-feeds/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/power-feeds/', sValidator('json', WritablePowerFeedSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/power-feeds/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-feeds/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritablePowerFeedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-feeds/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-feeds/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritablePowerFeedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-feeds/:id/trace/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlet-templates/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        feed_leg: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        moduletype_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        feed_leg__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        moduletype_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-outlet-templates/',
    sValidator('json', WritablePowerOutletTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-outlet-templates/',
    sValidator('json', WritablePowerOutletTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/power-outlet-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/power-outlet-templates/',
    sValidator('json', WritablePowerOutletTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlet-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-outlet-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritablePowerOutletTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-outlet-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-outlet-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritablePowerOutletTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlets/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        feed_leg: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        module_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        connected: z.string().exactOptional(),
        type: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        feed_leg__n: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        cable_end__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        module_id__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/power-outlets/', sValidator('json', WritablePowerOutletSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/power-outlets/', sValidator('json', WritablePowerOutletSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/power-outlets/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/power-outlets/', sValidator('json', WritablePowerOutletSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/power-outlets/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-outlets/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritablePowerOutletSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-outlets/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-outlets/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritablePowerOutletSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlets/:id/trace/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-panels/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/power-panels/', sValidator('json', WritablePowerPanelSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/power-panels/', sValidator('json', WritablePowerPanelSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/power-panels/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/power-panels/', sValidator('json', WritablePowerPanelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/power-panels/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-panels/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritablePowerPanelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-panels/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-panels/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritablePowerPanelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-port-templates/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        maximum_draw: z.string().exactOptional(),
        allocated_draw: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        moduletype_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        maximum_draw__n: z.string().exactOptional(),
        maximum_draw__lte: z.string().exactOptional(),
        maximum_draw__lt: z.string().exactOptional(),
        maximum_draw__gte: z.string().exactOptional(),
        maximum_draw__gt: z.string().exactOptional(),
        allocated_draw__n: z.string().exactOptional(),
        allocated_draw__lte: z.string().exactOptional(),
        allocated_draw__lt: z.string().exactOptional(),
        allocated_draw__gte: z.string().exactOptional(),
        allocated_draw__gt: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        moduletype_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-port-templates/',
    sValidator('json', WritablePowerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-port-templates/',
    sValidator('json', WritablePowerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/power-port-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/power-port-templates/',
    sValidator('json', WritablePowerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritablePowerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritablePowerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-ports/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        maximum_draw: z.string().exactOptional(),
        allocated_draw: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        module_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        connected: z.string().exactOptional(),
        type: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        maximum_draw__n: z.string().exactOptional(),
        maximum_draw__lte: z.string().exactOptional(),
        maximum_draw__lt: z.string().exactOptional(),
        maximum_draw__gte: z.string().exactOptional(),
        maximum_draw__gt: z.string().exactOptional(),
        allocated_draw__n: z.string().exactOptional(),
        allocated_draw__lte: z.string().exactOptional(),
        allocated_draw__lt: z.string().exactOptional(),
        allocated_draw__gte: z.string().exactOptional(),
        allocated_draw__gt: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        cable_end__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        module_id__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/power-ports/', sValidator('json', WritablePowerPortSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/power-ports/', sValidator('json', WritablePowerPortSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/power-ports/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/power-ports/', sValidator('json', WritablePowerPortSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/power-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/power-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritablePowerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritablePowerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-ports/:id/trace/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-reservations/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        description: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        user: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        user_id__n: z.string().exactOptional(),
        user__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/rack-reservations/', sValidator('json', WritableRackReservationSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/rack-reservations/', sValidator('json', WritableRackReservationSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/rack-reservations/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/rack-reservations/', sValidator('json', WritableRackReservationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/rack-reservations/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/rack-reservations/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableRackReservationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rack-reservations/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/rack-reservations/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableRackReservationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-roles/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        color: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        color__n: z.string().exactOptional(),
        color__ic: z.string().exactOptional(),
        color__nic: z.string().exactOptional(),
        color__iew: z.string().exactOptional(),
        color__niew: z.string().exactOptional(),
        color__isw: z.string().exactOptional(),
        color__nisw: z.string().exactOptional(),
        color__ie: z.string().exactOptional(),
        color__nie: z.string().exactOptional(),
        color__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/rack-roles/', sValidator('json', RackRoleSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/rack-roles/', sValidator('json', RackRoleSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/rack-roles/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/rack-roles/', sValidator('json', RackRoleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/rack-roles/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/rack-roles/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', RackRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rack-roles/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/rack-roles/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', RackRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/racks/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        facility_id: z.string().exactOptional(),
        asset_tag: z.string().exactOptional(),
        u_height: z.string().exactOptional(),
        desc_units: z.string().exactOptional(),
        outer_width: z.string().exactOptional(),
        outer_depth: z.string().exactOptional(),
        outer_unit: z.string().exactOptional(),
        mounting_depth: z.string().exactOptional(),
        weight: z.string().exactOptional(),
        max_weight: z.string().exactOptional(),
        weight_unit: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        status: z.string().exactOptional(),
        type: z.string().exactOptional(),
        width: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        facility_id__n: z.string().exactOptional(),
        facility_id__ic: z.string().exactOptional(),
        facility_id__nic: z.string().exactOptional(),
        facility_id__iew: z.string().exactOptional(),
        facility_id__niew: z.string().exactOptional(),
        facility_id__isw: z.string().exactOptional(),
        facility_id__nisw: z.string().exactOptional(),
        facility_id__ie: z.string().exactOptional(),
        facility_id__nie: z.string().exactOptional(),
        facility_id__empty: z.string().exactOptional(),
        asset_tag__n: z.string().exactOptional(),
        asset_tag__ic: z.string().exactOptional(),
        asset_tag__nic: z.string().exactOptional(),
        asset_tag__iew: z.string().exactOptional(),
        asset_tag__niew: z.string().exactOptional(),
        asset_tag__isw: z.string().exactOptional(),
        asset_tag__nisw: z.string().exactOptional(),
        asset_tag__ie: z.string().exactOptional(),
        asset_tag__nie: z.string().exactOptional(),
        asset_tag__empty: z.string().exactOptional(),
        u_height__n: z.string().exactOptional(),
        u_height__lte: z.string().exactOptional(),
        u_height__lt: z.string().exactOptional(),
        u_height__gte: z.string().exactOptional(),
        u_height__gt: z.string().exactOptional(),
        outer_width__n: z.string().exactOptional(),
        outer_width__lte: z.string().exactOptional(),
        outer_width__lt: z.string().exactOptional(),
        outer_width__gte: z.string().exactOptional(),
        outer_width__gt: z.string().exactOptional(),
        outer_depth__n: z.string().exactOptional(),
        outer_depth__lte: z.string().exactOptional(),
        outer_depth__lt: z.string().exactOptional(),
        outer_depth__gte: z.string().exactOptional(),
        outer_depth__gt: z.string().exactOptional(),
        outer_unit__n: z.string().exactOptional(),
        mounting_depth__n: z.string().exactOptional(),
        mounting_depth__lte: z.string().exactOptional(),
        mounting_depth__lt: z.string().exactOptional(),
        mounting_depth__gte: z.string().exactOptional(),
        mounting_depth__gt: z.string().exactOptional(),
        weight__n: z.string().exactOptional(),
        weight__lte: z.string().exactOptional(),
        weight__lt: z.string().exactOptional(),
        weight__gte: z.string().exactOptional(),
        weight__gt: z.string().exactOptional(),
        max_weight__n: z.string().exactOptional(),
        max_weight__lte: z.string().exactOptional(),
        max_weight__lt: z.string().exactOptional(),
        max_weight__gte: z.string().exactOptional(),
        max_weight__gt: z.string().exactOptional(),
        weight_unit__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        width__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        serial__n: z.string().exactOptional(),
        serial__ic: z.string().exactOptional(),
        serial__nic: z.string().exactOptional(),
        serial__iew: z.string().exactOptional(),
        serial__niew: z.string().exactOptional(),
        serial__isw: z.string().exactOptional(),
        serial__nisw: z.string().exactOptional(),
        serial__ie: z.string().exactOptional(),
        serial__nie: z.string().exactOptional(),
        serial__empty: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/racks/', sValidator('json', WritableRackSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/racks/', sValidator('json', WritableRackSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/racks/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/racks/', sValidator('json', WritableRackSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/racks/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/racks/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableRackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/racks/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/racks/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableRackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/racks/:id/elevation/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        q: z.string().min(1).exactOptional(),
        face: z.enum(['front', 'rear']).default('front').exactOptional(),
        render: z.enum(['json', 'svg']).default('json').exactOptional(),
        unit_width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(220)
          .exactOptional(),
        unit_height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(22)
          .exactOptional(),
        legend_width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(30)
          .exactOptional(),
        margin_width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(15)
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        expand_devices: z.stringbool().default(true).exactOptional(),
        include_images: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-port-templates/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        color: z.string().exactOptional(),
        positions: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        moduletype_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        color__n: z.string().exactOptional(),
        color__ic: z.string().exactOptional(),
        color__nic: z.string().exactOptional(),
        color__iew: z.string().exactOptional(),
        color__niew: z.string().exactOptional(),
        color__isw: z.string().exactOptional(),
        color__nisw: z.string().exactOptional(),
        color__ie: z.string().exactOptional(),
        color__nie: z.string().exactOptional(),
        color__empty: z.string().exactOptional(),
        positions__n: z.string().exactOptional(),
        positions__lte: z.string().exactOptional(),
        positions__lt: z.string().exactOptional(),
        positions__gte: z.string().exactOptional(),
        positions__gt: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
        moduletype_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/rear-port-templates/', sValidator('json', WritableRearPortTemplateSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/rear-port-templates/', sValidator('json', WritableRearPortTemplateSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/rear-port-templates/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/rear-port-templates/',
    sValidator('json', WritableRearPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/rear-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableRearPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rear-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/rear-port-templates/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableRearPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-ports/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        type: z.string().exactOptional(),
        color: z.string().exactOptional(),
        positions: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        module_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        color__n: z.string().exactOptional(),
        color__ic: z.string().exactOptional(),
        color__nic: z.string().exactOptional(),
        color__iew: z.string().exactOptional(),
        color__niew: z.string().exactOptional(),
        color__isw: z.string().exactOptional(),
        color__nisw: z.string().exactOptional(),
        color__ie: z.string().exactOptional(),
        color__nie: z.string().exactOptional(),
        color__empty: z.string().exactOptional(),
        positions__n: z.string().exactOptional(),
        positions__lte: z.string().exactOptional(),
        positions__lt: z.string().exactOptional(),
        positions__gte: z.string().exactOptional(),
        positions__gt: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        cable_end__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        module_id__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/rear-ports/', sValidator('json', WritableRearPortSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/rear-ports/', sValidator('json', WritableRearPortSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/rear-ports/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/rear-ports/', sValidator('json', WritableRearPortSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/rear-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/rear-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableRearPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rear-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/rear-ports/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableRearPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-ports/:id/paths/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/regions/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/regions/', sValidator('json', WritableRegionSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/regions/', sValidator('json', WritableRegionSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/regions/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/regions/', sValidator('json', WritableRegionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/regions/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/regions/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/regions/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/regions/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/site-groups/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/site-groups/', sValidator('json', WritableSiteGroupSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/site-groups/', sValidator('json', WritableSiteGroupSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/site-groups/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/site-groups/', sValidator('json', WritableSiteGroupSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/site-groups/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/site-groups/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableSiteGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/site-groups/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/site-groups/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableSiteGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/sites/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        facility: z.string().exactOptional(),
        latitude: z.string().exactOptional(),
        longitude: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        status: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        asn: z.string().exactOptional(),
        asn_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        facility__n: z.string().exactOptional(),
        facility__ic: z.string().exactOptional(),
        facility__nic: z.string().exactOptional(),
        facility__iew: z.string().exactOptional(),
        facility__niew: z.string().exactOptional(),
        facility__isw: z.string().exactOptional(),
        facility__nisw: z.string().exactOptional(),
        facility__ie: z.string().exactOptional(),
        facility__nie: z.string().exactOptional(),
        facility__empty: z.string().exactOptional(),
        latitude__n: z.string().exactOptional(),
        latitude__lte: z.string().exactOptional(),
        latitude__lt: z.string().exactOptional(),
        latitude__gte: z.string().exactOptional(),
        latitude__gt: z.string().exactOptional(),
        longitude__n: z.string().exactOptional(),
        longitude__lte: z.string().exactOptional(),
        longitude__lt: z.string().exactOptional(),
        longitude__gte: z.string().exactOptional(),
        longitude__gt: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        asn__n: z.string().exactOptional(),
        asn_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/sites/', sValidator('json', WritableSiteSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/sites/', sValidator('json', WritableSiteSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/sites/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/sites/', sValidator('json', WritableSiteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/sites/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/sites/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableSiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/sites/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/sites/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableSiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-chassis/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        name: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        master_id: z.string().exactOptional(),
        master: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        domain__n: z.string().exactOptional(),
        domain__ic: z.string().exactOptional(),
        domain__nic: z.string().exactOptional(),
        domain__iew: z.string().exactOptional(),
        domain__niew: z.string().exactOptional(),
        domain__isw: z.string().exactOptional(),
        domain__nisw: z.string().exactOptional(),
        domain__ie: z.string().exactOptional(),
        domain__nie: z.string().exactOptional(),
        domain__empty: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        master_id__n: z.string().exactOptional(),
        master__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/dcim/virtual-chassis/', sValidator('json', WritableVirtualChassisSchema), (c) => { throw new Error('Not implemented') })
  .post('/dcim/virtual-chassis/', sValidator('json', WritableVirtualChassisSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dcim/virtual-chassis/', (c) => { throw new Error('Not implemented') })
  .patch('/dcim/virtual-chassis/', sValidator('json', WritableVirtualChassisSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dcim/virtual-chassis/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/virtual-chassis/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableVirtualChassisSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/virtual-chassis/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/virtual-chassis/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableVirtualChassisSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-device-contexts/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        name: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        status: z.string().exactOptional(),
        has_primary_ip: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/virtual-device-contexts/',
    sValidator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/virtual-device-contexts/',
    sValidator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dcim/virtual-device-contexts/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/dcim/virtual-device-contexts/',
    sValidator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-device-contexts/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dcim/virtual-device-contexts/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/virtual-device-contexts/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/virtual-device-contexts/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
