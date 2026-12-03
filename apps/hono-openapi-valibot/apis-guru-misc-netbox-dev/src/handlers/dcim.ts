import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(CableTerminationSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          cable: v.string(),
          cable_end: v.string(),
          termination_type: v.string(),
          termination_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          cable__n: v.string(),
          cable_end__n: v.string(),
          termination_type__n: v.string(),
          termination_id__n: v.string(),
          termination_id__lte: v.string(),
          termination_id__lt: v.string(),
          termination_id__gte: v.string(),
          termination_id__gt: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(CableSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          label: v.string(),
          length: v.string(),
          length_unit: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          termination_a_type: v.string(),
          termination_a_id: v.string(),
          termination_b_type: v.string(),
          termination_b_id: v.string(),
          type: v.string(),
          status: v.string(),
          color: v.string(),
          device_id: v.string(),
          device: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          location_id: v.string(),
          location: v.string(),
          site_id: v.string(),
          site: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          length__n: v.string(),
          length__lte: v.string(),
          length__lt: v.string(),
          length__gte: v.string(),
          length__gt: v.string(),
          length_unit__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          termination_a_type__n: v.string(),
          termination_a_id__n: v.string(),
          termination_a_id__lte: v.string(),
          termination_a_id__lt: v.string(),
          termination_a_id__gte: v.string(),
          termination_a_id__gt: v.string(),
          termination_b_type__n: v.string(),
          termination_b_id__n: v.string(),
          termination_b_id__lte: v.string(),
          termination_b_id__lt: v.string(),
          termination_b_id__gte: v.string(),
          termination_b_id__gt: v.string(),
          type__n: v.string(),
          status__n: v.string(),
          color__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
    validator('query', v.object({ peer_device: v.string(), peer_interface: v.string() })),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ConsolePortTemplateSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          moduletype_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          type__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          moduletype_id__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ConsolePortSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          label: v.string(),
          description: v.string(),
          cable_end: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          module_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          cabled: v.string(),
          occupied: v.string(),
          connected: v.string(),
          type: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          cable_end__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          module_id__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          type__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ConsoleServerPortTemplateSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          moduletype_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          type__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          moduletype_id__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ConsoleServerPortSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          label: v.string(),
          description: v.string(),
          cable_end: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          module_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          cabled: v.string(),
          occupied: v.string(),
          connected: v.string(),
          type: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          cable_end__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          module_id__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          type__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(DeviceBayTemplateSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(DeviceBaySchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          label: v.string(),
          description: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(DeviceRoleSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          color: v.string(),
          vm_role: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          color__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(DeviceTypeSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          model: v.string(),
          slug: v.string(),
          part_number: v.string(),
          u_height: v.string(),
          is_full_depth: v.string(),
          subdevice_role: v.string(),
          airflow: v.string(),
          weight: v.string(),
          weight_unit: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          has_front_image: v.string(),
          has_rear_image: v.string(),
          console_ports: v.string(),
          console_server_ports: v.string(),
          power_ports: v.string(),
          power_outlets: v.string(),
          interfaces: v.string(),
          pass_through_ports: v.string(),
          module_bays: v.string(),
          device_bays: v.string(),
          inventory_items: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          model__n: v.string(),
          model__ic: v.string(),
          model__nic: v.string(),
          model__iew: v.string(),
          model__niew: v.string(),
          model__isw: v.string(),
          model__nisw: v.string(),
          model__ie: v.string(),
          model__nie: v.string(),
          model__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          part_number__n: v.string(),
          part_number__ic: v.string(),
          part_number__nic: v.string(),
          part_number__iew: v.string(),
          part_number__niew: v.string(),
          part_number__isw: v.string(),
          part_number__nisw: v.string(),
          part_number__ie: v.string(),
          part_number__nie: v.string(),
          part_number__empty: v.string(),
          u_height__n: v.string(),
          u_height__lte: v.string(),
          u_height__lt: v.string(),
          u_height__gte: v.string(),
          u_height__gt: v.string(),
          subdevice_role__n: v.string(),
          airflow__n: v.string(),
          weight__n: v.string(),
          weight__lte: v.string(),
          weight__lt: v.string(),
          weight__gte: v.string(),
          weight__gt: v.string(),
          weight_unit__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(DeviceWithConfigContextSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          asset_tag: v.string(),
          face: v.string(),
          position: v.string(),
          airflow: v.string(),
          vc_position: v.string(),
          vc_priority: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
          local_context_data: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          device_type: v.string(),
          device_type_id: v.string(),
          role_id: v.string(),
          role: v.string(),
          parent_device_id: v.string(),
          platform_id: v.string(),
          platform: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          rack_id: v.string(),
          cluster_id: v.string(),
          model: v.string(),
          name: v.string(),
          status: v.string(),
          is_full_depth: v.string(),
          mac_address: v.string(),
          serial: v.string(),
          has_primary_ip: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis_member: v.string(),
          console_ports: v.string(),
          console_server_ports: v.string(),
          power_ports: v.string(),
          power_outlets: v.string(),
          interfaces: v.string(),
          pass_through_ports: v.string(),
          module_bays: v.string(),
          device_bays: v.string(),
          primary_ip4_id: v.string(),
          primary_ip6_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          asset_tag__n: v.string(),
          asset_tag__ic: v.string(),
          asset_tag__nic: v.string(),
          asset_tag__iew: v.string(),
          asset_tag__niew: v.string(),
          asset_tag__isw: v.string(),
          asset_tag__nisw: v.string(),
          asset_tag__ie: v.string(),
          asset_tag__nie: v.string(),
          asset_tag__empty: v.string(),
          face__n: v.string(),
          position__n: v.string(),
          position__lte: v.string(),
          position__lt: v.string(),
          position__gte: v.string(),
          position__gt: v.string(),
          airflow__n: v.string(),
          vc_position__n: v.string(),
          vc_position__lte: v.string(),
          vc_position__lt: v.string(),
          vc_position__gte: v.string(),
          vc_position__gt: v.string(),
          vc_priority__n: v.string(),
          vc_priority__lte: v.string(),
          vc_priority__lt: v.string(),
          vc_priority__gte: v.string(),
          vc_priority__gt: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          device_type__n: v.string(),
          device_type_id__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          parent_device_id__n: v.string(),
          platform_id__n: v.string(),
          platform__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          rack_id__n: v.string(),
          cluster_id__n: v.string(),
          model__n: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          status__n: v.string(),
          mac_address__n: v.string(),
          mac_address__ic: v.string(),
          mac_address__nic: v.string(),
          mac_address__iew: v.string(),
          mac_address__niew: v.string(),
          mac_address__isw: v.string(),
          mac_address__nisw: v.string(),
          mac_address__ie: v.string(),
          mac_address__nie: v.string(),
          serial__n: v.string(),
          serial__ic: v.string(),
          serial__nic: v.string(),
          serial__iew: v.string(),
          serial__niew: v.string(),
          serial__isw: v.string(),
          serial__nisw: v.string(),
          serial__ie: v.string(),
          serial__nie: v.string(),
          serial__empty: v.string(),
          virtual_chassis_id__n: v.string(),
          primary_ip4_id__n: v.string(),
          primary_ip6_id__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.object({ method: v.string() })),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(FrontPortTemplateSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          color: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          moduletype_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          type__n: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          color__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          moduletype_id__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(FrontPortSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          label: v.string(),
          type: v.string(),
          color: v.string(),
          description: v.string(),
          cable_end: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          module_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          cabled: v.string(),
          occupied: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          type__n: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          color__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          cable_end__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          module_id__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(InterfaceTemplateSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          mgmt_only: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          moduletype_id: v.string(),
          poe_mode: v.string(),
          poe_type: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          type__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          moduletype_id__n: v.string(),
          poe_mode__n: v.string(),
          poe_type__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(InterfaceSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          label: v.string(),
          type: v.string(),
          enabled: v.string(),
          mtu: v.string(),
          mgmt_only: v.string(),
          poe_mode: v.string(),
          poe_type: v.string(),
          mode: v.string(),
          rf_role: v.string(),
          rf_channel: v.string(),
          rf_channel_frequency: v.string(),
          rf_channel_width: v.string(),
          tx_power: v.string(),
          description: v.string(),
          cable_end: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          module_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          cabled: v.string(),
          occupied: v.string(),
          connected: v.string(),
          kind: v.string(),
          parent_id: v.string(),
          bridge_id: v.string(),
          lag_id: v.string(),
          speed: v.string(),
          duplex: v.string(),
          mac_address: v.string(),
          wwn: v.string(),
          vlan_id: v.string(),
          vlan: v.string(),
          vrf_id: v.string(),
          vrf: v.string(),
          vdc_id: v.string(),
          vdc_identifier: v.string(),
          vdc: v.string(),
          l2vpn_id: v.string(),
          l2vpn: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          type__n: v.string(),
          mtu__n: v.string(),
          mtu__lte: v.string(),
          mtu__lt: v.string(),
          mtu__gte: v.string(),
          mtu__gt: v.string(),
          poe_mode__n: v.string(),
          poe_type__n: v.string(),
          mode__n: v.string(),
          rf_role__n: v.string(),
          rf_channel__n: v.string(),
          rf_channel_frequency__n: v.string(),
          rf_channel_frequency__lte: v.string(),
          rf_channel_frequency__lt: v.string(),
          rf_channel_frequency__gte: v.string(),
          rf_channel_frequency__gt: v.string(),
          rf_channel_width__n: v.string(),
          rf_channel_width__lte: v.string(),
          rf_channel_width__lt: v.string(),
          rf_channel_width__gte: v.string(),
          rf_channel_width__gt: v.string(),
          tx_power__n: v.string(),
          tx_power__lte: v.string(),
          tx_power__lt: v.string(),
          tx_power__gte: v.string(),
          tx_power__gt: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          cable_end__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          module_id__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          parent_id__n: v.string(),
          bridge_id__n: v.string(),
          lag_id__n: v.string(),
          speed__n: v.string(),
          speed__lte: v.string(),
          speed__lt: v.string(),
          speed__gte: v.string(),
          speed__gt: v.string(),
          duplex__n: v.string(),
          mac_address__n: v.string(),
          mac_address__ic: v.string(),
          mac_address__nic: v.string(),
          mac_address__iew: v.string(),
          mac_address__niew: v.string(),
          mac_address__isw: v.string(),
          mac_address__nisw: v.string(),
          mac_address__ie: v.string(),
          mac_address__nie: v.string(),
          wwn__n: v.string(),
          wwn__ic: v.string(),
          wwn__nic: v.string(),
          wwn__iew: v.string(),
          wwn__niew: v.string(),
          wwn__isw: v.string(),
          wwn__nisw: v.string(),
          wwn__ie: v.string(),
          wwn__nie: v.string(),
          vrf_id__n: v.string(),
          vrf__n: v.string(),
          vdc_id__n: v.string(),
          vdc_identifier__n: v.string(),
          vdc__n: v.string(),
          l2vpn_id__n: v.string(),
          l2vpn__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(InventoryItemRoleSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          color: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          color__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(InventoryItemTemplateSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          label: v.string(),
          part_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          parent_id: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          role_id: v.string(),
          role: v.string(),
          component_type: v.string(),
          component_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          part_id__n: v.string(),
          part_id__ic: v.string(),
          part_id__nic: v.string(),
          part_id__iew: v.string(),
          part_id__niew: v.string(),
          part_id__isw: v.string(),
          part_id__nisw: v.string(),
          part_id__ie: v.string(),
          part_id__nie: v.string(),
          part_id__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          parent_id__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          component_type__n: v.string(),
          component_id__n: v.string(),
          component_id__lte: v.string(),
          component_id__lt: v.string(),
          component_id__gte: v.string(),
          component_id__gt: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(InventoryItemSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          label: v.string(),
          part_id: v.string(),
          asset_tag: v.string(),
          discovered: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          parent_id: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          role_id: v.string(),
          role: v.string(),
          component_type: v.string(),
          component_id: v.string(),
          serial: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          part_id__n: v.string(),
          part_id__ic: v.string(),
          part_id__nic: v.string(),
          part_id__iew: v.string(),
          part_id__niew: v.string(),
          part_id__isw: v.string(),
          part_id__nisw: v.string(),
          part_id__ie: v.string(),
          part_id__nie: v.string(),
          part_id__empty: v.string(),
          asset_tag__n: v.string(),
          asset_tag__ic: v.string(),
          asset_tag__nic: v.string(),
          asset_tag__iew: v.string(),
          asset_tag__niew: v.string(),
          asset_tag__isw: v.string(),
          asset_tag__nisw: v.string(),
          asset_tag__ie: v.string(),
          asset_tag__nie: v.string(),
          asset_tag__empty: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          parent_id__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          component_type__n: v.string(),
          component_id__n: v.string(),
          component_id__lte: v.string(),
          component_id__lt: v.string(),
          component_id__gte: v.string(),
          component_id__gt: v.string(),
          serial__n: v.string(),
          serial__ic: v.string(),
          serial__nic: v.string(),
          serial__iew: v.string(),
          serial__niew: v.string(),
          serial__isw: v.string(),
          serial__nisw: v.string(),
          serial__ie: v.string(),
          serial__nie: v.string(),
          serial__empty: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(LocationSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          status: v.string(),
          description: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          parent_id: v.string(),
          parent: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          status__n: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          parent_id__n: v.string(),
          parent__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ManufacturerSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ModuleBayTemplateSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ModuleBaySchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          label: v.string(),
          description: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ModuleTypeSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          model: v.string(),
          part_number: v.string(),
          weight: v.string(),
          weight_unit: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          console_ports: v.string(),
          console_server_ports: v.string(),
          power_ports: v.string(),
          power_outlets: v.string(),
          interfaces: v.string(),
          pass_through_ports: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          model__n: v.string(),
          model__ic: v.string(),
          model__nic: v.string(),
          model__iew: v.string(),
          model__niew: v.string(),
          model__isw: v.string(),
          model__nisw: v.string(),
          model__ie: v.string(),
          model__nie: v.string(),
          model__empty: v.string(),
          part_number__n: v.string(),
          part_number__ic: v.string(),
          part_number__nic: v.string(),
          part_number__iew: v.string(),
          part_number__niew: v.string(),
          part_number__isw: v.string(),
          part_number__nisw: v.string(),
          part_number__ie: v.string(),
          part_number__nie: v.string(),
          part_number__empty: v.string(),
          weight__n: v.string(),
          weight__lte: v.string(),
          weight__lt: v.string(),
          weight__gte: v.string(),
          weight__gt: v.string(),
          weight_unit__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ModuleSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          status: v.string(),
          asset_tag: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          module_type_id: v.string(),
          module_type: v.string(),
          module_bay_id: v.string(),
          device_id: v.string(),
          serial: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          status__n: v.string(),
          asset_tag__n: v.string(),
          asset_tag__ic: v.string(),
          asset_tag__nic: v.string(),
          asset_tag__iew: v.string(),
          asset_tag__niew: v.string(),
          asset_tag__isw: v.string(),
          asset_tag__nisw: v.string(),
          asset_tag__ie: v.string(),
          asset_tag__nie: v.string(),
          asset_tag__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          module_type_id__n: v.string(),
          module_type__n: v.string(),
          module_bay_id__n: v.string(),
          device_id__n: v.string(),
          serial__n: v.string(),
          serial__ic: v.string(),
          serial__nic: v.string(),
          serial__iew: v.string(),
          serial__niew: v.string(),
          serial__isw: v.string(),
          serial__nisw: v.string(),
          serial__ie: v.string(),
          serial__nie: v.string(),
          serial__empty: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(PlatformSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          napalm_driver: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          manufacturer_id: v.string(),
          manufacturer: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          napalm_driver__n: v.string(),
          napalm_driver__ic: v.string(),
          napalm_driver__nic: v.string(),
          napalm_driver__iew: v.string(),
          napalm_driver__niew: v.string(),
          napalm_driver__isw: v.string(),
          napalm_driver__nisw: v.string(),
          napalm_driver__ie: v.string(),
          napalm_driver__nie: v.string(),
          napalm_driver__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          manufacturer_id__n: v.string(),
          manufacturer__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(PowerFeedSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          status: v.string(),
          type: v.string(),
          supply: v.string(),
          phase: v.string(),
          voltage: v.string(),
          amperage: v.string(),
          max_utilization: v.string(),
          cable_end: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          cabled: v.string(),
          occupied: v.string(),
          connected: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          power_panel_id: v.string(),
          rack_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          status__n: v.string(),
          type__n: v.string(),
          supply__n: v.string(),
          phase__n: v.string(),
          voltage__n: v.string(),
          voltage__lte: v.string(),
          voltage__lt: v.string(),
          voltage__gte: v.string(),
          voltage__gt: v.string(),
          amperage__n: v.string(),
          amperage__lte: v.string(),
          amperage__lt: v.string(),
          amperage__gte: v.string(),
          amperage__gt: v.string(),
          max_utilization__n: v.string(),
          max_utilization__lte: v.string(),
          max_utilization__lt: v.string(),
          max_utilization__gte: v.string(),
          max_utilization__gt: v.string(),
          cable_end__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          power_panel_id__n: v.string(),
          rack_id__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(PowerOutletTemplateSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          feed_leg: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          moduletype_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          type__n: v.string(),
          feed_leg__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          moduletype_id__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(PowerOutletSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          label: v.string(),
          feed_leg: v.string(),
          description: v.string(),
          cable_end: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          module_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          cabled: v.string(),
          occupied: v.string(),
          connected: v.string(),
          type: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          feed_leg__n: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          cable_end__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          module_id__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          type__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(PowerPanelSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(PowerPortTemplateSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          maximum_draw: v.string(),
          allocated_draw: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          moduletype_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          type__n: v.string(),
          maximum_draw__n: v.string(),
          maximum_draw__lte: v.string(),
          maximum_draw__lt: v.string(),
          maximum_draw__gte: v.string(),
          maximum_draw__gt: v.string(),
          allocated_draw__n: v.string(),
          allocated_draw__lte: v.string(),
          allocated_draw__lt: v.string(),
          allocated_draw__gte: v.string(),
          allocated_draw__gt: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          moduletype_id__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(PowerPortSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          label: v.string(),
          maximum_draw: v.string(),
          allocated_draw: v.string(),
          description: v.string(),
          cable_end: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          module_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          cabled: v.string(),
          occupied: v.string(),
          connected: v.string(),
          type: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          maximum_draw__n: v.string(),
          maximum_draw__lte: v.string(),
          maximum_draw__lt: v.string(),
          maximum_draw__gte: v.string(),
          maximum_draw__gt: v.string(),
          allocated_draw__n: v.string(),
          allocated_draw__lte: v.string(),
          allocated_draw__lt: v.string(),
          allocated_draw__gte: v.string(),
          allocated_draw__gt: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          cable_end__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          module_id__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          type__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(RackReservationSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          created: v.string(),
          description: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          rack_id: v.string(),
          site_id: v.string(),
          site: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          location_id: v.string(),
          location: v.string(),
          user_id: v.string(),
          user: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          rack_id__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          user_id__n: v.string(),
          user__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(RackRoleSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          color: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          color__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(RackSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          facility_id: v.string(),
          asset_tag: v.string(),
          u_height: v.string(),
          desc_units: v.string(),
          outer_width: v.string(),
          outer_depth: v.string(),
          outer_unit: v.string(),
          mounting_depth: v.string(),
          weight: v.string(),
          max_weight: v.string(),
          weight_unit: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          status: v.string(),
          type: v.string(),
          width: v.string(),
          role_id: v.string(),
          role: v.string(),
          serial: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          facility_id__n: v.string(),
          facility_id__ic: v.string(),
          facility_id__nic: v.string(),
          facility_id__iew: v.string(),
          facility_id__niew: v.string(),
          facility_id__isw: v.string(),
          facility_id__nisw: v.string(),
          facility_id__ie: v.string(),
          facility_id__nie: v.string(),
          facility_id__empty: v.string(),
          asset_tag__n: v.string(),
          asset_tag__ic: v.string(),
          asset_tag__nic: v.string(),
          asset_tag__iew: v.string(),
          asset_tag__niew: v.string(),
          asset_tag__isw: v.string(),
          asset_tag__nisw: v.string(),
          asset_tag__ie: v.string(),
          asset_tag__nie: v.string(),
          asset_tag__empty: v.string(),
          u_height__n: v.string(),
          u_height__lte: v.string(),
          u_height__lt: v.string(),
          u_height__gte: v.string(),
          u_height__gt: v.string(),
          outer_width__n: v.string(),
          outer_width__lte: v.string(),
          outer_width__lt: v.string(),
          outer_width__gte: v.string(),
          outer_width__gt: v.string(),
          outer_depth__n: v.string(),
          outer_depth__lte: v.string(),
          outer_depth__lt: v.string(),
          outer_depth__gte: v.string(),
          outer_depth__gt: v.string(),
          outer_unit__n: v.string(),
          mounting_depth__n: v.string(),
          mounting_depth__lte: v.string(),
          mounting_depth__lt: v.string(),
          mounting_depth__gte: v.string(),
          mounting_depth__gt: v.string(),
          weight__n: v.string(),
          weight__lte: v.string(),
          weight__lt: v.string(),
          weight__gte: v.string(),
          weight__gt: v.string(),
          max_weight__n: v.string(),
          max_weight__lte: v.string(),
          max_weight__lt: v.string(),
          max_weight__gte: v.string(),
          max_weight__gt: v.string(),
          weight_unit__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          status__n: v.string(),
          type__n: v.string(),
          width__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          serial__n: v.string(),
          serial__ic: v.string(),
          serial__nic: v.string(),
          serial__iew: v.string(),
          serial__niew: v.string(),
          serial__isw: v.string(),
          serial__nisw: v.string(),
          serial__ie: v.string(),
          serial__nie: v.string(),
          serial__empty: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
          content: { 'application/json': { schema: resolver(v.array(RackUnitSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        face: v.optional(v.picklist(['front', 'rear']), 'front'),
        render: v.optional(v.picklist(['json', 'svg']), 'json'),
        unit_width: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '220',
          ),
          v.metadata({ default: 220 }),
        ),
        unit_height: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '22',
          ),
          v.metadata({ default: 22 }),
        ),
        legend_width: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        margin_width: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
        exclude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        expand_devices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        include_images: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(RearPortTemplateSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type: v.string(),
          color: v.string(),
          positions: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          devicetype_id: v.string(),
          moduletype_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          type__n: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          color__empty: v.string(),
          positions__n: v.string(),
          positions__lte: v.string(),
          positions__lt: v.string(),
          positions__gte: v.string(),
          positions__gt: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          devicetype_id__n: v.string(),
          moduletype_id__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(RearPortSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          label: v.string(),
          type: v.string(),
          color: v.string(),
          positions: v.string(),
          description: v.string(),
          cable_end: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          rack_id: v.string(),
          rack: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_chassis_id: v.string(),
          virtual_chassis: v.string(),
          module_id: v.string(),
          created: v.string(),
          last_updated: v.string(),
          tag: v.string(),
          cabled: v.string(),
          occupied: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          label__n: v.string(),
          label__ic: v.string(),
          label__nic: v.string(),
          label__iew: v.string(),
          label__niew: v.string(),
          label__isw: v.string(),
          label__nisw: v.string(),
          label__ie: v.string(),
          label__nie: v.string(),
          label__empty: v.string(),
          type__n: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          color__empty: v.string(),
          positions__n: v.string(),
          positions__lte: v.string(),
          positions__lt: v.string(),
          positions__gte: v.string(),
          positions__gt: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          cable_end__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          rack_id__n: v.string(),
          rack__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_chassis_id__n: v.string(),
          virtual_chassis__n: v.string(),
          module_id__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(RegionSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
          parent_id: v.string(),
          parent: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          parent_id__n: v.string(),
          parent__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(SiteGroupSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
          parent_id: v.string(),
          parent: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          parent_id__n: v.string(),
          parent__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(SiteSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          facility: v.string(),
          latitude: v.string(),
          longitude: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
          status: v.string(),
          region_id: v.string(),
          region: v.string(),
          group_id: v.string(),
          group: v.string(),
          asn: v.string(),
          asn_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          facility__n: v.string(),
          facility__ic: v.string(),
          facility__nic: v.string(),
          facility__iew: v.string(),
          facility__niew: v.string(),
          facility__isw: v.string(),
          facility__nisw: v.string(),
          facility__ie: v.string(),
          facility__nie: v.string(),
          facility__empty: v.string(),
          latitude__n: v.string(),
          latitude__lte: v.string(),
          latitude__lt: v.string(),
          latitude__gte: v.string(),
          latitude__gt: v.string(),
          longitude__n: v.string(),
          longitude__lte: v.string(),
          longitude__lt: v.string(),
          longitude__gte: v.string(),
          longitude__gt: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          status__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          group_id__n: v.string(),
          group__n: v.string(),
          asn__n: v.string(),
          asn_id__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(VirtualChassisSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          domain: v.string(),
          name: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          master_id: v.string(),
          master: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group_id: v.string(),
          site_group: v.string(),
          site_id: v.string(),
          site: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          domain__n: v.string(),
          domain__ic: v.string(),
          domain__nic: v.string(),
          domain__iew: v.string(),
          domain__niew: v.string(),
          domain__isw: v.string(),
          domain__nisw: v.string(),
          domain__ie: v.string(),
          domain__nie: v.string(),
          domain__empty: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          master_id__n: v.string(),
          master__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group_id__n: v.string(),
          site_group__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(VirtualDeviceContextSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          device: v.string(),
          name: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          device_id: v.string(),
          status: v.string(),
          has_primary_ip: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          device__n: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          device_id__n: v.string(),
          status__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WritableVirtualDeviceContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
