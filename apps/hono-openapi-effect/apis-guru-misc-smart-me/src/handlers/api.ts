import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AccessTokenToPutSchema,
  ActionInformationSchema,
  ActionToPostSchema,
  AdditionalDeviceInformationSchema,
  AutoExportSettingsSchema,
  CustomDeviceToPostSchema,
  DeviceSchema,
  DeviceInPastSchema,
  DeviceToPostSchema,
  FolderDataSchema,
  FolderMenuConfigurationSchema,
  FolderMenuItemSchema,
  FolderSettingsSchema,
  MBusDataSchema,
  MeterFolderInformationSchema,
  MeterFolderInformationToPostSchema,
  ObjectSchema,
  PicoChargingDataSchema,
  PicoChargingHistoryDataSchema,
  PicoLoadmanagementGroupDtoSchema,
  PicoSettingsDtoSchema,
  RegisterRealtimeApiDataSchema,
  SmartMeDeviceConfigurationContainerSchema,
  SubUserDataSchema,
  UserSchema,
  VMeterToActivateSchema,
  VMeterToDeactivateSchema,
  ValuesDataSchema,
  VirtualTariffConsumptionDataSchema,
  VirtualTariffsOfFolderSchema,
} from '../components'

export const apiHandler = new Hono()
  .put(
    '/api/AccessToken',
    describeRoute({
      deprecated: false,
      description: 'Creates a Access Token to write on a Card (e.g. NFC)',
      operationId: 'AccessToken_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a Access Token to write on a Card (e.g. NFC)',
      tags: ['AccessToken'],
    }),
    validator('json', Schema.toStandardSchemaV1(AccessTokenToPutSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CardId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The ID of the Card' }),
          ),
          UserId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The ID of the User. The credentials provided must have permission to edit the user.\r\n            If no ID is provided, the user in the credentials is taken.',
            }),
          ),
        }).annotate({ description: 'Container Class for the Put action of an Access Token' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Account/login',
    describeRoute({
      deprecated: false,
      operationId: 'Account_Login',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/login',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Actions',
    describeRoute({
      deprecated: false,
      description: 'Set an action for the specified device.',
      operationId: 'Actions_Post',
      responses: { '204': { description: 'No Content' } },
      summary: 'Set an action for the specified device.',
      tags: ['Actions'],
    }),
    validator('json', Schema.toStandardSchemaV1(ActionToPostSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Actions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ObisCode: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The ObisCode (ID) of the Action' }),
                    ),
                    Value: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'The Value to Post' }),
                    ),
                  }).annotate({ description: 'Container class for an action item' }),
                ),
              ),
            ).annotate({ description: 'List with all Actions for this device' }),
          ),
          DeviceID: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the Device' }),
          ),
        }).annotate({ description: 'Container Class for an action to post' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Actions/:id',
    describeRoute({
      deprecated: false,
      description: 'Gets all available Actions of a Device',
      operationId: 'Actions_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ActionInformationSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ActionInformationSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ActionInformationSchema))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ActionInformationSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all available Actions of a Device',
      tags: ['Actions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/AdditionalDeviceInformation/:id',
    describeRoute({
      deprecated: false,
      description: 'Gets the additional information (e.g. Firmware Version) about a device.',
      operationId: 'AdditionalDeviceInformation_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdditionalDeviceInformationSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdditionalDeviceInformationSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the additional information (e.g. Firmware Version) about a device.',
      tags: ['AdditionalDeviceInformation'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/CustomDevice',
    describeRoute({
      deprecated: false,
      description: 'Gets all Devices',
      operationId: 'CustomDevice_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CustomDeviceToPostSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CustomDeviceToPostSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CustomDeviceToPostSchema))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CustomDeviceToPostSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all Custom Devices',
      tags: ['CustomDevice'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/CustomDevice',
    describeRoute({
      deprecated: false,
      description:
        "Creates or updates a Custom Device or updates it's values.\r\n            A Custom Device can be any device that like to add some measurement values to the smart-me Cloud.\r\n            Only use a custom device for all non meters.\r\n            For a new device leave the ID empty. To create a device you have to set the DeviceEnergyType.\r\n            To update values, add the ID of the device and the values you like to set.  (See the Data Type Model for more Information)",
      operationId: 'CustomDevice_Post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomDeviceToPostSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomDeviceToPostSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(CustomDeviceToPostSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomDeviceToPostSchema)) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: "Creates or updates a Custom Device or updates it's values.",
      tags: ['CustomDevice'],
    }),
    validator('json', Schema.toStandardSchemaV1(CustomDeviceToPostSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the device' })),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Name of the Device' }),
          ),
          Serial: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The Serial number' }),
          ),
          ValueDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The Date of the Value (in UTC). If this is null the Server Time is used.',
            }),
          ),
          Values: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The Name of the Value.' }),
                    ),
                    Value: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'The Value' }),
                    ),
                  }).annotate({ description: 'Container Class for the Custom Device Values' }),
                ),
              ),
            ).annotate({ description: 'The Values of the custom Device' }),
          ),
        }).annotate({ description: 'Container Class for the Web API' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/CustomDevice/:id',
    describeRoute({
      deprecated: false,
      description: "Gets a Device by it's ID",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomDeviceToPostSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomDeviceToPostSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(CustomDeviceToPostSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomDeviceToPostSchema)) },
          },
          description: 'OK',
        },
      },
      summary: "Gets a Custom Device by it's ID",
      tags: ['CustomDevice'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/DeviceBySerial',
    describeRoute({
      deprecated: false,
      description: 'Gets a Device by it\'s Serial Number. The Serial is the part before the "-".',
      operationId: 'DeviceBySerial_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a Device by it\'s Serial Number. The Serial is the part before the "-".',
      tags: ['DeviceBySerial'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Devices',
    describeRoute({
      deprecated: false,
      description: 'Gets all Devices',
      operationId: 'Devices_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all Devices',
      tags: ['Devices'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Devices',
    describeRoute({
      deprecated: false,
      description:
        "Creates or updates a Device or updates it's values. \r\n            For a new device leave the ID empty. To create a device you have to set the DeviceEnergyType.\r\n            To update values, add the ID of the device and the values you like to set.  (See the Data Type Model for more Information)",
      operationId: 'Devices_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceToPostSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(DeviceToPostSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceToPostSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DeviceToPostSchema)) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: "Creates or updates a Device or updates it's values.",
      tags: ['Devices'],
    }),
    validator('json', Schema.toStandardSchemaV1(DeviceToPostSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ActivePower: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Active Power or current flow rate. In kW or m3/h' }),
          ),
          CounterReading: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The Meter Counter Reading (Total Energy used) in kWh or m3.',
              }),
          ),
          CounterReadingExport: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Meter Counter Reading only export' }),
          ),
          CounterReadingExportT1: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Meter Counter Reading only export (Tariff 1)' }),
          ),
          CounterReadingExportT2: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Meter Counter Reading only export (Tariff 2)' }),
          ),
          CounterReadingT1: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Meter Counter Reading Tariff 1 in kWh or m3.' }),
          ),
          CounterReadingT2: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Meter Counter Reading Tariff 2 in kWh or m3.' }),
          ),
          Current: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Current (in A)' }),
          ),
          CurrentL1: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Current Phase L1 (in A)' }),
          ),
          CurrentL2: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Current Phase L2 (in A)' }),
          ),
          CurrentL3: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Current Phase L3 (in A)' }),
          ),
          DeviceEnergyType: Schema.optionalKey(
            Schema.Literals([
              'MeterTypeUnknown',
              'MeterTypeElectricity',
              'MeterTypeWater',
              'MeterTypeGas',
              'MeterTypeHeat',
              'MeterTypeHCA',
              'MeterTypeAllMeters',
              'MeterTypeTemperature',
              'MeterTypeMBusGateway',
              'MeterTypeRS485Gateway',
              'MeterTypeCustomDevice',
              'MeterTypeCompressedAir',
              'MeterTypeSolarLog',
              'MeterTypeVirtualMeter',
              'MeterTypeWMBusGateway',
            ]).annotate({ description: 'The Energy Type of this device' }),
          ),
          DigitalInput1: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'The digital input number 1' }),
          ),
          Id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the device' })),
          MeterSubType: Schema.optionalKey(
            Schema.Literals([
              'MeterSubTypeUnknown',
              'MeterSubTypeCold',
              'MeterSubTypeHeat',
              'MeterSubTypeChargingStation',
              'MeterSubTypeElectricity',
              'MeterSubTypeWater',
              'MeterSubTypeGas',
              'MeterSubTypeElectricityHeat',
              'MeterSubTypeTemperature',
              'MeterSubTypeVirtualBattery',
            ]).annotate({ description: 'The Sub Type of this Meter.' }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Name of the Device' }),
          ),
          PowerFactor: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Power Factor (cos phi). Range: 0 - 1' }),
          ),
          PowerFactorL1: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Power Factor (cos phi) Phase L1. Range: 0 - 1' }),
          ),
          PowerFactorL2: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Power Factor (cos phi) Phase L2. Range: 0 - 1' }),
          ),
          PowerFactorL3: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Power Factor (cos phi) Phase L3. Range: 0 - 1' }),
          ),
          Serial: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The Serial number' }),
          ),
          Temperature: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Temperature (in degree celsius)' }),
          ),
          ValueDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The Date of the Value (in UTC). If this is null the Server Time is used.',
            }),
          ),
          Voltage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Voltage (in V)' }),
          ),
          VoltageL1: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Voltage Phase L1 (in V)' }),
          ),
          VoltageL2: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Voltage Phase L2 (in V)' }),
          ),
          VoltageL3: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Voltage Phase L3 (in V)' }),
          ),
        }).annotate({ description: 'Container Class for the Web API' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Devices/:id',
    describeRoute({
      deprecated: false,
      description: "Gets a Device by it's ID",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: "Gets a Device by it's ID",
      tags: ['Devices'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/Devices/:id',
    describeRoute({
      deprecated: false,
      description:
        'Updates the On/Off Switch on a device\r\n            For new implementations please use the "actions" command',
      operationId: 'Devices_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '405': { description: 'MethodNotAllowed' },
      },
      summary:
        'Updates the On/Off Switch on a device. \r\n            For new implementations please use the "actions" command',
      tags: ['Devices'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          switchState: Schema.String.check(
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
          switchNumber: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/DevicesByEnergy',
    describeRoute({
      deprecated: false,
      description: 'Gets all Devices for an Energy Type',
      operationId: 'DevicesByEnergy_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all Devices for an Energy Type',
      tags: ['DevicesByEnergy'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterEnergyType: Schema.Literals([
            'MeterTypeUnknown',
            'MeterTypeElectricity',
            'MeterTypeWater',
            'MeterTypeGas',
            'MeterTypeHeat',
            'MeterTypeHCA',
            'MeterTypeAllMeters',
            'MeterTypeTemperature',
            'MeterTypeMBusGateway',
            'MeterTypeRS485Gateway',
            'MeterTypeCustomDevice',
            'MeterTypeCompressedAir',
            'MeterTypeSolarLog',
            'MeterTypeVirtualMeter',
            'MeterTypeWMBusGateway',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/DevicesBySubType',
    describeRoute({
      deprecated: false,
      description: "Gets all Devices by it's Sub Type (e.g. E-Charging Station)",
      operationId: 'DevicesBySubType_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))) },
          },
          description: 'OK',
        },
      },
      summary: "Gets all Devices by it's Sub Type (e.g. E-Charging Station)",
      tags: ['DevicesBySubType'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterSubType: Schema.Literals([
            'MeterSubTypeUnknown',
            'MeterSubTypeCold',
            'MeterSubTypeHeat',
            'MeterSubTypeChargingStation',
            'MeterSubTypeElectricity',
            'MeterSubTypeWater',
            'MeterSubTypeGas',
            'MeterSubTypeElectricityHeat',
            'MeterSubTypeTemperature',
            'MeterSubTypeVirtualBattery',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/FastSendDeviceValues/:id',
    describeRoute({
      deprecated: false,
      operationId: 'FastSendDeviceValues_Get',
      responses: { '204': { description: 'No Content' } },
      summary:
        "Force a device to send the data every second (if supported). This for about 30s.\r\n            Don't use this call to force a device to send the data every second for a longer time.",
      tags: ['FastSendDeviceValues'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Folder/:id',
    describeRoute({
      deprecated: false,
      description: 'Gets the Values for a folder or a meter',
      operationId: 'Folder_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FolderDataSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(FolderDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the Values for a folder or a meter',
      tags: ['Folder'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/FolderMenu',
    describeRoute({
      deprecated: false,
      operationId: 'FolderMenu_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FolderMenuConfigurationSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(FolderMenuConfigurationSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(FolderMenuConfigurationSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(FolderMenuConfigurationSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the folder menu items (each item might contain child items)',
      tags: ['FolderMenu'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/FolderMenu',
    describeRoute({
      deprecated: false,
      operationId: 'FolderMenu_Post',
      responses: { '204': { description: 'No Content' } },
      summary: 'Creates and updates the folder menu items',
      tags: ['FolderMenu'],
    }),
    validator('json', Schema.toStandardSchemaV1(FolderMenuConfigurationSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BrowserTimeZoneName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The time zone name taken from the browser' }),
          ),
          BrowserUtcTime: Schema.optionalKey(
            Schema.String.annotate({ description: 'The UTC time taken from the browser' }),
          ),
          Items: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    AutoExportSettings: Schema.optionalKey(AutoExportSettingsSchema),
                    Children: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(FolderMenuItemSchema)),
                      ).annotate({
                        description: 'Children folder menu items (sub folder menu items)',
                      }),
                    ),
                    Description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The Description of the folder' }),
                    ),
                    FolderType: Schema.optionalKey(
                      Schema.Literals([
                        'Folder',
                        'Location',
                        'Factory',
                        'House',
                        'Office',
                        'Machine',
                        'VirtualMeter',
                        'ElecticityFolder',
                        'WaterFolder',
                        'HeatFolder',
                        'GasFolder',
                        'TemperatureFolder',
                        'Sun',
                        'Light',
                        'Ice',
                        'Sofa',
                        'Food',
                        'Coffee',
                        'Car',
                        'ChargingStation',
                        'Meter',
                        'User',
                        'Trash',
                        'GridPhotovoltaicPowerSystem',
                      ]).annotate({ description: 'The folder type of the item' }),
                    ),
                    Icon: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The path to the Icon of this folder',
                      }),
                    ),
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The id of the folder menu item' }),
                    ),
                    MeterSerialNumber: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The serial number if the folder menu item is a meter. \r\n            Serial number is handled as a string, as javascript on client side cannot handle long integers properly.',
                      }),
                    ),
                    Name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The Name of the item' }),
                    ),
                    UserId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the user of this folder (only for foldertype user)',
                      }),
                    ),
                  }).annotate({ description: 'A folder menu item' }),
                ),
              ),
            ),
          ),
        }).annotate({
          description: "Container Class for the Web API representing a folder menu and it's items",
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Health',
    describeRoute({
      deprecated: false,
      operationId: 'Health_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'A method returning HTTP 200 OK when queried.\r\n            It is used by Kubernetes probes to determine whether the app is healthy.',
      tags: ['Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/MBus',
    describeRoute({
      deprecated: false,
      description:
        'M-BUS API: Adds data of a M-BUS Meter to the smart-me Cloud.\r\n            Just send us the M-BUS Telegram (RSP_UD) and we will do the Rest.',
      operationId: 'MBus_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
        '400': { description: 'BadRequest' },
        '401': { description: 'Unauthorized' },
      },
      summary:
        'M-BUS API: Adds data of a M-BUS Meter to the smart-me Cloud.\r\n            Just send us the M-BUS Telegram (RSP_UD) and we will do the Rest.',
      tags: ['MBus'],
    }),
    validator('json', Schema.toStandardSchemaV1(MBusDataSchema)),
    validator('form', Schema.toStandardSchemaV1(MBusDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/MeterFolderInformation',
    describeRoute({
      deprecated: false,
      description: 'Sets the Name of a Meter or a Folder',
      operationId: 'MeterFolderInformation_Post',
      responses: { '204': { description: 'No Content' } },
      summary: 'Sets the Name of a Meter or a Folder',
      tags: ['MeterFolderInformation'],
    }),
    validator('json', Schema.toStandardSchemaV1(MeterFolderInformationToPostSchema)),
    validator('form', Schema.toStandardSchemaV1(MeterFolderInformationToPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/MeterFolderInformation/:id',
    describeRoute({
      deprecated: false,
      description: 'Beta: Gets the General Information for a Meter or a Folder',
      operationId: 'MeterFolderInformation_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MeterFolderInformationSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MeterFolderInformationSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(MeterFolderInformationSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MeterFolderInformationSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Beta: Gets the General Information for a Meter or a Folder',
      tags: ['MeterFolderInformation'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/MeterValues/:id',
    describeRoute({
      deprecated: false,
      description:
        'Gets the Values for a Meter at a given Date. The first Value found before the given Date is returned.',
      operationId: 'MeterValues_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceInPastSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(DeviceInPastSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceInPastSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DeviceInPastSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets the Values for a Meter at a given Date. \r\n            The first Value found before the given Date is returned.',
      tags: ['MeterValues'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/RegisterForRealtimeApi',
    describeRoute({
      deprecated: false,
      description: 'Gets all registrations for the Realtime API.',
      operationId: 'RegisterForRealtimeApi_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(RegisterRealtimeApiDataSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(RegisterRealtimeApiDataSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(RegisterRealtimeApiDataSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(RegisterRealtimeApiDataSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all registrations for the Realtime API.',
      tags: ['RegisterForRealtimeApi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/RegisterForRealtimeApi',
    describeRoute({
      deprecated: false,
      description:
        'Creates a new registration for the realtime API. The Realtime API sends you the data of the registred devices as soon as we have them on the cloud. More Information about the realtime API: https://www.smart-me.com/Description/api/realtimeapi.aspx',
      operationId: 'RegisterForRealtimeApi_Post',
      responses: { '204': { description: 'No Content' } },
      summary:
        'Creates a new registration for the realtime API. The Realtime API sends you the data of the registred devices as soon as we have them on the cloud.\r\n             More Information about the realtime API: https://www.smart-me.com/Description/api/realtimeapi.aspx',
      tags: ['RegisterForRealtimeApi'],
    }),
    validator('json', Schema.toStandardSchemaV1(RegisterRealtimeApiDataSchema)),
    validator('form', Schema.toStandardSchemaV1(RegisterRealtimeApiDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/RegisterForRealtimeApi/:id',
    describeRoute({
      deprecated: false,
      description: 'Deletes a realtime API registration.',
      operationId: 'RegisterForRealtimeApi_Delete',
      responses: { '204': { description: 'No Content' } },
      summary: 'Deletes a realtime API registration.',
      tags: ['RegisterForRealtimeApi'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SmartMeDeviceConfiguration',
    describeRoute({
      deprecated: false,
      operationId: 'SmartMeDeviceConfiguration_Post',
      responses: { '204': { description: 'No Content' } },
      summary: 'Sets the configuration of a smart-me device. The device needs to be online.',
      tags: ['SmartMeDeviceConfiguration'],
    }),
    validator('json', Schema.toStandardSchemaV1(SmartMeDeviceConfigurationContainerSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceEncryptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The encryption key used to decrypt messages received from an external meter (used only for the smart-me modules)',
            }),
          ),
          DevicePinCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'PIN code to enter on a external meter (e.g. for the FNN meters)',
            }),
          ),
          DnsUpdateState: Schema.optionalKey(
            Schema.Literals(['NoUpdate', 'DnsUpdatePublicIp', 'DnsUpdateInternalIp']).annotate({
              description:
                'Configuration of the dynamic DNS service. More information: http://wiki.smart-me.com/index.php/Dynamisches_DNS',
            }),
          ),
          EnableModbusTcp: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
                description: 'Enables or disables Modbus TCP (if the meter supports it).',
              }),
          ),
          Id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the device' })),
          InputConfiguration: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The Name of the Input' }),
                    ),
                    Number: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({ description: 'The number of the Input. (1 for Input 1)' }),
                    ),
                    OffText: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The visualization text for an OFF action',
                      }),
                    ),
                    OnText: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The visualization text for an ON action',
                      }),
                    ),
                    Type: Schema.optionalKey(
                      Schema.Literals(['TariffInput', 'DigitalInput']).annotate({
                        description: 'The Type of the output',
                      }),
                    ),
                  }).annotate({
                    description: 'Configuration for the input of a meter (digital inputs)',
                  }),
                ),
              ),
            ).annotate({ description: 'The configuration for the intput outputs' }),
          ),
          OutputConfiguration: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    DigitalOutputNoConnectionAction: Schema.optionalKey(
                      Schema.Literals(['Nothing', 'TurnOff', 'TurnOn', 'SetPwmValue']).annotate({
                        description: 'The Action when the device has lost the connection',
                      }),
                    ),
                    Name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The Name of the Output' }),
                    ),
                    Number: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description: 'The number of the Output. (1 for Output 1, 2 for Output 2)',
                        }),
                    ),
                    S0PulseValue: Schema.optionalKey(
                      Schema.Literals(['PulseValue1000Kwh', 'PulseValue10000Kwh']).annotate({
                        description: 'The S0 Pulse Value',
                      }),
                    ),
                    Type: Schema.optionalKey(
                      Schema.Literals([
                        'ImpulseOutputActiveEnergy',
                        'ImpulseOutputActiveEnergyImport',
                        'ImpulseOutputActiveEnergyExport',
                        'ImpulseOutputReactiveEnergy',
                        'DigitalOutput',
                        'AnalogPwmSignalOutput',
                        'Disabled',
                      ]).annotate({ description: 'The Type of the output' }),
                    ),
                  }).annotate({
                    description:
                      'Configuration for the outputs of a meter (analog/digital outputs)',
                  }),
                ),
              ),
            ).annotate({ description: 'The configuration for the external outputs' }),
          ),
          ShowReactiveEnergy: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
                description: 'Shows the reactive energy values (if the meter supports it).',
              }),
          ),
          SwitchConfiguration: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    CanSwitchOff: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description: 'Flag if the switch can be turned off or is always on.',
                        }),
                    ),
                    Number: Schema.optionalKey(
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
                        .check(Schema.isInt32())
                        .annotate({
                          description: 'The number of the phase. (e.g. 1 for Phase L1)',
                        }),
                    ),
                  }).annotate({ description: 'The configuration for a phase switch' }),
                ),
              ),
            ).annotate({ description: 'The configuration for the phase switches' }),
          ),
          UploadInterval: Schema.optionalKey(
            Schema.Literals([
              'UploadInterval_1s',
              'UploadInterval_5s',
              'UploadInterval_10s',
              'UploadInterval_30s',
              'UploadInterval_60s',
              'UploadInterval_5min',
              'UploadInterval_15min',
              'UploadInterval_30min',
              'UploadInterval_60min',
              'UploadInterval_6h',
              'UploadInterval_12h',
              'UploadInterval_24h',
            ]).annotate({
              description:
                'Number of seconds the device will upload the data. For smaller values maybe a professional license is needed.',
            }),
          ),
        }).annotate({ description: 'API Container class for the meter configuration' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SmartMeDeviceConfiguration/:id',
    describeRoute({
      deprecated: false,
      operationId: 'SmartMeDeviceConfiguration_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SmartMeDeviceConfigurationContainerSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SmartMeDeviceConfigurationContainerSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SmartMeDeviceConfigurationContainerSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SmartMeDeviceConfigurationContainerSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the configuration of a smart-me device.',
      tags: ['SmartMeDeviceConfiguration'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SubUser',
    describeRoute({
      deprecated: false,
      operationId: 'SubUser_Post',
      responses: { '204': { description: 'No Content' } },
      summary:
        'Creates or updates a subuser.\r\n            To create a new user set no ID (empty)',
      tags: ['SubUser'],
    }),
    validator('json', Schema.toStandardSchemaV1(SubUserDataSchema)),
    validator('form', Schema.toStandardSchemaV1(SubUserDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SubUser/:id',
    describeRoute({
      deprecated: false,
      operationId: 'SubUser_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SubUserDataSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SubUserDataSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SubUserDataSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SubUserDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a sub user. The user must be assigend to the user that makes this call.',
      tags: ['SubUser'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/SubUser/:id',
    describeRoute({
      deprecated: false,
      operationId: 'SubUser_Delete',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete a subuser',
      tags: ['SubUser'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/User',
    describeRoute({
      deprecated: false,
      description: 'Gets the informations for the user.',
      operationId: 'User_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the informations for the user.',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/User',
    describeRoute({
      deprecated: false,
      operationId: 'User_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Triggers user account deletion.',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Values/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Values_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ValuesDataSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ValuesDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all (last) values of a device',
      tags: ['Values'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ValuesInPast/:id',
    describeRoute({
      deprecated: false,
      description:
        'Gets the Values for a device at a given Date. The first Value found before the given Date is returned.',
      operationId: 'ValuesInPast_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ValuesDataSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ValuesDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets all (last) values of a device\r\n            The first Value found before the given Date is returned.',
      tags: ['ValuesInPast'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ValuesInPastMultiple/:id',
    describeRoute({
      deprecated: false,
      operationId: 'ValuesInPastMultiple_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ValuesDataSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ValuesDataSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ValuesDataSchema))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ValuesDataSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets multiple values of a device. This call needs a smart-me professional licence.',
      tags: ['ValuesInPastMultiple'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          interval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualBillingMeterActive',
    describeRoute({
      deprecated: false,
      description: 'Beta: Gets all active virtual meters.',
      operationId: 'VirtualBillingMeterActive_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))) },
          },
          description: 'OK',
        },
      },
      summary: 'Beta: Gets all active virtual meters',
      tags: ['VirtualBillingMeterActive'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/VirtualBillingMeterActive',
    describeRoute({
      deprecated: false,
      description:
        'Beta: Virtual Meter API: Activates a Meter and add the Consumption to a Virtual Meter assosiated with the User.',
      operationId: 'VirtualBillingMeterActive_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
          },
          description: 'OK',
        },
        '400': { description: 'BadRequest' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      summary:
        'Beta: Virtual Meter API: Activates a Meter and add the Consumption to a Virtual Meter assosiated with the User.',
      tags: ['VirtualBillingMeterActive'],
    }),
    validator('json', Schema.toStandardSchemaV1(VMeterToActivateSchema)),
    validator('form', Schema.toStandardSchemaV1(VMeterToActivateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/VirtualBillingMeterDeactivate',
    describeRoute({
      deprecated: false,
      description: 'Beta: Virtual Meter API: Deactivates a Virtual Meter.',
      operationId: 'VirtualBillingMeterDeactivate_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
        '400': { description: 'BadRequest' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      summary: 'Beta: Virtual Meter API: Deactivates a Virtual Meter.',
      tags: ['VirtualBillingMeterDeactivate'],
    }),
    validator('json', Schema.toStandardSchemaV1(VMeterToDeactivateSchema)),
    validator('form', Schema.toStandardSchemaV1(VMeterToDeactivateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualBillingMeters',
    describeRoute({
      deprecated: false,
      description: 'Beta: Gets all Meters available to activate as a Virtual Meter.',
      operationId: 'VirtualBillingMeters_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))) },
          },
          description: 'OK',
        },
      },
      summary: 'Beta: Gets all Meters available to activate as a Virtual Meter.',
      tags: ['VirtualBillingMeters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualMeterCalculateFormula',
    describeRoute({
      deprecated: false,
      description:
        'Calculates a virtual meter from a formula.\r\n            \r\n            A meter is coded as ID("METERID")\r\n            Ariphmetical operators:\r\n             ()  parentheses;  \r\n             +   plus (a + b); \r\n             -  minus (a - b); \r\n             *  multiplycation symbol (a * b); \r\n             /  divide symbol (a / b); \r\n            Example: (ID("63ac09cb-4e5f-4f3e-bd27-ad8c30bdfc0c") + ID("0209555e-9dc4-4e84-a166-a864488b4b12")) * 2',
      operationId: 'VirtualMeterCalculateFormula_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Calculates a virtual meter from a formula. \r\n            A meter is coded as ID("METERID")',
      tags: ['VirtualMeterCalculateFormula'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ formula: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariff',
    describeRoute({
      deprecated: false,
      description: 'Gets all Virtual Tariffs of a user',
      operationId: 'VirtualTariff_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(VirtualTariffsOfFolderSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(VirtualTariffsOfFolderSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(VirtualTariffsOfFolderSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(VirtualTariffsOfFolderSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all Virtual Tariffs of a user',
      tags: ['VirtualTariff'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariff/:id',
    describeRoute({
      deprecated: false,
      description: 'Gets all virtual tariffs of a folder',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VirtualTariffsOfFolderSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(VirtualTariffsOfFolderSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all virtual tariffs of a folder',
      tags: ['VirtualTariff'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariffConsumption',
    describeRoute({
      deprecated: false,
      description: 'Gets the consumption of a folder with a virtuall tariffs.',
      operationId: 'VirtualTariffConsumption_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(VirtualTariffConsumptionDataSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(VirtualTariffConsumptionDataSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(VirtualTariffConsumptionDataSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(VirtualTariffConsumptionDataSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the consumption of a folder with a virtuall tariffs.',
      tags: ['VirtualTariffConsumption'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.String,
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariffsForProperty/:id',
    describeRoute({
      deprecated: false,
      description: 'Gets all Virtual Tariffs for a property (folder)',
      operationId: 'VirtualTariffsForProperty_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(VirtualTariffsOfFolderSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(VirtualTariffsOfFolderSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(VirtualTariffsOfFolderSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(VirtualTariffsOfFolderSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all Virtual Tariffs for a property (folder)',
      tags: ['VirtualTariffsForProperty'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariffsStatusForProperty/:id',
    describeRoute({
      deprecated: false,
      operationId: 'VirtualTariffsStatusForProperty_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the calculation status for a virtual tariff property',
      tags: ['VirtualTariffsStatusForProperty'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/assign',
    describeRoute({
      deprecated: false,
      operationId: 'FolderAssign_Post',
      responses: { '204': { description: 'No Content' } },
      summary:
        'Assign a folder (source) or meter to another folder (target). Can be used to create a folder structure.',
      tags: ['FolderAssign'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ source: Schema.String, target: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/settings/:id',
    describeRoute({
      deprecated: false,
      operationId: 'FolderSettings_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FolderSettingsSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(FolderSettingsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(FolderSettingsSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(FolderSettingsSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the settings of a folder or meter',
      tags: ['FolderSettings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/settings/:id',
    describeRoute({
      deprecated: false,
      operationId: 'FolderSettings_Post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FolderMenuItemSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(FolderMenuItemSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(FolderMenuItemSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(FolderMenuItemSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Add or edit a folder or a meter. To add a new folder use and empty ID',
      tags: ['FolderSettings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(FolderSettingsSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Description of the folder or meter' }),
          ),
          Enable: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Flag if the meter is enabled (folder not supported yet)' }),
          ),
          FolderType: Schema.optionalKey(
            Schema.Literals([
              'Folder',
              'Location',
              'Factory',
              'House',
              'Office',
              'Machine',
              'VirtualMeter',
              'ElecticityFolder',
              'WaterFolder',
              'HeatFolder',
              'GasFolder',
              'TemperatureFolder',
              'Sun',
              'Light',
              'Ice',
              'Sofa',
              'Food',
              'Coffee',
              'Car',
              'ChargingStation',
              'Meter',
              'User',
              'Trash',
              'GridPhotovoltaicPowerSystem',
            ]).annotate({ description: 'The Type of the folder' }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Name of the folder or meter' }),
          ),
          ParentFolderId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The parent folder ID of this item' }),
          ),
          SerialNumber: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The serial number (meter only)' }),
          ),
          UseableForVirtualBillingMeters: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
                description:
                  'Flag if the meter is usable for virtual billing meters (e.g. washroom)',
              }),
          ),
          ValueCorrection: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The value correction on this meter' }),
          ),
          ValueCorrectionParentFolder: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description:
                  'The value correction on all parent folders. but not on the meter itself',
              }),
          ),
          VisualizationName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the visualization of the folder' }),
          ),
        }).annotate({ description: 'Container for the folder settings' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/folder/settings/:id',
    describeRoute({
      deprecated: false,
      operationId: 'FolderSettings_Delete',
      responses: { '204': { description: 'No Content' } },
      summary: 'Deletes a folder',
      tags: ['FolderSettings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/user/assign',
    describeRoute({
      deprecated: false,
      operationId: 'UserToFolderAssign_Post',
      responses: { '204': { description: 'No Content' } },
      summary: 'Assign a user to a folder',
      tags: ['UserToFolderAssign'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: Schema.String, target: Schema.String, oldFolder: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/folder/user/assign',
    describeRoute({
      deprecated: false,
      operationId: 'UserToFolderAssign_Delete',
      responses: { '204': { description: 'No Content' } },
      summary: 'Deletes a user to folder assignement',
      tags: ['UserToFolderAssign'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ source: Schema.String, target: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oauth/authorize',
    describeRoute({
      deprecated: false,
      operationId: 'OAuth_Authorize',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['OAuth'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String,
          redirect_uri: Schema.String,
          state: Schema.String,
          scope: Schema.optionalKey(Schema.String),
          client_secret: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oauth/authorize',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['OAuth'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String,
          redirect_uri: Schema.String,
          state: Schema.String,
          scope: Schema.optionalKey(Schema.String),
          client_secret: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico',
    describeRoute({
      deprecated: false,
      operationId: 'Pico_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema))) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all pico charging stations for this user',
      tags: ['Pico'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/charging/:id',
    describeRoute({
      deprecated: false,
      operationId: 'PicoCharging_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PicoChargingDataSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(PicoChargingDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the active charging data of a pico station',
      tags: ['PicoCharging'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/history/:id',
    describeRoute({
      deprecated: false,
      operationId: 'PicoChargingHistory_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PicoChargingHistoryDataSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PicoChargingHistoryDataSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PicoChargingHistoryDataSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PicoChargingHistoryDataSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the last charging history for a pico station',
      tags: ['PicoChargingHistory'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/loadmanagementgroup',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PicoLoadmanagementGroupDtoSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PicoLoadmanagementGroupDtoSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PicoLoadmanagementGroupDtoSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PicoLoadmanagementGroupDtoSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'GET: api/pico/loadmanagementgroup\r\n            \r\n            Returns all available load management groups',
      tags: ['PicoLoadmanagementGroup'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pico/loadmanagementgroup/current/:serial',
    describeRoute({
      deprecated: false,
      operationId: 'PicoLoadmanagementSetDynamicCurrent_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Sets the dynamic current of a load management group or a single station.',
      tags: ['PicoLoadmanagementSetDynamicCurrent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          current: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/loadmanagementgroup/:id',
    describeRoute({
      deprecated: false,
      operationId: 'PicoLoadmanagementGroup_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PicoLoadmanagementGroupDtoSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PicoLoadmanagementGroupDtoSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(PicoLoadmanagementGroupDtoSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PicoLoadmanagementGroupDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        "GET: api/pico/loadmanagementgroup\r\n            \r\n            Returns a pico load management group by it's id",
      tags: ['PicoLoadmanagementGroup'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/settings/:id',
    describeRoute({
      deprecated: false,
      operationId: 'PicoSettings_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PicoSettingsDtoSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PicoSettingsDtoSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(PicoSettingsDtoSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(PicoSettingsDtoSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'GET: api/pico/settings\r\n            \r\n            Returns the settings of a pico charging station.',
      tags: ['PicoSettings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pico/tryenablecablelock/:id',
    describeRoute({
      deprecated: false,
      operationId: 'PicoEnableFixCableLock_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Try to fix lock the cable of a pico. The pico must be online and a cable (without car) needs to be connected. Otherwise this will fail.',
      tags: ['PicoEnableFixCableLock'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
