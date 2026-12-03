import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(CableTerminationSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CableTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(CableTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/cable-terminations/',
    describeRoute({
      description: '',
      operationId: 'dcim_cable-terminations_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CableTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(CableTerminationSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CableTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(CableTerminationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/cable-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_cable-terminations_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CableTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CableTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(CableTerminationSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CableTerminationSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(CableTerminationSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(CableSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CableSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableCableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/cables/',
    describeRoute({
      description: '',
      operationId: 'dcim_cables_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CableSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableCableSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CableSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableCableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/cables/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_cables_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CableSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CableSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableCableSchema)),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CableSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableCableSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeviceSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ peer_device: Type.String(), peer_interface: Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ConsolePortTemplateSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsolePortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableConsolePortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-port-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsolePortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableConsolePortTemplateSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsolePortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableConsolePortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-port-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-port-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsolePortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsolePortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableConsolePortTemplateSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsolePortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableConsolePortTemplateSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ConsolePortSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsolePortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableConsolePortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-ports_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsolePortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableConsolePortSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsolePortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableConsolePortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-ports/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-ports_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsolePortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsolePortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableConsolePortSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsolePortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableConsolePortSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsolePortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ConsoleServerPortTemplateSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConsoleServerPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableConsoleServerPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-server-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-port-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConsoleServerPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableConsoleServerPortTemplateSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConsoleServerPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableConsoleServerPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-port-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-port-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConsoleServerPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConsoleServerPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableConsoleServerPortTemplateSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConsoleServerPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableConsoleServerPortTemplateSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ConsoleServerPortSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsoleServerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableConsoleServerPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/console-server-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-ports_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsoleServerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableConsoleServerPortSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsoleServerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableConsoleServerPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-ports/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-ports_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsoleServerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsoleServerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableConsoleServerPortSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsoleServerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableConsoleServerPortSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConsoleServerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(DeviceBayTemplateSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceBayTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableDeviceBayTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/device-bay-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bay-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceBayTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableDeviceBayTemplateSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceBayTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableDeviceBayTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bay-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bay-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceBayTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceBayTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableDeviceBayTemplateSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceBayTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableDeviceBayTemplateSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(DeviceBaySchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceBaySchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableDeviceBaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/device-bays/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bays_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceBaySchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableDeviceBaySchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceBaySchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableDeviceBaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bays/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bays_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceBaySchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceBaySchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableDeviceBaySchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceBaySchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableDeviceBaySchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(DeviceRoleSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(DeviceRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/device-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-roles_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(DeviceRoleSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(DeviceRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-roles_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(DeviceRoleSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(DeviceRoleSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(DeviceTypeSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableDeviceTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/device-types/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-types_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableDeviceTypeSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableDeviceTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-types/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-types_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableDeviceTypeSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableDeviceTypeSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(DeviceWithConfigContextSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeviceWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableDeviceWithConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/devices/',
    describeRoute({
      description: '',
      operationId: 'dcim_devices_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeviceWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableDeviceWithConfigContextSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeviceWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableDeviceWithConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/devices/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_devices_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeviceWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeviceWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableDeviceWithConfigContextSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeviceWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableDeviceWithConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/devices/:id/napalm/',
    describeRoute({
      description: 'Execute a NAPALM method on a Device',
      operationId: 'dcim_devices_napalm',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceNAPALMSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ method: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(FrontPortTemplateSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FrontPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableFrontPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/front-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-port-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FrontPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableFrontPortTemplateSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FrontPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableFrontPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-port-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-port-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FrontPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FrontPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableFrontPortTemplateSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FrontPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableFrontPortTemplateSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(FrontPortSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FrontPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableFrontPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/front-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-ports_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FrontPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableFrontPortSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FrontPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableFrontPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-ports/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-ports_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FrontPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FrontPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableFrontPortSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FrontPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableFrontPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-ports/:id/paths/',
    describeRoute({
      description: 'Return all CablePaths which traverse a given pass-through port.',
      operationId: 'dcim_front-ports_paths',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FrontPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(InterfaceTemplateSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterfaceTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableInterfaceTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/interface-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_interface-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterfaceTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableInterfaceTemplateSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterfaceTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableInterfaceTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interface-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_interface-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterfaceTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterfaceTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableInterfaceTemplateSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterfaceTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableInterfaceTemplateSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(InterfaceSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterfaceSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableInterfaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/interfaces/',
    describeRoute({
      description: '',
      operationId: 'dcim_interfaces_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterfaceSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableInterfaceSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterfaceSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableInterfaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interfaces/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_interfaces_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterfaceSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterfaceSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableInterfaceSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterfaceSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableInterfaceSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterfaceSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(InventoryItemRoleSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InventoryItemRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(InventoryItemRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/inventory-item-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-roles_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InventoryItemRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(InventoryItemRoleSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InventoryItemRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(InventoryItemRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-item-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-roles_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InventoryItemRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InventoryItemRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(InventoryItemRoleSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InventoryItemRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(InventoryItemRoleSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(InventoryItemTemplateSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InventoryItemTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableInventoryItemTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/inventory-item-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InventoryItemTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableInventoryItemTemplateSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InventoryItemTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableInventoryItemTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-item-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-item-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InventoryItemTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InventoryItemTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableInventoryItemTemplateSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InventoryItemTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableInventoryItemTemplateSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(InventoryItemSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InventoryItemSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableInventoryItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/inventory-items/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-items_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InventoryItemSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableInventoryItemSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InventoryItemSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableInventoryItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-items/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-items_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InventoryItemSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InventoryItemSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableInventoryItemSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InventoryItemSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableInventoryItemSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(LocationSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableLocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/locations/',
    describeRoute({
      description: '',
      operationId: 'dcim_locations_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableLocationSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableLocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/locations/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_locations_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableLocationSchema)),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableLocationSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ManufacturerSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ManufacturerSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(ManufacturerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/manufacturers/',
    describeRoute({
      description: '',
      operationId: 'dcim_manufacturers_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ManufacturerSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(ManufacturerSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ManufacturerSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(ManufacturerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/manufacturers/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_manufacturers_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ManufacturerSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ManufacturerSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(ManufacturerSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ManufacturerSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(ManufacturerSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ModuleBayTemplateSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleBayTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableModuleBayTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/module-bay-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bay-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleBayTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableModuleBayTemplateSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleBayTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableModuleBayTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-bay-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bay-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleBayTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleBayTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableModuleBayTemplateSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleBayTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableModuleBayTemplateSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ModuleBaySchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleBaySchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableModuleBaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/module-bays/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bays_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleBaySchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableModuleBaySchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleBaySchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableModuleBaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-bays/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-bays_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleBaySchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleBaySchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableModuleBaySchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleBaySchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableModuleBaySchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ModuleTypeSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableModuleTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/module-types/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-types_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableModuleTypeSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableModuleTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/module-types/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_module-types_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableModuleTypeSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ModuleTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableModuleTypeSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ModuleSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ModuleSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableModuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/modules/',
    describeRoute({
      description: '',
      operationId: 'dcim_modules_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ModuleSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableModuleSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ModuleSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableModuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/modules/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_modules_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ModuleSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ModuleSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableModuleSchema)),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ModuleSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableModuleSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(PlatformSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlatformSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePlatformSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/platforms/',
    describeRoute({
      description: '',
      operationId: 'dcim_platforms_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlatformSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePlatformSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlatformSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePlatformSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/platforms/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_platforms_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlatformSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlatformSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritablePlatformSchema)),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlatformSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritablePlatformSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(PowerFeedSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerFeedSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerFeedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-feeds/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-feeds_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerFeedSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerFeedSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerFeedSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerFeedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-feeds/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-feeds_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerFeedSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerFeedSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritablePowerFeedSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerFeedSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritablePowerFeedSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerFeedSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(PowerOutletTemplateSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerOutletTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerOutletTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-outlet-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlet-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerOutletTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerOutletTemplateSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerOutletTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerOutletTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlet-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlet-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerOutletTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerOutletTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritablePowerOutletTemplateSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerOutletTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritablePowerOutletTemplateSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(PowerOutletSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerOutletSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerOutletSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-outlets/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlets_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerOutletSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerOutletSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerOutletSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerOutletSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlets/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlets_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerOutletSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerOutletSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritablePowerOutletSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerOutletSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritablePowerOutletSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerOutletSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(PowerPanelSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPanelSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerPanelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-panels/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-panels_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPanelSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerPanelSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPanelSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerPanelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-panels/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-panels_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPanelSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPanelSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritablePowerPanelSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPanelSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritablePowerPanelSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(PowerPortTemplateSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-port-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerPortTemplateSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-port-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-port-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritablePowerPortTemplateSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritablePowerPortTemplateSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(PowerPortSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/power-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-ports_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerPortSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritablePowerPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-ports/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-ports_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritablePowerPortSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritablePowerPortSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PowerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(RackReservationSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RackReservationSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableRackReservationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/rack-reservations/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-reservations_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RackReservationSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableRackReservationSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RackReservationSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableRackReservationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-reservations/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-reservations_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RackReservationSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RackReservationSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableRackReservationSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RackReservationSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableRackReservationSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(RackRoleSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RackRoleSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(RackRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/rack-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-roles_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RackRoleSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(RackRoleSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RackRoleSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(RackRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-roles_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RackRoleSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RackRoleSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(RackRoleSchema)),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RackRoleSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(RackRoleSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(RackSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RackSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableRackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/racks/',
    describeRoute({
      description: '',
      operationId: 'dcim_racks_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RackSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableRackSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RackSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableRackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/racks/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_racks_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RackSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RackSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableRackSchema)),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RackSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableRackSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(RackUnitSchema))),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(RearPortTemplateSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RearPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableRearPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/rear-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-port-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RearPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableRearPortTemplateSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RearPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableRearPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-port-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-port-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RearPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RearPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableRearPortTemplateSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RearPortTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableRearPortTemplateSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(RearPortSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RearPortSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableRearPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/rear-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-ports_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RearPortSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableRearPortSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RearPortSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableRearPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-ports/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-ports_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RearPortSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RearPortSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableRearPortSchema)),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RearPortSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableRearPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-ports/:id/paths/',
    describeRoute({
      description: 'Return all CablePaths which traverse a given pass-through port.',
      operationId: 'dcim_rear-ports_paths',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RearPortSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(RegionSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RegionSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/regions/',
    describeRoute({
      description: '',
      operationId: 'dcim_regions_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RegionSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableRegionSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RegionSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/regions/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_regions_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RegionSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RegionSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableRegionSchema)),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RegionSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableRegionSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(SiteGroupSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SiteGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableSiteGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/site-groups/',
    describeRoute({
      description: '',
      operationId: 'dcim_site-groups_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SiteGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableSiteGroupSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SiteGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableSiteGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/site-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_site-groups_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SiteGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SiteGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableSiteGroupSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SiteGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableSiteGroupSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(SiteSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableSiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/sites/',
    describeRoute({
      description: '',
      operationId: 'dcim_sites_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableSiteSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableSiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/sites/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_sites_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableSiteSchema)),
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
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableSiteSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(VirtualChassisSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VirtualChassisSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableVirtualChassisSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/virtual-chassis/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-chassis_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VirtualChassisSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableVirtualChassisSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VirtualChassisSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableVirtualChassisSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-chassis/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-chassis_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VirtualChassisSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VirtualChassisSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableVirtualChassisSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VirtualChassisSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableVirtualChassisSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(VirtualDeviceContextSchema),
                  }),
                ),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VirtualDeviceContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableVirtualDeviceContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dcim/virtual-device-contexts/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-device-contexts_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VirtualDeviceContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableVirtualDeviceContextSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VirtualDeviceContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', toStandardSchemaV1(WritableVirtualDeviceContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-device-contexts/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-device-contexts_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VirtualDeviceContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VirtualDeviceContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableVirtualDeviceContextSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VirtualDeviceContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(WritableVirtualDeviceContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
