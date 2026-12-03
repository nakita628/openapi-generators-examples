import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(CableSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          length: Schema.optionalKey(Schema.String),
          length_unit: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          rack: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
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
          length__n: Schema.optionalKey(Schema.String),
          length__lte: Schema.optionalKey(Schema.String),
          length__lt: Schema.optionalKey(Schema.String),
          length__gte: Schema.optionalKey(Schema.String),
          length__gt: Schema.optionalKey(Schema.String),
          length_unit__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/cables/',
    describeRoute({
      description: '',
      operationId: 'dcim_cables_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CableSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableCableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/cables/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_cables_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CableSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_cables_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CableSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableCableSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_cables_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CableSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableCableSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ peer_device: Schema.String, peer_interface: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(ConsolePortSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          connection_status: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          connection_status__n: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(ConsolePortTemplateSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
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
          type__n: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/console-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-port-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsolePortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableConsolePortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-port-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_console-port-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsolePortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-port-templates_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsolePortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableConsolePortTemplateSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-port-templates_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsolePortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableConsolePortTemplateSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(ConsolePortSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          connection_status: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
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
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          connection_status__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/console-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-ports_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConsolePortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableConsolePortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-ports/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_console-ports_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConsolePortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-ports_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConsolePortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableConsolePortSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-ports_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConsolePortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableConsolePortSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConsolePortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_console-server-port-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(ConsoleServerPortTemplateSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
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
          type__n: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/console-server-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-port-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsoleServerPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableConsoleServerPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-port-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_console-server-port-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsoleServerPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-port-templates_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsoleServerPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableConsoleServerPortTemplateSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-port-templates_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsoleServerPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableConsoleServerPortTemplateSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(ConsoleServerPortSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          connection_status: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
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
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          connection_status__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/console-server-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-ports_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsoleServerPortSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableConsoleServerPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/console-server-ports/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_console-server-ports_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsoleServerPortSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-ports_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsoleServerPortSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableConsoleServerPortSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_console-server-ports_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsoleServerPortSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableConsoleServerPortSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsoleServerPortSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_device-bay-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(DeviceBayTemplateSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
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
          devicetype_id__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/device-bay-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bay-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceBayTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableDeviceBayTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bay-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_device-bay-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceBayTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-bay-templates_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceBayTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableDeviceBayTemplateSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-bay-templates_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceBayTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableDeviceBayTemplateSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(DeviceBaySchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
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
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/device-bays/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-bays_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceBaySchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableDeviceBaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-bays/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_device-bays_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceBaySchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-bays_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceBaySchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableDeviceBaySchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-bays_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceBaySchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableDeviceBaySchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(DeviceRoleSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          vm_role: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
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
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/device-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-roles_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(DeviceRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-roles/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_device-roles_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-roles_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(DeviceRoleSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-roles_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(DeviceRoleSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(DeviceTypeSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          part_number: Schema.optionalKey(Schema.String),
          u_height: Schema.optionalKey(Schema.String),
          is_full_depth: Schema.optionalKey(Schema.String),
          subdevice_role: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          console_ports: Schema.optionalKey(Schema.String),
          console_server_ports: Schema.optionalKey(Schema.String),
          power_ports: Schema.optionalKey(Schema.String),
          power_outlets: Schema.optionalKey(Schema.String),
          interfaces: Schema.optionalKey(Schema.String),
          pass_through_ports: Schema.optionalKey(Schema.String),
          device_bays: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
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
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          part_number__n: Schema.optionalKey(Schema.String),
          part_number__ic: Schema.optionalKey(Schema.String),
          part_number__nic: Schema.optionalKey(Schema.String),
          part_number__iew: Schema.optionalKey(Schema.String),
          part_number__niew: Schema.optionalKey(Schema.String),
          part_number__isw: Schema.optionalKey(Schema.String),
          part_number__nisw: Schema.optionalKey(Schema.String),
          part_number__ie: Schema.optionalKey(Schema.String),
          part_number__nie: Schema.optionalKey(Schema.String),
          u_height__n: Schema.optionalKey(Schema.String),
          u_height__lte: Schema.optionalKey(Schema.String),
          u_height__lt: Schema.optionalKey(Schema.String),
          u_height__gte: Schema.optionalKey(Schema.String),
          u_height__gt: Schema.optionalKey(Schema.String),
          subdevice_role__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/device-types/',
    describeRoute({
      description: '',
      operationId: 'dcim_device-types_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableDeviceTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/device-types/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_device-types_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-types_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableDeviceTypeSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_device-types_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableDeviceTypeSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(DeviceWithConfigContextSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          asset_tag: Schema.optionalKey(Schema.String),
          face: Schema.optionalKey(Schema.String),
          position: Schema.optionalKey(Schema.String),
          vc_position: Schema.optionalKey(Schema.String),
          vc_priority: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          local_context_data: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          device_type_id: Schema.optionalKey(Schema.String),
          role_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          platform_id: Schema.optionalKey(Schema.String),
          platform: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          rack_group_id: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          cluster_id: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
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
          device_bays: Schema.optionalKey(Schema.String),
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
          asset_tag__n: Schema.optionalKey(Schema.String),
          asset_tag__ic: Schema.optionalKey(Schema.String),
          asset_tag__nic: Schema.optionalKey(Schema.String),
          asset_tag__iew: Schema.optionalKey(Schema.String),
          asset_tag__niew: Schema.optionalKey(Schema.String),
          asset_tag__isw: Schema.optionalKey(Schema.String),
          asset_tag__nisw: Schema.optionalKey(Schema.String),
          asset_tag__ie: Schema.optionalKey(Schema.String),
          asset_tag__nie: Schema.optionalKey(Schema.String),
          face__n: Schema.optionalKey(Schema.String),
          position__n: Schema.optionalKey(Schema.String),
          position__lte: Schema.optionalKey(Schema.String),
          position__lt: Schema.optionalKey(Schema.String),
          position__gte: Schema.optionalKey(Schema.String),
          position__gt: Schema.optionalKey(Schema.String),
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
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
          device_type_id__n: Schema.optionalKey(Schema.String),
          role_id__n: Schema.optionalKey(Schema.String),
          role__n: Schema.optionalKey(Schema.String),
          platform_id__n: Schema.optionalKey(Schema.String),
          platform__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          rack_group_id__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          cluster_id__n: Schema.optionalKey(Schema.String),
          model__n: Schema.optionalKey(Schema.String),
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
          virtual_chassis_id__n: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/devices/',
    describeRoute({
      description: '',
      operationId: 'dcim_devices_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableDeviceWithConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/devices/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_devices_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_devices_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableDeviceWithConfigContextSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_devices_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableDeviceWithConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/devices/:id/graphs/',
    describeRoute({
      description: 'A convenience method for rendering graphs for a particular Device.',
      operationId: 'dcim_devices_graphs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceWithConfigContextSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    '/dcim/devices/:id/napalm/',
    describeRoute({
      description: 'Execute a NAPALM method on a Device',
      operationId: 'dcim_devices_napalm',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceNAPALMSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ method: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(FrontPortTemplateSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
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
          type__n: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/front-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-port-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FrontPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableFrontPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-port-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_front-port-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FrontPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_front-port-templates_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FrontPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableFrontPortTemplateSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_front-port-templates_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FrontPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableFrontPortTemplateSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(FrontPortSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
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
          type__n: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/front-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_front-ports_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FrontPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableFrontPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/front-ports/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_front-ports_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FrontPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_front-ports_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FrontPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableFrontPortSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_front-ports_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FrontPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableFrontPortSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FrontPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    '/dcim/interface-connections/',
    describeRoute({
      description: '',
      operationId: 'dcim_interface-connections_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(InterfaceConnectionSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection_status: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          connection_status__n: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(InterfaceTemplateSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          mgmt_only: Schema.optionalKey(Schema.String),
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
          type__n: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/interface-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_interface-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InterfaceTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableInterfaceTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interface-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_interface-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InterfaceTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_interface-templates_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InterfaceTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableInterfaceTemplateSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_interface-templates_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InterfaceTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableInterfaceTemplateSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(DeviceInterfaceSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          connection_status: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.String),
          mtu: Schema.optionalKey(Schema.String),
          mgmt_only: Schema.optionalKey(Schema.String),
          mode: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
          kind: Schema.optionalKey(Schema.String),
          lag_id: Schema.optionalKey(Schema.String),
          mac_address: Schema.optionalKey(Schema.String),
          vlan_id: Schema.optionalKey(Schema.String),
          vlan: Schema.optionalKey(Schema.String),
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
          connection_status__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          mtu__n: Schema.optionalKey(Schema.String),
          mtu__lte: Schema.optionalKey(Schema.String),
          mtu__lt: Schema.optionalKey(Schema.String),
          mtu__gte: Schema.optionalKey(Schema.String),
          mtu__gt: Schema.optionalKey(Schema.String),
          mode__n: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          lag_id__n: Schema.optionalKey(Schema.String),
          mac_address__n: Schema.optionalKey(Schema.String),
          mac_address__ic: Schema.optionalKey(Schema.String),
          mac_address__nic: Schema.optionalKey(Schema.String),
          mac_address__iew: Schema.optionalKey(Schema.String),
          mac_address__niew: Schema.optionalKey(Schema.String),
          mac_address__isw: Schema.optionalKey(Schema.String),
          mac_address__nisw: Schema.optionalKey(Schema.String),
          mac_address__ie: Schema.optionalKey(Schema.String),
          mac_address__nie: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/interfaces/',
    describeRoute({
      description: '',
      operationId: 'dcim_interfaces_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceInterfaceSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableDeviceInterfaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interfaces/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_interfaces_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceInterfaceSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_interfaces_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceInterfaceSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableDeviceInterfaceSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_interfaces_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceInterfaceSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableDeviceInterfaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/interfaces/:id/graphs/',
    describeRoute({
      description: 'A convenience method for rendering graphs for a particular interface.',
      operationId: 'dcim_interfaces_graphs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceInterfaceSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    '/dcim/interfaces/:id/trace/',
    describeRoute({
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_interfaces_trace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceInterfaceSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    '/dcim/inventory-items/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_inventory-items_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(InventoryItemSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          part_id: Schema.optionalKey(Schema.String),
          asset_tag: Schema.optionalKey(Schema.String),
          discovered: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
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
          part_id__n: Schema.optionalKey(Schema.String),
          part_id__ic: Schema.optionalKey(Schema.String),
          part_id__nic: Schema.optionalKey(Schema.String),
          part_id__iew: Schema.optionalKey(Schema.String),
          part_id__niew: Schema.optionalKey(Schema.String),
          part_id__isw: Schema.optionalKey(Schema.String),
          part_id__nisw: Schema.optionalKey(Schema.String),
          part_id__ie: Schema.optionalKey(Schema.String),
          part_id__nie: Schema.optionalKey(Schema.String),
          asset_tag__n: Schema.optionalKey(Schema.String),
          asset_tag__ic: Schema.optionalKey(Schema.String),
          asset_tag__nic: Schema.optionalKey(Schema.String),
          asset_tag__iew: Schema.optionalKey(Schema.String),
          asset_tag__niew: Schema.optionalKey(Schema.String),
          asset_tag__isw: Schema.optionalKey(Schema.String),
          asset_tag__nisw: Schema.optionalKey(Schema.String),
          asset_tag__ie: Schema.optionalKey(Schema.String),
          asset_tag__nie: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          parent_id__n: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/inventory-items/',
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-items_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InventoryItemSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableInventoryItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/inventory-items/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_inventory-items_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InventoryItemSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-items_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InventoryItemSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableInventoryItemSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_inventory-items_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InventoryItemSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableInventoryItemSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(ManufacturerSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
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
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/manufacturers/',
    describeRoute({
      description: '',
      operationId: 'dcim_manufacturers_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ManufacturerSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(ManufacturerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/manufacturers/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_manufacturers_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ManufacturerSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_manufacturers_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ManufacturerSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(ManufacturerSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_manufacturers_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ManufacturerSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(ManufacturerSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(PlatformSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          napalm_driver: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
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
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          napalm_driver__n: Schema.optionalKey(Schema.String),
          napalm_driver__ic: Schema.optionalKey(Schema.String),
          napalm_driver__nic: Schema.optionalKey(Schema.String),
          napalm_driver__iew: Schema.optionalKey(Schema.String),
          napalm_driver__niew: Schema.optionalKey(Schema.String),
          napalm_driver__isw: Schema.optionalKey(Schema.String),
          napalm_driver__nisw: Schema.optionalKey(Schema.String),
          napalm_driver__ie: Schema.optionalKey(Schema.String),
          napalm_driver__nie: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          manufacturer_id__n: Schema.optionalKey(Schema.String),
          manufacturer__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/platforms/',
    describeRoute({
      description: '',
      operationId: 'dcim_platforms_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlatformSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritablePlatformSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/platforms/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_platforms_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlatformSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_platforms_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlatformSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritablePlatformSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_platforms_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlatformSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritablePlatformSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(PowerPortSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          connection_status: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          connection_status__n: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(PowerFeedSchema),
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
          created: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          power_panel_id: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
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
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          power_panel_id__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/power-feeds/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-feeds_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerFeedSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritablePowerFeedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-feeds/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-feeds_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerFeedSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-feeds_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerFeedSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritablePowerFeedSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-feeds_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerFeedSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritablePowerFeedSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(PowerOutletTemplateSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          feed_leg: Schema.optionalKey(Schema.String),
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
          type__n: Schema.optionalKey(Schema.String),
          feed_leg__n: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/power-outlet-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlet-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PowerOutletTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritablePowerOutletTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlet-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-outlet-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PowerOutletTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlet-templates_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PowerOutletTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritablePowerOutletTemplateSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlet-templates_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PowerOutletTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritablePowerOutletTemplateSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(PowerOutletSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          feed_leg: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          connection_status: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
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
          connection_status__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/power-outlets/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlets_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerOutletSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritablePowerOutletSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-outlets/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-outlets_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerOutletSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlets_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerOutletSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritablePowerOutletSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-outlets_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerOutletSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritablePowerOutletSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerOutletSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-panels_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(PowerPanelSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          rack_group_id: Schema.optionalKey(Schema.String),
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
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          rack_group_id__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/power-panels/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-panels_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerPanelSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritablePowerPanelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-panels/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-panels_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerPanelSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-panels_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerPanelSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritablePowerPanelSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-panels_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerPanelSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritablePowerPanelSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(PowerPortTemplateSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          maximum_draw: Schema.optionalKey(Schema.String),
          allocated_draw: Schema.optionalKey(Schema.String),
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
          devicetype_id__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/power-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-port-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PowerPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritablePowerPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-port-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-port-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PowerPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-port-templates_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PowerPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritablePowerPortTemplateSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-port-templates_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PowerPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritablePowerPortTemplateSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(PowerPortSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          maximum_draw: Schema.optionalKey(Schema.String),
          allocated_draw: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          connection_status: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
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
          connection_status__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/power-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_power-ports_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritablePowerPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/power-ports/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-ports_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-ports_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritablePowerPortSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_power-ports_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritablePowerPortSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PowerPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    '/dcim/rack-groups/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rack-groups_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(RackGroupSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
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
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          parent_id__n: Schema.optionalKey(Schema.String),
          parent__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/rack-groups/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-groups_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RackGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableRackGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-groups/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rack-groups_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RackGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    '/dcim/rack-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-groups_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RackGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableRackGroupSchema)),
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
    '/dcim/rack-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-groups_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RackGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableRackGroupSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(RackReservationSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          rack_id: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          group_id: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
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
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          rack_id__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          group_id__n: Schema.optionalKey(Schema.String),
          group__n: Schema.optionalKey(Schema.String),
          user_id__n: Schema.optionalKey(Schema.String),
          user__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/rack-reservations/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-reservations_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RackReservationSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableRackReservationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-reservations/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rack-reservations_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RackReservationSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_rack-reservations_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RackReservationSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableRackReservationSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_rack-reservations_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RackReservationSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableRackReservationSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(RackRoleSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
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
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/rack-roles/',
    describeRoute({
      description: '',
      operationId: 'dcim_rack-roles_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RackRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(RackRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rack-roles/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rack-roles_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RackRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_rack-roles_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RackRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(RackRoleSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_rack-roles_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RackRoleSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(RackRoleSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(RackSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          facility_id: Schema.optionalKey(Schema.String),
          asset_tag: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          width: Schema.optionalKey(Schema.String),
          u_height: Schema.optionalKey(Schema.String),
          desc_units: Schema.optionalKey(Schema.String),
          outer_width: Schema.optionalKey(Schema.String),
          outer_depth: Schema.optionalKey(Schema.String),
          outer_unit: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          group_id: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          role_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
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
          facility_id__n: Schema.optionalKey(Schema.String),
          facility_id__ic: Schema.optionalKey(Schema.String),
          facility_id__nic: Schema.optionalKey(Schema.String),
          facility_id__iew: Schema.optionalKey(Schema.String),
          facility_id__niew: Schema.optionalKey(Schema.String),
          facility_id__isw: Schema.optionalKey(Schema.String),
          facility_id__nisw: Schema.optionalKey(Schema.String),
          facility_id__ie: Schema.optionalKey(Schema.String),
          facility_id__nie: Schema.optionalKey(Schema.String),
          asset_tag__n: Schema.optionalKey(Schema.String),
          asset_tag__ic: Schema.optionalKey(Schema.String),
          asset_tag__nic: Schema.optionalKey(Schema.String),
          asset_tag__iew: Schema.optionalKey(Schema.String),
          asset_tag__niew: Schema.optionalKey(Schema.String),
          asset_tag__isw: Schema.optionalKey(Schema.String),
          asset_tag__nisw: Schema.optionalKey(Schema.String),
          asset_tag__ie: Schema.optionalKey(Schema.String),
          asset_tag__nie: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          width__n: Schema.optionalKey(Schema.String),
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
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          group_id__n: Schema.optionalKey(Schema.String),
          group__n: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          role_id__n: Schema.optionalKey(Schema.String),
          role__n: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/racks/',
    describeRoute({
      description: '',
      operationId: 'dcim_racks_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RackSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableRackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/racks/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_racks_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RackSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_racks_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RackSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableRackSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_racks_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RackSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableRackSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RackUnitSchema))),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rear-port-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(RearPortTemplateSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          positions: Schema.optionalKey(Schema.String),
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
          type__n: Schema.optionalKey(Schema.String),
          positions__n: Schema.optionalKey(Schema.String),
          positions__lte: Schema.optionalKey(Schema.String),
          positions__lt: Schema.optionalKey(Schema.String),
          positions__gte: Schema.optionalKey(Schema.String),
          positions__gt: Schema.optionalKey(Schema.String),
          devicetype_id__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/rear-port-templates/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-port-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RearPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableRearPortTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-port-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rear-port-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RearPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_rear-port-templates_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RearPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableRearPortTemplateSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_rear-port-templates_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RearPortTemplateSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableRearPortTemplateSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(RearPortSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          positions: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          cabled: Schema.optionalKey(Schema.String),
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
          type__n: Schema.optionalKey(Schema.String),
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
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/rear-ports/',
    describeRoute({
      description: '',
      operationId: 'dcim_rear-ports_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RearPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableRearPortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/rear-ports/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rear-ports_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RearPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_rear-ports_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RearPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableRearPortSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_rear-ports_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RearPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableRearPortSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RearPortSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_regions_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(RegionSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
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
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          parent_id__n: Schema.optionalKey(Schema.String),
          parent__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/regions/',
    describeRoute({
      description: '',
      operationId: 'dcim_regions_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RegionSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/regions/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_regions_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RegionSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_regions_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RegionSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableRegionSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_regions_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RegionSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableRegionSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(SiteSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          facility: Schema.optionalKey(Schema.String),
          asn: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(Schema.String),
          longitude: Schema.optionalKey(Schema.String),
          contact_name: Schema.optionalKey(Schema.String),
          contact_phone: Schema.optionalKey(Schema.String),
          contact_email: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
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
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          facility__n: Schema.optionalKey(Schema.String),
          facility__ic: Schema.optionalKey(Schema.String),
          facility__nic: Schema.optionalKey(Schema.String),
          facility__iew: Schema.optionalKey(Schema.String),
          facility__niew: Schema.optionalKey(Schema.String),
          facility__isw: Schema.optionalKey(Schema.String),
          facility__nisw: Schema.optionalKey(Schema.String),
          facility__ie: Schema.optionalKey(Schema.String),
          facility__nie: Schema.optionalKey(Schema.String),
          asn__n: Schema.optionalKey(Schema.String),
          asn__lte: Schema.optionalKey(Schema.String),
          asn__lt: Schema.optionalKey(Schema.String),
          asn__gte: Schema.optionalKey(Schema.String),
          asn__gt: Schema.optionalKey(Schema.String),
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
          contact_name__n: Schema.optionalKey(Schema.String),
          contact_name__ic: Schema.optionalKey(Schema.String),
          contact_name__nic: Schema.optionalKey(Schema.String),
          contact_name__iew: Schema.optionalKey(Schema.String),
          contact_name__niew: Schema.optionalKey(Schema.String),
          contact_name__isw: Schema.optionalKey(Schema.String),
          contact_name__nisw: Schema.optionalKey(Schema.String),
          contact_name__ie: Schema.optionalKey(Schema.String),
          contact_name__nie: Schema.optionalKey(Schema.String),
          contact_phone__n: Schema.optionalKey(Schema.String),
          contact_phone__ic: Schema.optionalKey(Schema.String),
          contact_phone__nic: Schema.optionalKey(Schema.String),
          contact_phone__iew: Schema.optionalKey(Schema.String),
          contact_phone__niew: Schema.optionalKey(Schema.String),
          contact_phone__isw: Schema.optionalKey(Schema.String),
          contact_phone__nisw: Schema.optionalKey(Schema.String),
          contact_phone__ie: Schema.optionalKey(Schema.String),
          contact_phone__nie: Schema.optionalKey(Schema.String),
          contact_email__n: Schema.optionalKey(Schema.String),
          contact_email__ic: Schema.optionalKey(Schema.String),
          contact_email__nic: Schema.optionalKey(Schema.String),
          contact_email__iew: Schema.optionalKey(Schema.String),
          contact_email__niew: Schema.optionalKey(Schema.String),
          contact_email__isw: Schema.optionalKey(Schema.String),
          contact_email__nisw: Schema.optionalKey(Schema.String),
          contact_email__ie: Schema.optionalKey(Schema.String),
          contact_email__nie: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/sites/',
    describeRoute({
      description: '',
      operationId: 'dcim_sites_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SiteSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableSiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/sites/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_sites_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SiteSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_sites_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SiteSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableSiteSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_sites_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SiteSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableSiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/sites/:id/graphs/',
    describeRoute({
      description: 'A convenience method for rendering graphs for a particular site.',
      operationId: 'dcim_sites_graphs',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SiteSchema)) },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    '/dcim/virtual-chassis/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_virtual-chassis_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.Array(VirtualChassisSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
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
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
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
  .post(
    '/dcim/virtual-chassis/',
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-chassis_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VirtualChassisSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator('json', Schema.toStandardSchemaV1(WritableVirtualChassisSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dcim/virtual-chassis/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'dcim_virtual-chassis_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VirtualChassisSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-chassis_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VirtualChassisSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableVirtualChassisSchema)),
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
    describeRoute({
      description: '',
      operationId: 'dcim_virtual-chassis_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VirtualChassisSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['dcim'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WritableVirtualChassisSchema)),
    (c) => { throw new Error('Not implemented') },
  )
