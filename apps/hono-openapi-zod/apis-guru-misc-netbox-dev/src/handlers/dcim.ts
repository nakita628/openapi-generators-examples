import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CableSchema,
  CableTerminationSchema,
  ConsolePortSchema,
  ConsolePortTemplateSchema,
  ConsoleServerPortSchema,
  ConsoleServerPortTemplateSchema,
  DeviceSchema,
  DeviceBaySchema,
  DeviceBayTemplateSchema,
  DeviceNAPALMSchema,
  DeviceRoleSchema,
  DeviceTypeSchema,
  DeviceWithConfigContextSchema,
  FrontPortSchema,
  FrontPortTemplateSchema,
  InterfaceSchema,
  InterfaceTemplateSchema,
  InventoryItemSchema,
  InventoryItemRoleSchema,
  InventoryItemTemplateSchema,
  LocationSchema,
  ManufacturerSchema,
  ModuleSchema,
  ModuleBaySchema,
  ModuleBayTemplateSchema,
  ModuleTypeSchema,
  PlatformSchema,
  PowerFeedSchema,
  PowerOutletSchema,
  PowerOutletTemplateSchema,
  PowerPanelSchema,
  PowerPortSchema,
  PowerPortTemplateSchema,
  RackSchema,
  RackReservationSchema,
  RackRoleSchema,
  RackUnitSchema,
  RearPortSchema,
  RearPortTemplateSchema,
  RegionSchema,
  SiteSchema,
  SiteGroupSchema,
  VirtualChassisSchema,
  VirtualDeviceContextSchema,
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
    describeRoute({
      description: '',
      operationId: 'dcim_cable-terminations_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(CableTerminationSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/cable-terminations/',
    describeRoute({
      description: '',
      operationId: 'dcim_cable-terminations_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CableTerminationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', CableTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/cable-terminations/',
    describeRoute({
      description: '',
      operationId: 'dcim_cable-terminations_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CableTerminationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', CableTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/cable-terminations/',
    describeRoute({
      description: '',
      operationId: 'dcim_cable-terminations_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/cable-terminations/',
    describeRoute({
      description: '',
      operationId: 'dcim_cable-terminations_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CableTerminationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', CableTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/cable-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_cable-terminations_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CableTerminationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_cable-terminations_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CableTerminationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', CableTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/cable-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_cable-terminations_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_cable-terminations_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CableTerminationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', CableTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/cables/',
    describeRoute({
      description: '',
      operationId: 'dcim_cables_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(CableSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/cables/',
    describeRoute({
      description: '',
      operationId: 'dcim_cables_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CableSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableCableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/cables/',
    describeRoute({
      description: '',
      operationId: 'dcim_cables_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CableSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableCableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/cables/',
    describeRoute({
      description: '',
      operationId: 'dcim_cables_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/cables/',
    describeRoute({
      description: '',
      operationId: 'dcim_cables_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CableSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableCableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/cables/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_cables_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CableSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_cables_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CableSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableCableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/cables/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_cables_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_cables_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CableSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableCableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/connected-device/',
    describeRoute({
      description:
        'This endpoint allows a user to determine what device (if any) is connected to a given peer device and peer\ninterface. This is useful in a situation where a device boots with no configuration, but can detect its neighbors\nvia a protocol such as LLDP. Two query parameters must be included in the request:\n\n* `peer_device`: The name of the peer device\n* `peer_interface`: The name of the peer interface',
      operationId: 'dcim_connected-device_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('query', z.object({ peer_device: z.string(), peer_interface: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-port-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ConsolePortTemplateSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-port-templates_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsolePortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableConsolePortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-port-templates_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ConsolePortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableConsolePortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-port-templates_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/console-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-port-templates_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsolePortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableConsolePortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-port-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-port-templates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsolePortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-port-templates_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsolePortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableConsolePortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-port-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-port-templates_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-port-templates_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsolePortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableConsolePortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-ports_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ConsolePortSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    '/dcim/console-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-ports_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsolePortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableConsolePortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-ports_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ConsolePortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableConsolePortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-ports_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/console-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-ports_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsolePortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableConsolePortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-ports/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-ports_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsolePortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-ports_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsolePortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableConsolePortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-ports/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-ports_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-ports_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsolePortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableConsolePortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-ports/:id/trace/',
    describeRoute({
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_console-ports_trace',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsolePortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-port-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ConsoleServerPortTemplateSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-port-templates_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsoleServerPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableConsoleServerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-server-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-port-templates_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ConsoleServerPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableConsoleServerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-server-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-port-templates_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/console-server-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-port-templates_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsoleServerPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableConsoleServerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-port-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-port-templates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsoleServerPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-port-templates_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsoleServerPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableConsoleServerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-server-port-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-port-templates_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-port-templates_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsoleServerPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableConsoleServerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-ports_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ConsoleServerPortSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-ports_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsoleServerPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableConsoleServerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-server-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-ports_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ConsoleServerPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableConsoleServerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-server-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-ports_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/console-server-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-ports_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsoleServerPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableConsoleServerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-ports/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-ports_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsoleServerPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-ports_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsoleServerPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableConsoleServerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/console-server-ports/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-ports_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-ports_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsoleServerPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableConsoleServerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-ports/:id/trace/',
    describeRoute({
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_console-server-ports_trace',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsoleServerPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-bay-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(DeviceBayTemplateSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-bay-templates_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceBayTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableDeviceBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/device-bay-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bay-templates_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DeviceBayTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableDeviceBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-bay-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bay-templates_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/device-bay-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bay-templates_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceBayTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableDeviceBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bay-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bay-templates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceBayTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-bay-templates_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceBayTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableDeviceBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-bay-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bay-templates_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-bay-templates_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceBayTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableDeviceBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bays/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bays_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(DeviceBaySchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/device-bays/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bays_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceBaySchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableDeviceBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/device-bays/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bays_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DeviceBaySchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableDeviceBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-bays/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bays_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/device-bays/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bays_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceBaySchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableDeviceBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bays/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bays_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceBaySchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-bays_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceBaySchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableDeviceBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-bays/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bays_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-bays_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceBaySchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableDeviceBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-roles_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(DeviceRoleSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/device-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-roles_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', DeviceRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/device-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-roles_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DeviceRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', DeviceRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-roles_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/device-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-roles_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', DeviceRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-roles_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-roles_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', DeviceRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-roles_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-roles_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', DeviceRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-types/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-types_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(DeviceTypeSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/device-types/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-types_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceTypeSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableDeviceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/device-types/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-types_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DeviceTypeSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableDeviceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-types/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-types_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/device-types/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-types_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceTypeSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableDeviceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-types/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-types_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceTypeSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-types_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceTypeSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableDeviceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/device-types/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-types_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-types_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceTypeSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableDeviceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/devices/',
    describeRoute({
      description: '',
      operationId: 'dcim_devices_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(DeviceWithConfigContextSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/devices/',
    describeRoute({
      description: '',
      operationId: 'dcim_devices_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceWithConfigContextSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableDeviceWithConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/devices/',
    describeRoute({
      description: '',
      operationId: 'dcim_devices_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DeviceWithConfigContextSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableDeviceWithConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/devices/',
    describeRoute({
      description: '',
      operationId: 'dcim_devices_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/devices/',
    describeRoute({
      description: '',
      operationId: 'dcim_devices_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceWithConfigContextSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableDeviceWithConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/devices/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_devices_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceWithConfigContextSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_devices_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceWithConfigContextSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableDeviceWithConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/devices/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_devices_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_devices_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceWithConfigContextSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableDeviceWithConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/devices/:id/napalm/',
    describeRoute({
      description: 'Execute a NAPALM method on a Device',
      operationId: 'dcim_devices_napalm',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceNAPALMSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ method: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-port-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(FrontPortTemplateSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_front-port-templates_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FrontPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableFrontPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/front-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-port-templates_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FrontPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableFrontPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/front-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-port-templates_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/front-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-port-templates_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FrontPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableFrontPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-port-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-port-templates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FrontPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_front-port-templates_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FrontPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableFrontPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/front-port-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-port-templates_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_front-port-templates_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FrontPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableFrontPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-ports_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(FrontPortSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/front-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-ports_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FrontPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableFrontPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/front-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-ports_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FrontPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableFrontPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/front-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-ports_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/front-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-ports_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FrontPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableFrontPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-ports/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-ports_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FrontPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_front-ports_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FrontPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableFrontPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/front-ports/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-ports_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_front-ports_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FrontPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableFrontPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-ports/:id/paths/',
    describeRoute({
      description: 'Return all CablePaths which traverse a given pass-through port.',
      operationId: 'dcim_front-ports_paths',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FrontPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_interface-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(InterfaceTemplateSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/interface-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_interface-templates_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InterfaceTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableInterfaceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/interface-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_interface-templates_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InterfaceTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableInterfaceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/interface-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_interface-templates_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/interface-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_interface-templates_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InterfaceTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableInterfaceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interface-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_interface-templates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InterfaceTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_interface-templates_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InterfaceTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableInterfaceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/interface-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_interface-templates_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_interface-templates_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InterfaceTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableInterfaceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interfaces/',
    describeRoute({
      description: '',
      operationId: 'dcim_interfaces_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(InterfaceSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/interfaces/',
    describeRoute({
      description: '',
      operationId: 'dcim_interfaces_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InterfaceSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableInterfaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/interfaces/',
    describeRoute({
      description: '',
      operationId: 'dcim_interfaces_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InterfaceSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableInterfaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/interfaces/',
    describeRoute({
      description: '',
      operationId: 'dcim_interfaces_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/interfaces/',
    describeRoute({
      description: '',
      operationId: 'dcim_interfaces_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InterfaceSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableInterfaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interfaces/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_interfaces_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InterfaceSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_interfaces_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InterfaceSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableInterfaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/interfaces/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_interfaces_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_interfaces_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InterfaceSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableInterfaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interfaces/:id/trace/',
    describeRoute({
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_interfaces_trace',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InterfaceSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-roles_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(InventoryItemRoleSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/inventory-item-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-roles_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryItemRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', InventoryItemRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/inventory-item-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-roles_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InventoryItemRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', InventoryItemRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/inventory-item-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-roles_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/inventory-item-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-roles_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryItemRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', InventoryItemRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-item-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-roles_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryItemRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-roles_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryItemRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', InventoryItemRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/inventory-item-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-roles_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-roles_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryItemRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', InventoryItemRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-item-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(InventoryItemTemplateSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-templates_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryItemTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableInventoryItemTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/inventory-item-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-templates_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InventoryItemTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableInventoryItemTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/inventory-item-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-templates_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/inventory-item-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-templates_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryItemTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableInventoryItemTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-item-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-templates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryItemTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-templates_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryItemTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableInventoryItemTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/inventory-item-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-templates_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-templates_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryItemTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableInventoryItemTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-items/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-items_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(InventoryItemSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/inventory-items/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-items_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryItemSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableInventoryItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/inventory-items/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-items_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InventoryItemSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableInventoryItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/inventory-items/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-items_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/inventory-items/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-items_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryItemSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableInventoryItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-items/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-items_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryItemSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-items_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryItemSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableInventoryItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/inventory-items/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-items_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-items_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryItemSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableInventoryItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/locations/',
    describeRoute({
      description: '',
      operationId: 'dcim_locations_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(LocationSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/locations/',
    describeRoute({
      description: '',
      operationId: 'dcim_locations_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LocationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/locations/',
    describeRoute({
      description: '',
      operationId: 'dcim_locations_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LocationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/locations/',
    describeRoute({
      description: '',
      operationId: 'dcim_locations_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/locations/',
    describeRoute({
      description: '',
      operationId: 'dcim_locations_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LocationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/locations/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_locations_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LocationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_locations_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LocationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/locations/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_locations_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_locations_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LocationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/manufacturers/',
    describeRoute({
      description: '',
      operationId: 'dcim_manufacturers_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ManufacturerSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/manufacturers/',
    describeRoute({
      description: '',
      operationId: 'dcim_manufacturers_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ManufacturerSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', ManufacturerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/manufacturers/',
    describeRoute({
      description: '',
      operationId: 'dcim_manufacturers_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ManufacturerSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', ManufacturerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/manufacturers/',
    describeRoute({
      description: '',
      operationId: 'dcim_manufacturers_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/manufacturers/',
    describeRoute({
      description: '',
      operationId: 'dcim_manufacturers_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ManufacturerSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', ManufacturerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/manufacturers/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_manufacturers_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ManufacturerSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_manufacturers_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ManufacturerSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', ManufacturerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/manufacturers/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_manufacturers_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_manufacturers_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ManufacturerSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', ManufacturerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-bay-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bay-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ModuleBayTemplateSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_module-bay-templates_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleBayTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableModuleBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/module-bay-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bay-templates_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ModuleBayTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableModuleBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/module-bay-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bay-templates_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/module-bay-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bay-templates_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleBayTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableModuleBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-bay-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bay-templates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleBayTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_module-bay-templates_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleBayTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableModuleBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/module-bay-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bay-templates_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_module-bay-templates_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleBayTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableModuleBayTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-bays/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bays_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ModuleBaySchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/module-bays/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bays_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleBaySchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableModuleBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/module-bays/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bays_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ModuleBaySchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableModuleBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/module-bays/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bays_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/module-bays/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bays_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleBaySchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableModuleBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-bays/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bays_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleBaySchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_module-bays_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleBaySchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableModuleBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/module-bays/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bays_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_module-bays_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleBaySchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableModuleBaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-types/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-types_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ModuleTypeSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/module-types/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-types_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleTypeSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableModuleTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/module-types/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-types_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ModuleTypeSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableModuleTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/module-types/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-types_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/module-types/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-types_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleTypeSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableModuleTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-types/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-types_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleTypeSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_module-types_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleTypeSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableModuleTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/module-types/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-types_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_module-types_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleTypeSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableModuleTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/modules/',
    describeRoute({
      description: '',
      operationId: 'dcim_modules_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ModuleSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/modules/',
    describeRoute({
      description: '',
      operationId: 'dcim_modules_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableModuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/modules/',
    describeRoute({
      description: '',
      operationId: 'dcim_modules_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ModuleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableModuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/modules/',
    describeRoute({
      description: '',
      operationId: 'dcim_modules_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/modules/',
    describeRoute({
      description: '',
      operationId: 'dcim_modules_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableModuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/modules/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_modules_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_modules_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableModuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/modules/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_modules_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_modules_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModuleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableModuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/platforms/',
    describeRoute({
      description: '',
      operationId: 'dcim_platforms_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(PlatformSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/platforms/',
    describeRoute({
      description: '',
      operationId: 'dcim_platforms_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlatformSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePlatformSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/platforms/',
    describeRoute({
      description: '',
      operationId: 'dcim_platforms_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PlatformSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePlatformSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/platforms/',
    describeRoute({
      description: '',
      operationId: 'dcim_platforms_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/platforms/',
    describeRoute({
      description: '',
      operationId: 'dcim_platforms_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlatformSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePlatformSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/platforms/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_platforms_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlatformSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_platforms_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlatformSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritablePlatformSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/platforms/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_platforms_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_platforms_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlatformSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritablePlatformSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-feeds/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-feeds_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(PowerFeedSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/power-feeds/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-feeds_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerFeedSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerFeedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-feeds/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-feeds_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PowerFeedSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerFeedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-feeds/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-feeds_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-feeds/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-feeds_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerFeedSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerFeedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-feeds/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-feeds_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerFeedSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-feeds_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerFeedSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritablePowerFeedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-feeds/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-feeds_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-feeds_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerFeedSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritablePowerFeedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-feeds/:id/trace/',
    describeRoute({
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_power-feeds_trace',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerFeedSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlet-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(PowerOutletTemplateSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlet-templates_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerOutletTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerOutletTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-outlet-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlet-templates_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PowerOutletTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerOutletTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-outlet-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlet-templates_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-outlet-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlet-templates_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerOutletTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerOutletTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlet-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlet-templates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerOutletTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlet-templates_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerOutletTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritablePowerOutletTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-outlet-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlet-templates_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlet-templates_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerOutletTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritablePowerOutletTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlets/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlets_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(PowerOutletSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/power-outlets/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlets_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerOutletSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerOutletSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-outlets/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlets_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PowerOutletSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerOutletSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-outlets/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlets_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-outlets/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlets_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerOutletSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerOutletSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlets/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlets_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerOutletSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlets_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerOutletSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritablePowerOutletSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-outlets/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlets_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlets_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerOutletSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritablePowerOutletSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlets/:id/trace/',
    describeRoute({
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_power-outlets_trace',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerOutletSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-panels_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(PowerPanelSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/power-panels/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-panels_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerPanelSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerPanelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-panels/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-panels_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PowerPanelSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerPanelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-panels/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-panels_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-panels/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-panels_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerPanelSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerPanelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-panels/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-panels_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerPanelSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-panels_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerPanelSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritablePowerPanelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-panels/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-panels_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-panels_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerPanelSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritablePowerPanelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-port-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(PowerPortTemplateSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-port-templates_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-port-templates_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PowerPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-port-templates_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-port-templates_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-port-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-port-templates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-port-templates_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritablePowerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-port-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-port-templates_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-port-templates_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritablePowerPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-ports_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(PowerPortSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/power-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-ports_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-ports_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PowerPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-ports_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/power-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-ports_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritablePowerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-ports/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-ports_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-ports_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritablePowerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/power-ports/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-ports_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-ports_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritablePowerPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-ports/:id/trace/',
    describeRoute({
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_power-ports_trace',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PowerPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_rack-reservations_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(RackReservationSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/rack-reservations/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-reservations_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackReservationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableRackReservationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/rack-reservations/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-reservations_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RackReservationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableRackReservationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rack-reservations/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-reservations_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/rack-reservations/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-reservations_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackReservationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableRackReservationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-reservations/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-reservations_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackReservationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_rack-reservations_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackReservationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableRackReservationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rack-reservations/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-reservations_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_rack-reservations_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackReservationSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableRackReservationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-roles_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(RackRoleSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/rack-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-roles_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', RackRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/rack-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-roles_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RackRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', RackRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rack-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-roles_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/rack-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-roles_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', RackRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-roles_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_rack-roles_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', RackRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rack-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-roles_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_rack-roles_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackRoleSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', RackRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/racks/',
    describeRoute({
      description: '',
      operationId: 'dcim_racks_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(RackSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/racks/',
    describeRoute({
      description: '',
      operationId: 'dcim_racks_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableRackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/racks/',
    describeRoute({
      description: '',
      operationId: 'dcim_racks_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RackSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableRackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/racks/',
    describeRoute({
      description: '',
      operationId: 'dcim_racks_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/racks/',
    describeRoute({
      description: '',
      operationId: 'dcim_racks_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableRackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/racks/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_racks_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_racks_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableRackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/racks/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_racks_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_racks_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableRackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/racks/:id/elevation/',
    describeRoute({
      description:
        'Rack elevation representing the list of rack units. Also supports rendering the elevation as an SVG.',
      operationId: 'dcim_racks_elevation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(RackUnitSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_rear-port-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(RearPortTemplateSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/rear-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-port-templates_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RearPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableRearPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/rear-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-port-templates_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RearPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableRearPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rear-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-port-templates_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/rear-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-port-templates_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RearPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableRearPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-port-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-port-templates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RearPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_rear-port-templates_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RearPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableRearPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rear-port-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-port-templates_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_rear-port-templates_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RearPortTemplateSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableRearPortTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-ports_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(RearPortSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/rear-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-ports_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RearPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableRearPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/rear-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-ports_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RearPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableRearPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rear-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-ports_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/rear-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-ports_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RearPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableRearPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-ports/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-ports_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RearPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_rear-ports_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RearPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableRearPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rear-ports/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-ports_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_rear-ports_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RearPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableRearPortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-ports/:id/paths/',
    describeRoute({
      description: 'Return all CablePaths which traverse a given pass-through port.',
      operationId: 'dcim_rear-ports_paths',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RearPortSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_regions_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(RegionSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/regions/',
    describeRoute({
      description: '',
      operationId: 'dcim_regions_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegionSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/regions/',
    describeRoute({
      description: '',
      operationId: 'dcim_regions_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RegionSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/regions/',
    describeRoute({
      description: '',
      operationId: 'dcim_regions_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/regions/',
    describeRoute({
      description: '',
      operationId: 'dcim_regions_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegionSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/regions/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_regions_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegionSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_regions_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegionSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/regions/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_regions_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_regions_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegionSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/site-groups/',
    describeRoute({
      description: '',
      operationId: 'dcim_site-groups_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(SiteGroupSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/site-groups/',
    describeRoute({
      description: '',
      operationId: 'dcim_site-groups_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteGroupSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableSiteGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/site-groups/',
    describeRoute({
      description: '',
      operationId: 'dcim_site-groups_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SiteGroupSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableSiteGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/site-groups/',
    describeRoute({
      description: '',
      operationId: 'dcim_site-groups_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/site-groups/',
    describeRoute({
      description: '',
      operationId: 'dcim_site-groups_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteGroupSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableSiteGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/site-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_site-groups_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteGroupSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_site-groups_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteGroupSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableSiteGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/site-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_site-groups_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_site-groups_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteGroupSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableSiteGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/sites/',
    describeRoute({
      description: '',
      operationId: 'dcim_sites_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(SiteSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/sites/',
    describeRoute({
      description: '',
      operationId: 'dcim_sites_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableSiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/sites/',
    describeRoute({
      description: '',
      operationId: 'dcim_sites_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableSiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/sites/',
    describeRoute({
      description: '',
      operationId: 'dcim_sites_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/sites/',
    describeRoute({
      description: '',
      operationId: 'dcim_sites_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableSiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/sites/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_sites_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_sites_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableSiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/sites/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_sites_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_sites_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableSiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-chassis/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-chassis_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(VirtualChassisSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
  .put(
    '/dcim/virtual-chassis/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-chassis_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VirtualChassisSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableVirtualChassisSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/virtual-chassis/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-chassis_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(VirtualChassisSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableVirtualChassisSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/virtual-chassis/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-chassis_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/virtual-chassis/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-chassis_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VirtualChassisSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableVirtualChassisSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-chassis/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-chassis_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VirtualChassisSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-chassis_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VirtualChassisSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableVirtualChassisSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/virtual-chassis/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-chassis_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-chassis_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VirtualChassisSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableVirtualChassisSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-device-contexts/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-device-contexts_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(VirtualDeviceContextSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-device-contexts_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VirtualDeviceContextSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/virtual-device-contexts/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-device-contexts_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(VirtualDeviceContextSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/virtual-device-contexts/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-device-contexts_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dcim/virtual-device-contexts/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-device-contexts_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VirtualDeviceContextSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-device-contexts/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-device-contexts_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VirtualDeviceContextSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-device-contexts_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VirtualDeviceContextSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/virtual-device-contexts/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-device-contexts_delete',
      responses: { '204': { description: '' } },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-device-contexts_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VirtualDeviceContextSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
