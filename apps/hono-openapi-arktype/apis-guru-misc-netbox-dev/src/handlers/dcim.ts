import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(CableTerminationSchema).array(),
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
      type({
        'id?': 'string',
        'cable?': 'string',
        'cable_end?': 'string',
        'termination_type?': 'string',
        'termination_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'cable__n?': 'string',
        'cable_end__n?': 'string',
        'termination_type__n?': 'string',
        'termination_id__n?': 'string',
        'termination_id__lte?': 'string',
        'termination_id__lt?': 'string',
        'termination_id__gte?': 'string',
        'termination_id__gt?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(CableSchema).array(),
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
      type({
        'id?': 'string',
        'label?': 'string',
        'length?': 'string',
        'length_unit?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'termination_a_type?': 'string',
        'termination_a_id?': 'string',
        'termination_b_type?': 'string',
        'termination_b_id?': 'string',
        'type?': 'string',
        'status?': 'string',
        'color?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'rack_id?': 'string',
        'rack?': 'string',
        'location_id?': 'string',
        'location?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'label__n?': 'string',
        'label__ic?': 'string',
        'label__nic?': 'string',
        'label__iew?': 'string',
        'label__niew?': 'string',
        'label__isw?': 'string',
        'label__nisw?': 'string',
        'label__ie?': 'string',
        'label__nie?': 'string',
        'label__empty?': 'string',
        'length__n?': 'string',
        'length__lte?': 'string',
        'length__lt?': 'string',
        'length__gte?': 'string',
        'length__gt?': 'string',
        'length_unit__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'termination_a_type__n?': 'string',
        'termination_a_id__n?': 'string',
        'termination_a_id__lte?': 'string',
        'termination_a_id__lt?': 'string',
        'termination_a_id__gte?': 'string',
        'termination_a_id__gt?': 'string',
        'termination_b_type__n?': 'string',
        'termination_b_id__n?': 'string',
        'termination_b_id__lte?': 'string',
        'termination_b_id__lt?': 'string',
        'termination_b_id__gte?': 'string',
        'termination_b_id__gt?': 'string',
        'type__n?': 'string',
        'status__n?': 'string',
        'color__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator('query', type({ peer_device: 'string', peer_interface: 'string' })),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ConsolePortTemplateSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'type?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'devicetype_id?': 'string',
        'moduletype_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'type__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'devicetype_id__n?': 'string',
        'moduletype_id__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ConsolePortSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'label?': 'string',
        'description?': 'string',
        'cable_end?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'location_id?': 'string',
        'location?': 'string',
        'rack_id?': 'string',
        'rack?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'virtual_chassis_id?': 'string',
        'virtual_chassis?': 'string',
        'module_id?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'tag?': 'string',
        'cabled?': 'string',
        'occupied?': 'string',
        'connected?': 'string',
        'type?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'label__n?': 'string',
        'label__ic?': 'string',
        'label__nic?': 'string',
        'label__iew?': 'string',
        'label__niew?': 'string',
        'label__isw?': 'string',
        'label__nisw?': 'string',
        'label__ie?': 'string',
        'label__nie?': 'string',
        'label__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'cable_end__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'location_id__n?': 'string',
        'location__n?': 'string',
        'rack_id__n?': 'string',
        'rack__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'virtual_chassis_id__n?': 'string',
        'virtual_chassis__n?': 'string',
        'module_id__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'type__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ConsoleServerPortTemplateSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'type?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'devicetype_id?': 'string',
        'moduletype_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'type__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'devicetype_id__n?': 'string',
        'moduletype_id__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ConsoleServerPortSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'label?': 'string',
        'description?': 'string',
        'cable_end?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'location_id?': 'string',
        'location?': 'string',
        'rack_id?': 'string',
        'rack?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'virtual_chassis_id?': 'string',
        'virtual_chassis?': 'string',
        'module_id?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'tag?': 'string',
        'cabled?': 'string',
        'occupied?': 'string',
        'connected?': 'string',
        'type?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'label__n?': 'string',
        'label__ic?': 'string',
        'label__nic?': 'string',
        'label__iew?': 'string',
        'label__niew?': 'string',
        'label__isw?': 'string',
        'label__nisw?': 'string',
        'label__ie?': 'string',
        'label__nie?': 'string',
        'label__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'cable_end__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'location_id__n?': 'string',
        'location__n?': 'string',
        'rack_id__n?': 'string',
        'rack__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'virtual_chassis_id__n?': 'string',
        'virtual_chassis__n?': 'string',
        'module_id__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'type__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(DeviceBayTemplateSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'devicetype_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'devicetype_id__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(DeviceBaySchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'label?': 'string',
        'description?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'location_id?': 'string',
        'location?': 'string',
        'rack_id?': 'string',
        'rack?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'virtual_chassis_id?': 'string',
        'virtual_chassis?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'tag?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'label__n?': 'string',
        'label__ic?': 'string',
        'label__nic?': 'string',
        'label__iew?': 'string',
        'label__niew?': 'string',
        'label__isw?': 'string',
        'label__nisw?': 'string',
        'label__ie?': 'string',
        'label__nie?': 'string',
        'label__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'location_id__n?': 'string',
        'location__n?': 'string',
        'rack_id__n?': 'string',
        'rack__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'virtual_chassis_id__n?': 'string',
        'virtual_chassis__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(DeviceRoleSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'color?': 'string',
        'vm_role?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'color__n?': 'string',
        'color__ic?': 'string',
        'color__nic?': 'string',
        'color__iew?': 'string',
        'color__niew?': 'string',
        'color__isw?': 'string',
        'color__nisw?': 'string',
        'color__ie?': 'string',
        'color__nie?': 'string',
        'color__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(DeviceTypeSchema).array(),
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
      type({
        'id?': 'string',
        'model?': 'string',
        'slug?': 'string',
        'part_number?': 'string',
        'u_height?': 'string',
        'is_full_depth?': 'string',
        'subdevice_role?': 'string',
        'airflow?': 'string',
        'weight?': 'string',
        'weight_unit?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'manufacturer_id?': 'string',
        'manufacturer?': 'string',
        'has_front_image?': 'string',
        'has_rear_image?': 'string',
        'console_ports?': 'string',
        'console_server_ports?': 'string',
        'power_ports?': 'string',
        'power_outlets?': 'string',
        'interfaces?': 'string',
        'pass_through_ports?': 'string',
        'module_bays?': 'string',
        'device_bays?': 'string',
        'inventory_items?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'model__n?': 'string',
        'model__ic?': 'string',
        'model__nic?': 'string',
        'model__iew?': 'string',
        'model__niew?': 'string',
        'model__isw?': 'string',
        'model__nisw?': 'string',
        'model__ie?': 'string',
        'model__nie?': 'string',
        'model__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'part_number__n?': 'string',
        'part_number__ic?': 'string',
        'part_number__nic?': 'string',
        'part_number__iew?': 'string',
        'part_number__niew?': 'string',
        'part_number__isw?': 'string',
        'part_number__nisw?': 'string',
        'part_number__ie?': 'string',
        'part_number__nie?': 'string',
        'part_number__empty?': 'string',
        'u_height__n?': 'string',
        'u_height__lte?': 'string',
        'u_height__lt?': 'string',
        'u_height__gte?': 'string',
        'u_height__gt?': 'string',
        'subdevice_role__n?': 'string',
        'airflow__n?': 'string',
        'weight__n?': 'string',
        'weight__lte?': 'string',
        'weight__lt?': 'string',
        'weight__gte?': 'string',
        'weight__gt?': 'string',
        'weight_unit__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'manufacturer_id__n?': 'string',
        'manufacturer__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(DeviceWithConfigContextSchema).array(),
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
      type({
        'id?': 'string',
        'asset_tag?': 'string',
        'face?': 'string',
        'position?': 'string',
        'airflow?': 'string',
        'vc_position?': 'string',
        'vc_priority?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'contact?': 'string',
        'contact_role?': 'string',
        'contact_group?': 'string',
        'local_context_data?': 'string',
        'manufacturer_id?': 'string',
        'manufacturer?': 'string',
        'device_type?': 'string',
        'device_type_id?': 'string',
        'role_id?': 'string',
        'role?': 'string',
        'parent_device_id?': 'string',
        'platform_id?': 'string',
        'platform?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'location_id?': 'string',
        'rack_id?': 'string',
        'cluster_id?': 'string',
        'model?': 'string',
        'name?': 'string',
        'status?': 'string',
        'is_full_depth?': 'string',
        'mac_address?': 'string',
        'serial?': 'string',
        'has_primary_ip?': 'string',
        'virtual_chassis_id?': 'string',
        'virtual_chassis_member?': 'string',
        'console_ports?': 'string',
        'console_server_ports?': 'string',
        'power_ports?': 'string',
        'power_outlets?': 'string',
        'interfaces?': 'string',
        'pass_through_ports?': 'string',
        'module_bays?': 'string',
        'device_bays?': 'string',
        'primary_ip4_id?': 'string',
        'primary_ip6_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'asset_tag__n?': 'string',
        'asset_tag__ic?': 'string',
        'asset_tag__nic?': 'string',
        'asset_tag__iew?': 'string',
        'asset_tag__niew?': 'string',
        'asset_tag__isw?': 'string',
        'asset_tag__nisw?': 'string',
        'asset_tag__ie?': 'string',
        'asset_tag__nie?': 'string',
        'asset_tag__empty?': 'string',
        'face__n?': 'string',
        'position__n?': 'string',
        'position__lte?': 'string',
        'position__lt?': 'string',
        'position__gte?': 'string',
        'position__gt?': 'string',
        'airflow__n?': 'string',
        'vc_position__n?': 'string',
        'vc_position__lte?': 'string',
        'vc_position__lt?': 'string',
        'vc_position__gte?': 'string',
        'vc_position__gt?': 'string',
        'vc_priority__n?': 'string',
        'vc_priority__lte?': 'string',
        'vc_priority__lt?': 'string',
        'vc_priority__gte?': 'string',
        'vc_priority__gt?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'contact__n?': 'string',
        'contact_role__n?': 'string',
        'contact_group__n?': 'string',
        'manufacturer_id__n?': 'string',
        'manufacturer__n?': 'string',
        'device_type__n?': 'string',
        'device_type_id__n?': 'string',
        'role_id__n?': 'string',
        'role__n?': 'string',
        'parent_device_id__n?': 'string',
        'platform_id__n?': 'string',
        'platform__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'location_id__n?': 'string',
        'rack_id__n?': 'string',
        'cluster_id__n?': 'string',
        'model__n?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'status__n?': 'string',
        'mac_address__n?': 'string',
        'mac_address__ic?': 'string',
        'mac_address__nic?': 'string',
        'mac_address__iew?': 'string',
        'mac_address__niew?': 'string',
        'mac_address__isw?': 'string',
        'mac_address__nisw?': 'string',
        'mac_address__ie?': 'string',
        'mac_address__nie?': 'string',
        'serial__n?': 'string',
        'serial__ic?': 'string',
        'serial__nic?': 'string',
        'serial__iew?': 'string',
        'serial__niew?': 'string',
        'serial__isw?': 'string',
        'serial__nisw?': 'string',
        'serial__ie?': 'string',
        'serial__nie?': 'string',
        'serial__empty?': 'string',
        'virtual_chassis_id__n?': 'string',
        'primary_ip4_id__n?': 'string',
        'primary_ip6_id__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ method: 'string' })),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(FrontPortTemplateSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'type?': 'string',
        'color?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'devicetype_id?': 'string',
        'moduletype_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'type__n?': 'string',
        'color__n?': 'string',
        'color__ic?': 'string',
        'color__nic?': 'string',
        'color__iew?': 'string',
        'color__niew?': 'string',
        'color__isw?': 'string',
        'color__nisw?': 'string',
        'color__ie?': 'string',
        'color__nie?': 'string',
        'color__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'devicetype_id__n?': 'string',
        'moduletype_id__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(FrontPortSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'label?': 'string',
        'type?': 'string',
        'color?': 'string',
        'description?': 'string',
        'cable_end?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'location_id?': 'string',
        'location?': 'string',
        'rack_id?': 'string',
        'rack?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'virtual_chassis_id?': 'string',
        'virtual_chassis?': 'string',
        'module_id?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'tag?': 'string',
        'cabled?': 'string',
        'occupied?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'label__n?': 'string',
        'label__ic?': 'string',
        'label__nic?': 'string',
        'label__iew?': 'string',
        'label__niew?': 'string',
        'label__isw?': 'string',
        'label__nisw?': 'string',
        'label__ie?': 'string',
        'label__nie?': 'string',
        'label__empty?': 'string',
        'type__n?': 'string',
        'color__n?': 'string',
        'color__ic?': 'string',
        'color__nic?': 'string',
        'color__iew?': 'string',
        'color__niew?': 'string',
        'color__isw?': 'string',
        'color__nisw?': 'string',
        'color__ie?': 'string',
        'color__nie?': 'string',
        'color__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'cable_end__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'location_id__n?': 'string',
        'location__n?': 'string',
        'rack_id__n?': 'string',
        'rack__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'virtual_chassis_id__n?': 'string',
        'virtual_chassis__n?': 'string',
        'module_id__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(InterfaceTemplateSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'type?': 'string',
        'mgmt_only?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'devicetype_id?': 'string',
        'moduletype_id?': 'string',
        'poe_mode?': 'string',
        'poe_type?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'type__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'devicetype_id__n?': 'string',
        'moduletype_id__n?': 'string',
        'poe_mode__n?': 'string',
        'poe_type__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(InterfaceSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'label?': 'string',
        'type?': 'string',
        'enabled?': 'string',
        'mtu?': 'string',
        'mgmt_only?': 'string',
        'poe_mode?': 'string',
        'poe_type?': 'string',
        'mode?': 'string',
        'rf_role?': 'string',
        'rf_channel?': 'string',
        'rf_channel_frequency?': 'string',
        'rf_channel_width?': 'string',
        'tx_power?': 'string',
        'description?': 'string',
        'cable_end?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'location_id?': 'string',
        'location?': 'string',
        'rack_id?': 'string',
        'rack?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'virtual_chassis_id?': 'string',
        'virtual_chassis?': 'string',
        'module_id?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'tag?': 'string',
        'cabled?': 'string',
        'occupied?': 'string',
        'connected?': 'string',
        'kind?': 'string',
        'parent_id?': 'string',
        'bridge_id?': 'string',
        'lag_id?': 'string',
        'speed?': 'string',
        'duplex?': 'string',
        'mac_address?': 'string',
        'wwn?': 'string',
        'vlan_id?': 'string',
        'vlan?': 'string',
        'vrf_id?': 'string',
        'vrf?': 'string',
        'vdc_id?': 'string',
        'vdc_identifier?': 'string',
        'vdc?': 'string',
        'l2vpn_id?': 'string',
        'l2vpn?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'label__n?': 'string',
        'label__ic?': 'string',
        'label__nic?': 'string',
        'label__iew?': 'string',
        'label__niew?': 'string',
        'label__isw?': 'string',
        'label__nisw?': 'string',
        'label__ie?': 'string',
        'label__nie?': 'string',
        'label__empty?': 'string',
        'type__n?': 'string',
        'mtu__n?': 'string',
        'mtu__lte?': 'string',
        'mtu__lt?': 'string',
        'mtu__gte?': 'string',
        'mtu__gt?': 'string',
        'poe_mode__n?': 'string',
        'poe_type__n?': 'string',
        'mode__n?': 'string',
        'rf_role__n?': 'string',
        'rf_channel__n?': 'string',
        'rf_channel_frequency__n?': 'string',
        'rf_channel_frequency__lte?': 'string',
        'rf_channel_frequency__lt?': 'string',
        'rf_channel_frequency__gte?': 'string',
        'rf_channel_frequency__gt?': 'string',
        'rf_channel_width__n?': 'string',
        'rf_channel_width__lte?': 'string',
        'rf_channel_width__lt?': 'string',
        'rf_channel_width__gte?': 'string',
        'rf_channel_width__gt?': 'string',
        'tx_power__n?': 'string',
        'tx_power__lte?': 'string',
        'tx_power__lt?': 'string',
        'tx_power__gte?': 'string',
        'tx_power__gt?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'cable_end__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'location_id__n?': 'string',
        'location__n?': 'string',
        'rack_id__n?': 'string',
        'rack__n?': 'string',
        'virtual_chassis_id__n?': 'string',
        'virtual_chassis__n?': 'string',
        'module_id__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'parent_id__n?': 'string',
        'bridge_id__n?': 'string',
        'lag_id__n?': 'string',
        'speed__n?': 'string',
        'speed__lte?': 'string',
        'speed__lt?': 'string',
        'speed__gte?': 'string',
        'speed__gt?': 'string',
        'duplex__n?': 'string',
        'mac_address__n?': 'string',
        'mac_address__ic?': 'string',
        'mac_address__nic?': 'string',
        'mac_address__iew?': 'string',
        'mac_address__niew?': 'string',
        'mac_address__isw?': 'string',
        'mac_address__nisw?': 'string',
        'mac_address__ie?': 'string',
        'mac_address__nie?': 'string',
        'wwn__n?': 'string',
        'wwn__ic?': 'string',
        'wwn__nic?': 'string',
        'wwn__iew?': 'string',
        'wwn__niew?': 'string',
        'wwn__isw?': 'string',
        'wwn__nisw?': 'string',
        'wwn__ie?': 'string',
        'wwn__nie?': 'string',
        'vrf_id__n?': 'string',
        'vrf__n?': 'string',
        'vdc_id__n?': 'string',
        'vdc_identifier__n?': 'string',
        'vdc__n?': 'string',
        'l2vpn_id__n?': 'string',
        'l2vpn__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(InventoryItemRoleSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'color?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'color__n?': 'string',
        'color__ic?': 'string',
        'color__nic?': 'string',
        'color__iew?': 'string',
        'color__niew?': 'string',
        'color__isw?': 'string',
        'color__nisw?': 'string',
        'color__ie?': 'string',
        'color__nie?': 'string',
        'color__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(InventoryItemTemplateSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'label?': 'string',
        'part_id?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'devicetype_id?': 'string',
        'parent_id?': 'string',
        'manufacturer_id?': 'string',
        'manufacturer?': 'string',
        'role_id?': 'string',
        'role?': 'string',
        'component_type?': 'string',
        'component_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'label__n?': 'string',
        'label__ic?': 'string',
        'label__nic?': 'string',
        'label__iew?': 'string',
        'label__niew?': 'string',
        'label__isw?': 'string',
        'label__nisw?': 'string',
        'label__ie?': 'string',
        'label__nie?': 'string',
        'label__empty?': 'string',
        'part_id__n?': 'string',
        'part_id__ic?': 'string',
        'part_id__nic?': 'string',
        'part_id__iew?': 'string',
        'part_id__niew?': 'string',
        'part_id__isw?': 'string',
        'part_id__nisw?': 'string',
        'part_id__ie?': 'string',
        'part_id__nie?': 'string',
        'part_id__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'devicetype_id__n?': 'string',
        'parent_id__n?': 'string',
        'manufacturer_id__n?': 'string',
        'manufacturer__n?': 'string',
        'role_id__n?': 'string',
        'role__n?': 'string',
        'component_type__n?': 'string',
        'component_id__n?': 'string',
        'component_id__lte?': 'string',
        'component_id__lt?': 'string',
        'component_id__gte?': 'string',
        'component_id__gt?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(InventoryItemSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'label?': 'string',
        'part_id?': 'string',
        'asset_tag?': 'string',
        'discovered?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'location_id?': 'string',
        'location?': 'string',
        'rack_id?': 'string',
        'rack?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'virtual_chassis_id?': 'string',
        'virtual_chassis?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'tag?': 'string',
        'parent_id?': 'string',
        'manufacturer_id?': 'string',
        'manufacturer?': 'string',
        'role_id?': 'string',
        'role?': 'string',
        'component_type?': 'string',
        'component_id?': 'string',
        'serial?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'label__n?': 'string',
        'label__ic?': 'string',
        'label__nic?': 'string',
        'label__iew?': 'string',
        'label__niew?': 'string',
        'label__isw?': 'string',
        'label__nisw?': 'string',
        'label__ie?': 'string',
        'label__nie?': 'string',
        'label__empty?': 'string',
        'part_id__n?': 'string',
        'part_id__ic?': 'string',
        'part_id__nic?': 'string',
        'part_id__iew?': 'string',
        'part_id__niew?': 'string',
        'part_id__isw?': 'string',
        'part_id__nisw?': 'string',
        'part_id__ie?': 'string',
        'part_id__nie?': 'string',
        'part_id__empty?': 'string',
        'asset_tag__n?': 'string',
        'asset_tag__ic?': 'string',
        'asset_tag__nic?': 'string',
        'asset_tag__iew?': 'string',
        'asset_tag__niew?': 'string',
        'asset_tag__isw?': 'string',
        'asset_tag__nisw?': 'string',
        'asset_tag__ie?': 'string',
        'asset_tag__nie?': 'string',
        'asset_tag__empty?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'location_id__n?': 'string',
        'location__n?': 'string',
        'rack_id__n?': 'string',
        'rack__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'virtual_chassis_id__n?': 'string',
        'virtual_chassis__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'parent_id__n?': 'string',
        'manufacturer_id__n?': 'string',
        'manufacturer__n?': 'string',
        'role_id__n?': 'string',
        'role__n?': 'string',
        'component_type__n?': 'string',
        'component_id__n?': 'string',
        'component_id__lte?': 'string',
        'component_id__lt?': 'string',
        'component_id__gte?': 'string',
        'component_id__gt?': 'string',
        'serial__n?': 'string',
        'serial__ic?': 'string',
        'serial__nic?': 'string',
        'serial__iew?': 'string',
        'serial__niew?': 'string',
        'serial__isw?': 'string',
        'serial__nisw?': 'string',
        'serial__ie?': 'string',
        'serial__nie?': 'string',
        'serial__empty?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(LocationSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'status?': 'string',
        'description?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'contact?': 'string',
        'contact_role?': 'string',
        'contact_group?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'parent_id?': 'string',
        'parent?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'status__n?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'contact__n?': 'string',
        'contact_role__n?': 'string',
        'contact_group__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'parent_id__n?': 'string',
        'parent__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ManufacturerSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'contact?': 'string',
        'contact_role?': 'string',
        'contact_group?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'contact__n?': 'string',
        'contact_role__n?': 'string',
        'contact_group__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ModuleBayTemplateSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'devicetype_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'devicetype_id__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ModuleBaySchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'label?': 'string',
        'description?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'location_id?': 'string',
        'location?': 'string',
        'rack_id?': 'string',
        'rack?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'virtual_chassis_id?': 'string',
        'virtual_chassis?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'tag?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'label__n?': 'string',
        'label__ic?': 'string',
        'label__nic?': 'string',
        'label__iew?': 'string',
        'label__niew?': 'string',
        'label__isw?': 'string',
        'label__nisw?': 'string',
        'label__ie?': 'string',
        'label__nie?': 'string',
        'label__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'location_id__n?': 'string',
        'location__n?': 'string',
        'rack_id__n?': 'string',
        'rack__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'virtual_chassis_id__n?': 'string',
        'virtual_chassis__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ModuleTypeSchema).array(),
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
      type({
        'id?': 'string',
        'model?': 'string',
        'part_number?': 'string',
        'weight?': 'string',
        'weight_unit?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'manufacturer_id?': 'string',
        'manufacturer?': 'string',
        'console_ports?': 'string',
        'console_server_ports?': 'string',
        'power_ports?': 'string',
        'power_outlets?': 'string',
        'interfaces?': 'string',
        'pass_through_ports?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'model__n?': 'string',
        'model__ic?': 'string',
        'model__nic?': 'string',
        'model__iew?': 'string',
        'model__niew?': 'string',
        'model__isw?': 'string',
        'model__nisw?': 'string',
        'model__ie?': 'string',
        'model__nie?': 'string',
        'model__empty?': 'string',
        'part_number__n?': 'string',
        'part_number__ic?': 'string',
        'part_number__nic?': 'string',
        'part_number__iew?': 'string',
        'part_number__niew?': 'string',
        'part_number__isw?': 'string',
        'part_number__nisw?': 'string',
        'part_number__ie?': 'string',
        'part_number__nie?': 'string',
        'part_number__empty?': 'string',
        'weight__n?': 'string',
        'weight__lte?': 'string',
        'weight__lt?': 'string',
        'weight__gte?': 'string',
        'weight__gt?': 'string',
        'weight_unit__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'manufacturer_id__n?': 'string',
        'manufacturer__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ModuleSchema).array(),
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
      type({
        'id?': 'string',
        'status?': 'string',
        'asset_tag?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'manufacturer_id?': 'string',
        'manufacturer?': 'string',
        'module_type_id?': 'string',
        'module_type?': 'string',
        'module_bay_id?': 'string',
        'device_id?': 'string',
        'serial?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'status__n?': 'string',
        'asset_tag__n?': 'string',
        'asset_tag__ic?': 'string',
        'asset_tag__nic?': 'string',
        'asset_tag__iew?': 'string',
        'asset_tag__niew?': 'string',
        'asset_tag__isw?': 'string',
        'asset_tag__nisw?': 'string',
        'asset_tag__ie?': 'string',
        'asset_tag__nie?': 'string',
        'asset_tag__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'manufacturer_id__n?': 'string',
        'manufacturer__n?': 'string',
        'module_type_id__n?': 'string',
        'module_type__n?': 'string',
        'module_bay_id__n?': 'string',
        'device_id__n?': 'string',
        'serial__n?': 'string',
        'serial__ic?': 'string',
        'serial__nic?': 'string',
        'serial__iew?': 'string',
        'serial__niew?': 'string',
        'serial__isw?': 'string',
        'serial__nisw?': 'string',
        'serial__ie?': 'string',
        'serial__nie?': 'string',
        'serial__empty?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(PlatformSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'napalm_driver?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'manufacturer_id?': 'string',
        'manufacturer?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'napalm_driver__n?': 'string',
        'napalm_driver__ic?': 'string',
        'napalm_driver__nic?': 'string',
        'napalm_driver__iew?': 'string',
        'napalm_driver__niew?': 'string',
        'napalm_driver__isw?': 'string',
        'napalm_driver__nisw?': 'string',
        'napalm_driver__ie?': 'string',
        'napalm_driver__nie?': 'string',
        'napalm_driver__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'manufacturer_id__n?': 'string',
        'manufacturer__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(PowerFeedSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'status?': 'string',
        'type?': 'string',
        'supply?': 'string',
        'phase?': 'string',
        'voltage?': 'string',
        'amperage?': 'string',
        'max_utilization?': 'string',
        'cable_end?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'cabled?': 'string',
        'occupied?': 'string',
        'connected?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'power_panel_id?': 'string',
        'rack_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'status__n?': 'string',
        'type__n?': 'string',
        'supply__n?': 'string',
        'phase__n?': 'string',
        'voltage__n?': 'string',
        'voltage__lte?': 'string',
        'voltage__lt?': 'string',
        'voltage__gte?': 'string',
        'voltage__gt?': 'string',
        'amperage__n?': 'string',
        'amperage__lte?': 'string',
        'amperage__lt?': 'string',
        'amperage__gte?': 'string',
        'amperage__gt?': 'string',
        'max_utilization__n?': 'string',
        'max_utilization__lte?': 'string',
        'max_utilization__lt?': 'string',
        'max_utilization__gte?': 'string',
        'max_utilization__gt?': 'string',
        'cable_end__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'power_panel_id__n?': 'string',
        'rack_id__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(PowerOutletTemplateSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'type?': 'string',
        'feed_leg?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'devicetype_id?': 'string',
        'moduletype_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'type__n?': 'string',
        'feed_leg__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'devicetype_id__n?': 'string',
        'moduletype_id__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(PowerOutletSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'label?': 'string',
        'feed_leg?': 'string',
        'description?': 'string',
        'cable_end?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'location_id?': 'string',
        'location?': 'string',
        'rack_id?': 'string',
        'rack?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'virtual_chassis_id?': 'string',
        'virtual_chassis?': 'string',
        'module_id?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'tag?': 'string',
        'cabled?': 'string',
        'occupied?': 'string',
        'connected?': 'string',
        'type?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'label__n?': 'string',
        'label__ic?': 'string',
        'label__nic?': 'string',
        'label__iew?': 'string',
        'label__niew?': 'string',
        'label__isw?': 'string',
        'label__nisw?': 'string',
        'label__ie?': 'string',
        'label__nie?': 'string',
        'label__empty?': 'string',
        'feed_leg__n?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'cable_end__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'location_id__n?': 'string',
        'location__n?': 'string',
        'rack_id__n?': 'string',
        'rack__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'virtual_chassis_id__n?': 'string',
        'virtual_chassis__n?': 'string',
        'module_id__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'type__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(PowerPanelSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'contact?': 'string',
        'contact_role?': 'string',
        'contact_group?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'location_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'contact__n?': 'string',
        'contact_role__n?': 'string',
        'contact_group__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'location_id__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(PowerPortTemplateSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'type?': 'string',
        'maximum_draw?': 'string',
        'allocated_draw?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'devicetype_id?': 'string',
        'moduletype_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'type__n?': 'string',
        'maximum_draw__n?': 'string',
        'maximum_draw__lte?': 'string',
        'maximum_draw__lt?': 'string',
        'maximum_draw__gte?': 'string',
        'maximum_draw__gt?': 'string',
        'allocated_draw__n?': 'string',
        'allocated_draw__lte?': 'string',
        'allocated_draw__lt?': 'string',
        'allocated_draw__gte?': 'string',
        'allocated_draw__gt?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'devicetype_id__n?': 'string',
        'moduletype_id__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(PowerPortSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'label?': 'string',
        'maximum_draw?': 'string',
        'allocated_draw?': 'string',
        'description?': 'string',
        'cable_end?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'location_id?': 'string',
        'location?': 'string',
        'rack_id?': 'string',
        'rack?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'virtual_chassis_id?': 'string',
        'virtual_chassis?': 'string',
        'module_id?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'tag?': 'string',
        'cabled?': 'string',
        'occupied?': 'string',
        'connected?': 'string',
        'type?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'label__n?': 'string',
        'label__ic?': 'string',
        'label__nic?': 'string',
        'label__iew?': 'string',
        'label__niew?': 'string',
        'label__isw?': 'string',
        'label__nisw?': 'string',
        'label__ie?': 'string',
        'label__nie?': 'string',
        'label__empty?': 'string',
        'maximum_draw__n?': 'string',
        'maximum_draw__lte?': 'string',
        'maximum_draw__lt?': 'string',
        'maximum_draw__gte?': 'string',
        'maximum_draw__gt?': 'string',
        'allocated_draw__n?': 'string',
        'allocated_draw__lte?': 'string',
        'allocated_draw__lt?': 'string',
        'allocated_draw__gte?': 'string',
        'allocated_draw__gt?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'cable_end__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'location_id__n?': 'string',
        'location__n?': 'string',
        'rack_id__n?': 'string',
        'rack__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'virtual_chassis_id__n?': 'string',
        'virtual_chassis__n?': 'string',
        'module_id__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'type__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(RackReservationSchema).array(),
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
      type({
        'id?': 'string',
        'created?': 'string',
        'description?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'rack_id?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'location_id?': 'string',
        'location?': 'string',
        'user_id?': 'string',
        'user?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'rack_id__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'location_id__n?': 'string',
        'location__n?': 'string',
        'user_id__n?': 'string',
        'user__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(RackRoleSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'color?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'color__n?': 'string',
        'color__ic?': 'string',
        'color__nic?': 'string',
        'color__iew?': 'string',
        'color__niew?': 'string',
        'color__isw?': 'string',
        'color__nisw?': 'string',
        'color__ie?': 'string',
        'color__nie?': 'string',
        'color__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(RackSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'facility_id?': 'string',
        'asset_tag?': 'string',
        'u_height?': 'string',
        'desc_units?': 'string',
        'outer_width?': 'string',
        'outer_depth?': 'string',
        'outer_unit?': 'string',
        'mounting_depth?': 'string',
        'weight?': 'string',
        'max_weight?': 'string',
        'weight_unit?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'contact?': 'string',
        'contact_role?': 'string',
        'contact_group?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'location_id?': 'string',
        'location?': 'string',
        'status?': 'string',
        'type?': 'string',
        'width?': 'string',
        'role_id?': 'string',
        'role?': 'string',
        'serial?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'facility_id__n?': 'string',
        'facility_id__ic?': 'string',
        'facility_id__nic?': 'string',
        'facility_id__iew?': 'string',
        'facility_id__niew?': 'string',
        'facility_id__isw?': 'string',
        'facility_id__nisw?': 'string',
        'facility_id__ie?': 'string',
        'facility_id__nie?': 'string',
        'facility_id__empty?': 'string',
        'asset_tag__n?': 'string',
        'asset_tag__ic?': 'string',
        'asset_tag__nic?': 'string',
        'asset_tag__iew?': 'string',
        'asset_tag__niew?': 'string',
        'asset_tag__isw?': 'string',
        'asset_tag__nisw?': 'string',
        'asset_tag__ie?': 'string',
        'asset_tag__nie?': 'string',
        'asset_tag__empty?': 'string',
        'u_height__n?': 'string',
        'u_height__lte?': 'string',
        'u_height__lt?': 'string',
        'u_height__gte?': 'string',
        'u_height__gt?': 'string',
        'outer_width__n?': 'string',
        'outer_width__lte?': 'string',
        'outer_width__lt?': 'string',
        'outer_width__gte?': 'string',
        'outer_width__gt?': 'string',
        'outer_depth__n?': 'string',
        'outer_depth__lte?': 'string',
        'outer_depth__lt?': 'string',
        'outer_depth__gte?': 'string',
        'outer_depth__gt?': 'string',
        'outer_unit__n?': 'string',
        'mounting_depth__n?': 'string',
        'mounting_depth__lte?': 'string',
        'mounting_depth__lt?': 'string',
        'mounting_depth__gte?': 'string',
        'mounting_depth__gt?': 'string',
        'weight__n?': 'string',
        'weight__lte?': 'string',
        'weight__lt?': 'string',
        'weight__gte?': 'string',
        'weight__gt?': 'string',
        'max_weight__n?': 'string',
        'max_weight__lte?': 'string',
        'max_weight__lt?': 'string',
        'max_weight__gte?': 'string',
        'max_weight__gt?': 'string',
        'weight_unit__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'contact__n?': 'string',
        'contact_role__n?': 'string',
        'contact_group__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'location_id__n?': 'string',
        'location__n?': 'string',
        'status__n?': 'string',
        'type__n?': 'string',
        'width__n?': 'string',
        'role_id__n?': 'string',
        'role__n?': 'string',
        'serial__n?': 'string',
        'serial__ic?': 'string',
        'serial__nic?': 'string',
        'serial__iew?': 'string',
        'serial__niew?': 'string',
        'serial__isw?': 'string',
        'serial__nisw?': 'string',
        'serial__ie?': 'string',
        'serial__nie?': 'string',
        'serial__empty?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
          content: { 'application/json': { schema: resolver(type(RackUnitSchema).array()) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'q?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'face?': "'front' | 'rear'",
        'render?': "'json' | 'svg'",
        'unit_width?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'unit_height?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'legend_width?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'margin_width?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'exclude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand_devices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(RearPortTemplateSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'type?': 'string',
        'color?': 'string',
        'positions?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'devicetype_id?': 'string',
        'moduletype_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'type__n?': 'string',
        'color__n?': 'string',
        'color__ic?': 'string',
        'color__nic?': 'string',
        'color__iew?': 'string',
        'color__niew?': 'string',
        'color__isw?': 'string',
        'color__nisw?': 'string',
        'color__ie?': 'string',
        'color__nie?': 'string',
        'color__empty?': 'string',
        'positions__n?': 'string',
        'positions__lte?': 'string',
        'positions__lt?': 'string',
        'positions__gte?': 'string',
        'positions__gt?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'devicetype_id__n?': 'string',
        'moduletype_id__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(RearPortSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'label?': 'string',
        'type?': 'string',
        'color?': 'string',
        'positions?': 'string',
        'description?': 'string',
        'cable_end?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'location_id?': 'string',
        'location?': 'string',
        'rack_id?': 'string',
        'rack?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'virtual_chassis_id?': 'string',
        'virtual_chassis?': 'string',
        'module_id?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'tag?': 'string',
        'cabled?': 'string',
        'occupied?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'label__n?': 'string',
        'label__ic?': 'string',
        'label__nic?': 'string',
        'label__iew?': 'string',
        'label__niew?': 'string',
        'label__isw?': 'string',
        'label__nisw?': 'string',
        'label__ie?': 'string',
        'label__nie?': 'string',
        'label__empty?': 'string',
        'type__n?': 'string',
        'color__n?': 'string',
        'color__ic?': 'string',
        'color__nic?': 'string',
        'color__iew?': 'string',
        'color__niew?': 'string',
        'color__isw?': 'string',
        'color__nisw?': 'string',
        'color__ie?': 'string',
        'color__nie?': 'string',
        'color__empty?': 'string',
        'positions__n?': 'string',
        'positions__lte?': 'string',
        'positions__lt?': 'string',
        'positions__gte?': 'string',
        'positions__gt?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'cable_end__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'location_id__n?': 'string',
        'location__n?': 'string',
        'rack_id__n?': 'string',
        'rack__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'virtual_chassis_id__n?': 'string',
        'virtual_chassis__n?': 'string',
        'module_id__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(RegionSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'contact?': 'string',
        'contact_role?': 'string',
        'contact_group?': 'string',
        'parent_id?': 'string',
        'parent?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'contact__n?': 'string',
        'contact_role__n?': 'string',
        'contact_group__n?': 'string',
        'parent_id__n?': 'string',
        'parent__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(SiteGroupSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'contact?': 'string',
        'contact_role?': 'string',
        'contact_group?': 'string',
        'parent_id?': 'string',
        'parent?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'contact__n?': 'string',
        'contact_role__n?': 'string',
        'contact_group__n?': 'string',
        'parent_id__n?': 'string',
        'parent__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(SiteSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'facility?': 'string',
        'latitude?': 'string',
        'longitude?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'contact?': 'string',
        'contact_role?': 'string',
        'contact_group?': 'string',
        'status?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'group_id?': 'string',
        'group?': 'string',
        'asn?': 'string',
        'asn_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'facility__n?': 'string',
        'facility__ic?': 'string',
        'facility__nic?': 'string',
        'facility__iew?': 'string',
        'facility__niew?': 'string',
        'facility__isw?': 'string',
        'facility__nisw?': 'string',
        'facility__ie?': 'string',
        'facility__nie?': 'string',
        'facility__empty?': 'string',
        'latitude__n?': 'string',
        'latitude__lte?': 'string',
        'latitude__lt?': 'string',
        'latitude__gte?': 'string',
        'latitude__gt?': 'string',
        'longitude__n?': 'string',
        'longitude__lte?': 'string',
        'longitude__lt?': 'string',
        'longitude__gte?': 'string',
        'longitude__gt?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'contact__n?': 'string',
        'contact_role__n?': 'string',
        'contact_group__n?': 'string',
        'status__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'group_id__n?': 'string',
        'group__n?': 'string',
        'asn__n?': 'string',
        'asn_id__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(VirtualChassisSchema).array(),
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
      type({
        'id?': 'string',
        'domain?': 'string',
        'name?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'master_id?': 'string',
        'master?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group_id?': 'string',
        'site_group?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'domain__n?': 'string',
        'domain__ic?': 'string',
        'domain__nic?': 'string',
        'domain__iew?': 'string',
        'domain__niew?': 'string',
        'domain__isw?': 'string',
        'domain__nisw?': 'string',
        'domain__ie?': 'string',
        'domain__nie?': 'string',
        'domain__empty?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'master_id__n?': 'string',
        'master__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group_id__n?': 'string',
        'site_group__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(VirtualDeviceContextSchema).array(),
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
      type({
        'id?': 'string',
        'device?': 'string',
        'name?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'device_id?': 'string',
        'status?': 'string',
        'has_primary_ip?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'device__n?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'device_id__n?': 'string',
        'status__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
