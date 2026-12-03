import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CableSchema,
  ConsolePortSchema,
  ConsolePortTemplateSchema,
  ConsoleServerPortSchema,
  ConsoleServerPortTemplateSchema,
  DeviceSchema,
  DeviceBaySchema,
  DeviceBayTemplateSchema,
  DeviceInterfaceSchema,
  DeviceNAPALMSchema,
  DeviceRoleSchema,
  DeviceTypeSchema,
  DeviceWithConfigContextSchema,
  FrontPortSchema,
  FrontPortTemplateSchema,
  InterfaceConnectionSchema,
  InterfaceTemplateSchema,
  InventoryItemSchema,
  ManufacturerSchema,
  PlatformSchema,
  PowerFeedSchema,
  PowerOutletSchema,
  PowerOutletTemplateSchema,
  PowerPanelSchema,
  PowerPortSchema,
  PowerPortTemplateSchema,
  RackSchema,
  RackGroupSchema,
  RackReservationSchema,
  RackRoleSchema,
  RackUnitSchema,
  RearPortSchema,
  RearPortTemplateSchema,
  RegionSchema,
  SiteSchema,
  VirtualChassisSchema,
  WritableCableSchema,
  WritableConsolePortSchema,
  WritableConsolePortTemplateSchema,
  WritableConsoleServerPortSchema,
  WritableConsoleServerPortTemplateSchema,
  WritableDeviceBaySchema,
  WritableDeviceBayTemplateSchema,
  WritableDeviceInterfaceSchema,
  WritableDeviceTypeSchema,
  WritableDeviceWithConfigContextSchema,
  WritableFrontPortSchema,
  WritableFrontPortTemplateSchema,
  WritableInterfaceTemplateSchema,
  WritableInventoryItemSchema,
  WritablePlatformSchema,
  WritablePowerFeedSchema,
  WritablePowerOutletSchema,
  WritablePowerOutletTemplateSchema,
  WritablePowerPanelSchema,
  WritablePowerPortSchema,
  WritablePowerPortTemplateSchema,
  WritableRackSchema,
  WritableRackGroupSchema,
  WritableRackReservationSchema,
  WritableRearPortSchema,
  WritableRearPortTemplateSchema,
  WritableRegionSchema,
  WritableSiteSchema,
  WritableVirtualChassisSchema,
} from '../components'

export const dcimHandler = new Hono()
  .get(
    '/dcim/cables/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
        'q?': 'string',
        'type?': 'string',
        'status?': 'string',
        'color?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'rack_id?': 'string',
        'rack?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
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
        'length__n?': 'string',
        'length__lte?': 'string',
        'length__lt?': 'string',
        'length__gte?': 'string',
        'length__gt?': 'string',
        'length_unit__n?': 'string',
        'type__n?': 'string',
        'status__n?': 'string',
        'color__n?': 'string',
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
  .get(
    '/dcim/cables/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
    '/dcim/console-connections/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-connections_list',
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
        'name?': 'string',
        'connection_status?': 'string',
        'site?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'connection_status__n?': 'string',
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
  .get(
    '/dcim/console-port-templates/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
        'type__n?': 'string',
        'devicetype_id__n?': 'string',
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
  .get(
    '/dcim/console-port-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'description?': 'string',
        'connection_status?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'tag?': 'string',
        'type?': 'string',
        'cabled?': 'string',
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
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'connection_status__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'tag__n?': 'string',
        'type__n?': 'string',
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
  .get(
    '/dcim/console-ports/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'type__n?': 'string',
        'devicetype_id__n?': 'string',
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
  .get(
    '/dcim/console-server-port-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'description?': 'string',
        'connection_status?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'tag?': 'string',
        'type?': 'string',
        'cabled?': 'string',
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
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'connection_status__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'tag__n?': 'string',
        'type__n?': 'string',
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
  .get(
    '/dcim/console-server-ports/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'devicetype_id__n?': 'string',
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
  .get(
    '/dcim/device-bay-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'description?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'device_id?': 'string',
        'device?': 'string',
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
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'tag__n?': 'string',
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
  .get(
    '/dcim/device-bays/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'q?': 'string',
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
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'color__n?': 'string',
        'color__ic?': 'string',
        'color__nic?': 'string',
        'color__iew?': 'string',
        'color__niew?': 'string',
        'color__isw?': 'string',
        'color__nisw?': 'string',
        'color__ie?': 'string',
        'color__nie?': 'string',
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
  .get(
    '/dcim/device-roles/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'created?': 'string',
        'created__gte?': 'string',
        'created__lte?': 'string',
        'last_updated?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__lte?': 'string',
        'q?': 'string',
        'manufacturer_id?': 'string',
        'manufacturer?': 'string',
        'console_ports?': 'string',
        'console_server_ports?': 'string',
        'power_ports?': 'string',
        'power_outlets?': 'string',
        'interfaces?': 'string',
        'pass_through_ports?': 'string',
        'device_bays?': 'string',
        'tag?': 'string',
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
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'part_number__n?': 'string',
        'part_number__ic?': 'string',
        'part_number__nic?': 'string',
        'part_number__iew?': 'string',
        'part_number__niew?': 'string',
        'part_number__isw?': 'string',
        'part_number__nisw?': 'string',
        'part_number__ie?': 'string',
        'part_number__nie?': 'string',
        'u_height__n?': 'string',
        'u_height__lte?': 'string',
        'u_height__lt?': 'string',
        'u_height__gte?': 'string',
        'u_height__gt?': 'string',
        'subdevice_role__n?': 'string',
        'manufacturer_id__n?': 'string',
        'manufacturer__n?': 'string',
        'tag__n?': 'string',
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
  .get(
    '/dcim/device-types/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'name?': 'string',
        'asset_tag?': 'string',
        'face?': 'string',
        'position?': 'string',
        'vc_position?': 'string',
        'vc_priority?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'local_context_data?': 'string',
        'created?': 'string',
        'created__gte?': 'string',
        'created__lte?': 'string',
        'last_updated?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__lte?': 'string',
        'q?': 'string',
        'manufacturer_id?': 'string',
        'manufacturer?': 'string',
        'device_type_id?': 'string',
        'role_id?': 'string',
        'role?': 'string',
        'platform_id?': 'string',
        'platform?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'rack_group_id?': 'string',
        'rack_id?': 'string',
        'cluster_id?': 'string',
        'model?': 'string',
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
        'device_bays?': 'string',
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
        'asset_tag__n?': 'string',
        'asset_tag__ic?': 'string',
        'asset_tag__nic?': 'string',
        'asset_tag__iew?': 'string',
        'asset_tag__niew?': 'string',
        'asset_tag__isw?': 'string',
        'asset_tag__nisw?': 'string',
        'asset_tag__ie?': 'string',
        'asset_tag__nie?': 'string',
        'face__n?': 'string',
        'position__n?': 'string',
        'position__lte?': 'string',
        'position__lt?': 'string',
        'position__gte?': 'string',
        'position__gt?': 'string',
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
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'manufacturer_id__n?': 'string',
        'manufacturer__n?': 'string',
        'device_type_id__n?': 'string',
        'role_id__n?': 'string',
        'role__n?': 'string',
        'platform_id__n?': 'string',
        'platform__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'rack_group_id__n?': 'string',
        'rack_id__n?': 'string',
        'cluster_id__n?': 'string',
        'model__n?': 'string',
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
        'virtual_chassis_id__n?': 'string',
        'tag__n?': 'string',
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
  .get(
    '/dcim/devices/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
    '/dcim/devices/:id/graphs/',
    describeRoute({
      description: 'A convenience method for rendering graphs for a particular Device.',
      operationId: 'dcim_devices_graphs',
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
      description: 'Call to super to allow for caching',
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
        'type__n?': 'string',
        'devicetype_id__n?': 'string',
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
  .get(
    '/dcim/front-port-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'type?': 'string',
        'description?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'tag?': 'string',
        'cabled?': 'string',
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
        'type__n?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'tag__n?': 'string',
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
  .get(
    '/dcim/front-ports/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
    '/dcim/front-ports/:id/trace/',
    describeRoute({
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_front-ports_trace',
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
    '/dcim/interface-connections/',
    describeRoute({
      description: '',
      operationId: 'dcim_interface-connections_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(InterfaceConnectionSchema).array(),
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
        'connection_status?': 'string',
        'site?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'connection_status__n?': 'string',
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
  .get(
    '/dcim/interface-templates/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
        'type__n?': 'string',
        'devicetype_id__n?': 'string',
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
  .get(
    '/dcim/interface-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
                  results: type(DeviceInterfaceSchema).array(),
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
        'connection_status?': 'string',
        'type?': 'string',
        'enabled?': 'string',
        'mtu?': 'string',
        'mgmt_only?': 'string',
        'mode?': 'string',
        'description?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'tag?': 'string',
        'cabled?': 'string',
        'kind?': 'string',
        'lag_id?': 'string',
        'mac_address?': 'string',
        'vlan_id?': 'string',
        'vlan?': 'string',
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
        'connection_status__n?': 'string',
        'type__n?': 'string',
        'mtu__n?': 'string',
        'mtu__lte?': 'string',
        'mtu__lt?': 'string',
        'mtu__gte?': 'string',
        'mtu__gt?': 'string',
        'mode__n?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'tag__n?': 'string',
        'lag_id__n?': 'string',
        'mac_address__n?': 'string',
        'mac_address__ic?': 'string',
        'mac_address__nic?': 'string',
        'mac_address__iew?': 'string',
        'mac_address__niew?': 'string',
        'mac_address__isw?': 'string',
        'mac_address__nisw?': 'string',
        'mac_address__ie?': 'string',
        'mac_address__nie?': 'string',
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
  .post(
    '/dcim/interfaces/',
    describeRoute({
      description: '',
      operationId: 'dcim_interfaces_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DeviceInterfaceSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableDeviceInterfaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interfaces/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_interfaces_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceInterfaceSchema) } },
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
          content: { 'application/json': { schema: resolver(DeviceInterfaceSchema) } },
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
    validator('json', WritableDeviceInterfaceSchema),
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
          content: { 'application/json': { schema: resolver(DeviceInterfaceSchema) } },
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
    validator('json', WritableDeviceInterfaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interfaces/:id/graphs/',
    describeRoute({
      description: 'A convenience method for rendering graphs for a particular interface.',
      operationId: 'dcim_interfaces_graphs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceInterfaceSchema) } },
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
    '/dcim/interfaces/:id/trace/',
    describeRoute({
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_interfaces_trace',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceInterfaceSchema) } },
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
    '/dcim/inventory-items/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
        'part_id?': 'string',
        'asset_tag?': 'string',
        'discovered?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'tag?': 'string',
        'parent_id?': 'string',
        'manufacturer_id?': 'string',
        'manufacturer?': 'string',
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
        'part_id__n?': 'string',
        'part_id__ic?': 'string',
        'part_id__nic?': 'string',
        'part_id__iew?': 'string',
        'part_id__niew?': 'string',
        'part_id__isw?': 'string',
        'part_id__nisw?': 'string',
        'part_id__ie?': 'string',
        'part_id__nie?': 'string',
        'asset_tag__n?': 'string',
        'asset_tag__ic?': 'string',
        'asset_tag__nic?': 'string',
        'asset_tag__iew?': 'string',
        'asset_tag__niew?': 'string',
        'asset_tag__isw?': 'string',
        'asset_tag__nisw?': 'string',
        'asset_tag__ie?': 'string',
        'asset_tag__nie?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'tag__n?': 'string',
        'parent_id__n?': 'string',
        'manufacturer_id__n?': 'string',
        'manufacturer__n?': 'string',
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
  .get(
    '/dcim/inventory-items/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
    '/dcim/manufacturers/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
        'q?': 'string',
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
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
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
  .get(
    '/dcim/manufacturers/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
    '/dcim/platforms/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
        'q?': 'string',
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
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'napalm_driver__n?': 'string',
        'napalm_driver__ic?': 'string',
        'napalm_driver__nic?': 'string',
        'napalm_driver__iew?': 'string',
        'napalm_driver__niew?': 'string',
        'napalm_driver__isw?': 'string',
        'napalm_driver__nisw?': 'string',
        'napalm_driver__ie?': 'string',
        'napalm_driver__nie?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'manufacturer_id__n?': 'string',
        'manufacturer__n?': 'string',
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
  .get(
    '/dcim/platforms/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
    '/dcim/power-connections/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-connections_list',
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
        'name?': 'string',
        'connection_status?': 'string',
        'site?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'connection_status__n?': 'string',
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
  .get(
    '/dcim/power-feeds/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
        'created?': 'string',
        'created__gte?': 'string',
        'created__lte?': 'string',
        'last_updated?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__lte?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'power_panel_id?': 'string',
        'rack_id?': 'string',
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
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'power_panel_id__n?': 'string',
        'rack_id__n?': 'string',
        'tag__n?': 'string',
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
  .get(
    '/dcim/power-feeds/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
    '/dcim/power-outlet-templates/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
        'type__n?': 'string',
        'feed_leg__n?': 'string',
        'devicetype_id__n?': 'string',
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
  .get(
    '/dcim/power-outlet-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'feed_leg?': 'string',
        'description?': 'string',
        'connection_status?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'tag?': 'string',
        'type?': 'string',
        'cabled?': 'string',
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
        'connection_status__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'tag__n?': 'string',
        'type__n?': 'string',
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
  .get(
    '/dcim/power-outlets/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'rack_group_id?': 'string',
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
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'rack_group_id__n?': 'string',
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
  .get(
    '/dcim/power-panels/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'devicetype_id__n?': 'string',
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
  .get(
    '/dcim/power-port-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'maximum_draw?': 'string',
        'allocated_draw?': 'string',
        'description?': 'string',
        'connection_status?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'tag?': 'string',
        'type?': 'string',
        'cabled?': 'string',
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
        'connection_status__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'tag__n?': 'string',
        'type__n?': 'string',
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
  .get(
    '/dcim/power-ports/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
    '/dcim/rack-groups/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rack-groups_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(RackGroupSchema).array(),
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
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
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
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'parent_id__n?': 'string',
        'parent__n?': 'string',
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
  .post(
    '/dcim/rack-groups/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-groups_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RackGroupSchema) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', WritableRackGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-groups/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rack-groups_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackGroupSchema) } },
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
    '/dcim/rack-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-groups_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackGroupSchema) } },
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
    validator('json', WritableRackGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dcim/rack-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-groups_delete',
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
    '/dcim/rack-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-groups_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RackGroupSchema) } },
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
    validator('json', WritableRackGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-reservations/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'q?': 'string',
        'rack_id?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'group_id?': 'string',
        'group?': 'string',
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
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'rack_id__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'group_id__n?': 'string',
        'group__n?': 'string',
        'user_id__n?': 'string',
        'user__n?': 'string',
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
  .get(
    '/dcim/rack-reservations/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'q?': 'string',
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
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'color__n?': 'string',
        'color__ic?': 'string',
        'color__nic?': 'string',
        'color__iew?': 'string',
        'color__niew?': 'string',
        'color__isw?': 'string',
        'color__nisw?': 'string',
        'color__ie?': 'string',
        'color__nie?': 'string',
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
  .get(
    '/dcim/rack-roles/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'type?': 'string',
        'width?': 'string',
        'u_height?': 'string',
        'desc_units?': 'string',
        'outer_width?': 'string',
        'outer_depth?': 'string',
        'outer_unit?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'created?': 'string',
        'created__gte?': 'string',
        'created__lte?': 'string',
        'last_updated?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__lte?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'group_id?': 'string',
        'group?': 'string',
        'status?': 'string',
        'role_id?': 'string',
        'role?': 'string',
        'serial?': 'string',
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
        'facility_id__n?': 'string',
        'facility_id__ic?': 'string',
        'facility_id__nic?': 'string',
        'facility_id__iew?': 'string',
        'facility_id__niew?': 'string',
        'facility_id__isw?': 'string',
        'facility_id__nisw?': 'string',
        'facility_id__ie?': 'string',
        'facility_id__nie?': 'string',
        'asset_tag__n?': 'string',
        'asset_tag__ic?': 'string',
        'asset_tag__nic?': 'string',
        'asset_tag__iew?': 'string',
        'asset_tag__niew?': 'string',
        'asset_tag__isw?': 'string',
        'asset_tag__nisw?': 'string',
        'asset_tag__ie?': 'string',
        'asset_tag__nie?': 'string',
        'type__n?': 'string',
        'width__n?': 'string',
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
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'group_id__n?': 'string',
        'group__n?': 'string',
        'status__n?': 'string',
        'role_id__n?': 'string',
        'role__n?': 'string',
        'tag__n?': 'string',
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
  .get(
    '/dcim/racks/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'positions?': 'string',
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
        'type__n?': 'string',
        'positions__n?': 'string',
        'positions__lte?': 'string',
        'positions__lt?': 'string',
        'positions__gte?': 'string',
        'positions__gt?': 'string',
        'devicetype_id__n?': 'string',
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
  .get(
    '/dcim/rear-port-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'type?': 'string',
        'positions?': 'string',
        'description?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'tag?': 'string',
        'cabled?': 'string',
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
        'type__n?': 'string',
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
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'tag__n?': 'string',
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
  .get(
    '/dcim/rear-ports/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
    '/dcim/rear-ports/:id/trace/',
    describeRoute({
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_rear-ports_trace',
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
      description: 'Call to super to allow for caching',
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
        'q?': 'string',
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
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'parent_id__n?': 'string',
        'parent__n?': 'string',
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
  .get(
    '/dcim/regions/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
    '/dcim/sites/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
        'asn?': 'string',
        'latitude?': 'string',
        'longitude?': 'string',
        'contact_name?': 'string',
        'contact_phone?': 'string',
        'contact_email?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'created?': 'string',
        'created__gte?': 'string',
        'created__lte?': 'string',
        'last_updated?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__lte?': 'string',
        'q?': 'string',
        'status?': 'string',
        'region_id?': 'string',
        'region?': 'string',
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
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'facility__n?': 'string',
        'facility__ic?': 'string',
        'facility__nic?': 'string',
        'facility__iew?': 'string',
        'facility__niew?': 'string',
        'facility__isw?': 'string',
        'facility__nisw?': 'string',
        'facility__ie?': 'string',
        'facility__nie?': 'string',
        'asn__n?': 'string',
        'asn__lte?': 'string',
        'asn__lt?': 'string',
        'asn__gte?': 'string',
        'asn__gt?': 'string',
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
        'contact_name__n?': 'string',
        'contact_name__ic?': 'string',
        'contact_name__nic?': 'string',
        'contact_name__iew?': 'string',
        'contact_name__niew?': 'string',
        'contact_name__isw?': 'string',
        'contact_name__nisw?': 'string',
        'contact_name__ie?': 'string',
        'contact_name__nie?': 'string',
        'contact_phone__n?': 'string',
        'contact_phone__ic?': 'string',
        'contact_phone__nic?': 'string',
        'contact_phone__iew?': 'string',
        'contact_phone__niew?': 'string',
        'contact_phone__isw?': 'string',
        'contact_phone__nisw?': 'string',
        'contact_phone__ie?': 'string',
        'contact_phone__nie?': 'string',
        'contact_email__n?': 'string',
        'contact_email__ic?': 'string',
        'contact_email__nic?': 'string',
        'contact_email__iew?': 'string',
        'contact_email__niew?': 'string',
        'contact_email__isw?': 'string',
        'contact_email__nisw?': 'string',
        'contact_email__ie?': 'string',
        'contact_email__nie?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'status__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'tag__n?': 'string',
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
  .get(
    '/dcim/sites/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
    '/dcim/sites/:id/graphs/',
    describeRoute({
      description: 'A convenience method for rendering graphs for a particular site.',
      operationId: 'dcim_sites_graphs',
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
  .get(
    '/dcim/virtual-chassis/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'tag?': 'string',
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
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'tag__n?': 'string',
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
  .get(
    '/dcim/virtual-chassis/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
