import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessTokenToPutSchema,
  ActionInformationSchema,
  ActionToPostSchema,
  AdditionalDeviceInformationSchema,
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a Access Token to write on a Card (e.g. NFC)',
      tags: ['AccessToken'],
    }),
    validator('json', toStandardSchemaV1(AccessTokenToPutSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            CardId: Type.Optional(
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
            UserId: Type.Optional(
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
          },
          { description: 'Container Class for the Put action of an Access Token' },
        ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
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
    validator('json', toStandardSchemaV1(ActionToPostSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Actions: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    ObisCode: Type.Optional(
                      Type.String({ description: 'The ObisCode (ID) of the Action' }),
                    ),
                    Value: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  },
                  { description: 'Container class for an action item' },
                ),
                { description: 'List with all Actions for this device' },
              ),
            ),
            DeviceID: Type.Optional(Type.String({ description: 'The ID of the Device' })),
          },
          { description: 'Container Class for an action to post' },
        ),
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
              schema: resolver(toStandardSchemaV1(Type.Array(ActionInformationSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(ActionInformationSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ActionInformationSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(ActionInformationSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all available Actions of a Device',
      tags: ['Actions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(AdditionalDeviceInformationSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(AdditionalDeviceInformationSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the additional information (e.g. Firmware Version) about a device.',
      tags: ['AdditionalDeviceInformation'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(CustomDeviceToPostSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(CustomDeviceToPostSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CustomDeviceToPostSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(CustomDeviceToPostSchema))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CustomDeviceToPostSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CustomDeviceToPostSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(CustomDeviceToPostSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(CustomDeviceToPostSchema)) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: "Creates or updates a Custom Device or updates it's values.",
      tags: ['CustomDevice'],
    }),
    validator('json', toStandardSchemaV1(CustomDeviceToPostSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Id: Type.Optional(Type.String({ description: 'The ID of the device' })),
            Name: Type.Optional(Type.String({ description: 'The Name of the Device' })),
            Serial: Type.Optional(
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
            ValueDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The Date of the Value (in UTC). If this is null the Server Time is used.',
              }),
            ),
            Values: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    Name: Type.Optional(Type.String({ description: 'The Name of the Value.' })),
                    Value: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  },
                  { description: 'Container Class for the Custom Device Values' },
                ),
                { description: 'The Values of the custom Device' },
              ),
            ),
          },
          { description: 'Container Class for the Web API' },
        ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CustomDeviceToPostSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CustomDeviceToPostSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(CustomDeviceToPostSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(CustomDeviceToPostSchema)) },
          },
          description: 'OK',
        },
      },
      summary: "Gets a Custom Device by it's ID",
      tags: ['CustomDevice'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(DeviceSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(DeviceSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(DeviceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a Device by it\'s Serial Number. The Serial is the part before the "-".',
      tags: ['DeviceBySerial'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          serial: Codec(
            Type.Refine(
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
    '/api/Devices',
    describeRoute({
      deprecated: false,
      description: 'Gets all Devices',
      operationId: 'Devices_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceToPostSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(DeviceToPostSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(DeviceToPostSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(DeviceToPostSchema)) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: "Creates or updates a Device or updates it's values.",
      tags: ['Devices'],
    }),
    validator('json', toStandardSchemaV1(DeviceToPostSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ActivePower: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CounterReading: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CounterReadingExport: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CounterReadingExportT1: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CounterReadingExportT2: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CounterReadingT1: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CounterReadingT2: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Current: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CurrentL1: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CurrentL2: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            CurrentL3: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            DeviceEnergyType: Type.Optional(
              Type.Union(
                [
                  Type.Literal('MeterTypeUnknown'),
                  Type.Literal('MeterTypeElectricity'),
                  Type.Literal('MeterTypeWater'),
                  Type.Literal('MeterTypeGas'),
                  Type.Literal('MeterTypeHeat'),
                  Type.Literal('MeterTypeHCA'),
                  Type.Literal('MeterTypeAllMeters'),
                  Type.Literal('MeterTypeTemperature'),
                  Type.Literal('MeterTypeMBusGateway'),
                  Type.Literal('MeterTypeRS485Gateway'),
                  Type.Literal('MeterTypeCustomDevice'),
                  Type.Literal('MeterTypeCompressedAir'),
                  Type.Literal('MeterTypeSolarLog'),
                  Type.Literal('MeterTypeVirtualMeter'),
                  Type.Literal('MeterTypeWMBusGateway'),
                ],
                { description: 'The Energy Type of this device' },
              ),
            ),
            DigitalInput1: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            Id: Type.Optional(Type.String({ description: 'The ID of the device' })),
            MeterSubType: Type.Optional(
              Type.Union(
                [
                  Type.Literal('MeterSubTypeUnknown'),
                  Type.Literal('MeterSubTypeCold'),
                  Type.Literal('MeterSubTypeHeat'),
                  Type.Literal('MeterSubTypeChargingStation'),
                  Type.Literal('MeterSubTypeElectricity'),
                  Type.Literal('MeterSubTypeWater'),
                  Type.Literal('MeterSubTypeGas'),
                  Type.Literal('MeterSubTypeElectricityHeat'),
                  Type.Literal('MeterSubTypeTemperature'),
                  Type.Literal('MeterSubTypeVirtualBattery'),
                ],
                { description: 'The Sub Type of this Meter.' },
              ),
            ),
            Name: Type.Optional(Type.String({ description: 'The Name of the Device' })),
            PowerFactor: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            PowerFactorL1: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            PowerFactorL2: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            PowerFactorL3: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Serial: Type.Optional(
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
            Temperature: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ValueDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The Date of the Value (in UTC). If this is null the Server Time is used.',
              }),
            ),
            Voltage: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            VoltageL1: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            VoltageL2: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            VoltageL3: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { description: 'Container Class for the Web API' },
        ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(DeviceSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(DeviceSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(DeviceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: "Gets a Device by it's ID",
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          switchState: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          switchNumber: Type.Optional(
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
  .get(
    '/api/DevicesByEnergy',
    describeRoute({
      deprecated: false,
      description: 'Gets all Devices for an Energy Type',
      operationId: 'DevicesByEnergy_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all Devices for an Energy Type',
      tags: ['DevicesByEnergy'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          meterEnergyType: Type.Union([
            Type.Literal('MeterTypeUnknown'),
            Type.Literal('MeterTypeElectricity'),
            Type.Literal('MeterTypeWater'),
            Type.Literal('MeterTypeGas'),
            Type.Literal('MeterTypeHeat'),
            Type.Literal('MeterTypeHCA'),
            Type.Literal('MeterTypeAllMeters'),
            Type.Literal('MeterTypeTemperature'),
            Type.Literal('MeterTypeMBusGateway'),
            Type.Literal('MeterTypeRS485Gateway'),
            Type.Literal('MeterTypeCustomDevice'),
            Type.Literal('MeterTypeCompressedAir'),
            Type.Literal('MeterTypeSolarLog'),
            Type.Literal('MeterTypeVirtualMeter'),
            Type.Literal('MeterTypeWMBusGateway'),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
          },
          description: 'OK',
        },
      },
      summary: "Gets all Devices by it's Sub Type (e.g. E-Charging Station)",
      tags: ['DevicesBySubType'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          meterSubType: Type.Union([
            Type.Literal('MeterSubTypeUnknown'),
            Type.Literal('MeterSubTypeCold'),
            Type.Literal('MeterSubTypeHeat'),
            Type.Literal('MeterSubTypeChargingStation'),
            Type.Literal('MeterSubTypeElectricity'),
            Type.Literal('MeterSubTypeWater'),
            Type.Literal('MeterSubTypeGas'),
            Type.Literal('MeterSubTypeElectricityHeat'),
            Type.Literal('MeterSubTypeTemperature'),
            Type.Literal('MeterSubTypeVirtualBattery'),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(FolderDataSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(FolderDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the Values for a folder or a meter',
      tags: ['Folder'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(FolderMenuConfigurationSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(FolderMenuConfigurationSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(FolderMenuConfigurationSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(FolderMenuConfigurationSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the folder menu items (each item might contain child items)',
      tags: ['FolderMenu'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ filter: Type.Optional(Type.String()) }))),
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
    validator('json', toStandardSchemaV1(FolderMenuConfigurationSchema)),
    validator('form', toStandardSchemaV1(FolderMenuConfigurationSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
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
    validator('json', toStandardSchemaV1(MBusDataSchema)),
    validator('form', toStandardSchemaV1(MBusDataSchema)),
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
    validator('json', toStandardSchemaV1(MeterFolderInformationToPostSchema)),
    validator('form', toStandardSchemaV1(MeterFolderInformationToPostSchema)),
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
              schema: resolver(toStandardSchemaV1(MeterFolderInformationSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(MeterFolderInformationSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(MeterFolderInformationSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(MeterFolderInformationSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Beta: Gets the General Information for a Meter or a Folder',
      tags: ['MeterFolderInformation'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceInPastSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(DeviceInPastSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(DeviceInPastSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(DeviceInPastSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets the Values for a Meter at a given Date. \r\n            The first Value found before the given Date is returned.',
      tags: ['MeterValues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ date: Type.String({ format: 'date-time' }) })),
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
              schema: resolver(toStandardSchemaV1(Type.Array(RegisterRealtimeApiDataSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(RegisterRealtimeApiDataSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(RegisterRealtimeApiDataSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(RegisterRealtimeApiDataSchema))),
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
    validator('json', toStandardSchemaV1(RegisterRealtimeApiDataSchema)),
    validator('form', toStandardSchemaV1(RegisterRealtimeApiDataSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('json', toStandardSchemaV1(SmartMeDeviceConfigurationContainerSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            DeviceEncryptionKey: Type.Optional(
              Type.String({
                description:
                  'The encryption key used to decrypt messages received from an external meter (used only for the smart-me modules)',
              }),
            ),
            DevicePinCode: Type.Optional(
              Type.String({
                description: 'PIN code to enter on a external meter (e.g. for the FNN meters)',
              }),
            ),
            DnsUpdateState: Type.Optional(
              Type.Union(
                [
                  Type.Literal('NoUpdate'),
                  Type.Literal('DnsUpdatePublicIp'),
                  Type.Literal('DnsUpdateInternalIp'),
                ],
                {
                  description:
                    'Configuration of the dynamic DNS service. More information: http://wiki.smart-me.com/index.php/Dynamisches_DNS',
                },
              ),
            ),
            EnableModbusTcp: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            Id: Type.Optional(Type.String({ description: 'The ID of the device' })),
            InputConfiguration: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    Name: Type.Optional(Type.String({ description: 'The Name of the Input' })),
                    Number: Type.Optional(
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
                    OffText: Type.Optional(
                      Type.String({ description: 'The visualization text for an OFF action' }),
                    ),
                    OnText: Type.Optional(
                      Type.String({ description: 'The visualization text for an ON action' }),
                    ),
                    Type: Type.Optional(
                      Type.Union([Type.Literal('TariffInput'), Type.Literal('DigitalInput')], {
                        description: 'The Type of the output',
                      }),
                    ),
                  },
                  { description: 'Configuration for the input of a meter (digital inputs)' },
                ),
                { description: 'The configuration for the intput outputs' },
              ),
            ),
            OutputConfiguration: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    DigitalOutputNoConnectionAction: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('Nothing'),
                          Type.Literal('TurnOff'),
                          Type.Literal('TurnOn'),
                          Type.Literal('SetPwmValue'),
                        ],
                        { description: 'The Action when the device has lost the connection' },
                      ),
                    ),
                    Name: Type.Optional(Type.String({ description: 'The Name of the Output' })),
                    Number: Type.Optional(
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
                    S0PulseValue: Type.Optional(
                      Type.Union(
                        [Type.Literal('PulseValue1000Kwh'), Type.Literal('PulseValue10000Kwh')],
                        { description: 'The S0 Pulse Value' },
                      ),
                    ),
                    Type: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('ImpulseOutputActiveEnergy'),
                          Type.Literal('ImpulseOutputActiveEnergyImport'),
                          Type.Literal('ImpulseOutputActiveEnergyExport'),
                          Type.Literal('ImpulseOutputReactiveEnergy'),
                          Type.Literal('DigitalOutput'),
                          Type.Literal('AnalogPwmSignalOutput'),
                          Type.Literal('Disabled'),
                        ],
                        { description: 'The Type of the output' },
                      ),
                    ),
                  },
                  {
                    description:
                      'Configuration for the outputs of a meter (analog/digital outputs)',
                  },
                ),
                { description: 'The configuration for the external outputs' },
              ),
            ),
            ShowReactiveEnergy: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            SwitchConfiguration: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    CanSwitchOff: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    Number: Type.Optional(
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
                  },
                  { description: 'The configuration for a phase switch' },
                ),
                { description: 'The configuration for the phase switches' },
              ),
            ),
            UploadInterval: Type.Optional(
              Type.Union(
                [
                  Type.Literal('UploadInterval_1s'),
                  Type.Literal('UploadInterval_5s'),
                  Type.Literal('UploadInterval_10s'),
                  Type.Literal('UploadInterval_30s'),
                  Type.Literal('UploadInterval_60s'),
                  Type.Literal('UploadInterval_5min'),
                  Type.Literal('UploadInterval_15min'),
                  Type.Literal('UploadInterval_30min'),
                  Type.Literal('UploadInterval_60min'),
                  Type.Literal('UploadInterval_6h'),
                  Type.Literal('UploadInterval_12h'),
                  Type.Literal('UploadInterval_24h'),
                ],
                {
                  description:
                    'Number of seconds the device will upload the data. For smaller values maybe a professional license is needed.',
                },
              ),
            ),
          },
          { description: 'API Container class for the meter configuration' },
        ),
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
              schema: resolver(toStandardSchemaV1(SmartMeDeviceConfigurationContainerSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(SmartMeDeviceConfigurationContainerSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(SmartMeDeviceConfigurationContainerSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SmartMeDeviceConfigurationContainerSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the configuration of a smart-me device.',
      tags: ['SmartMeDeviceConfiguration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('json', toStandardSchemaV1(SubUserDataSchema)),
    validator('form', toStandardSchemaV1(SubUserDataSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SubUserDataSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SubUserDataSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SubUserDataSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SubUserDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a sub user. The user must be assigend to the user that makes this call.',
      tags: ['SubUser'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(UserSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(UserSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(ValuesDataSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ValuesDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all (last) values of a device',
      tags: ['Values'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ValuesDataSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ValuesDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets all (last) values of a device\r\n            The first Value found before the given Date is returned.',
      tags: ['ValuesInPast'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ date: Type.String({ format: 'date-time' }) })),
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
              schema: resolver(toStandardSchemaV1(Type.Array(ValuesDataSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(ValuesDataSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(ValuesDataSchema))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(ValuesDataSchema))) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets multiple values of a device. This call needs a smart-me professional licence.',
      tags: ['ValuesInPastMultiple'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          startDate: Type.String({ format: 'date-time' }),
          endDate: Type.String({ format: 'date-time' }),
          interval: Codec(
            Type.Refine(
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
    '/api/VirtualBillingMeterActive',
    describeRoute({
      deprecated: false,
      description: 'Beta: Gets all active virtual meters.',
      operationId: 'VirtualBillingMeterActive_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(DeviceSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(DeviceSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(DeviceSchema)) },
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
    validator('json', toStandardSchemaV1(VMeterToActivateSchema)),
    validator('form', toStandardSchemaV1(VMeterToActivateSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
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
    validator('json', toStandardSchemaV1(VMeterToDeactivateSchema)),
    validator('form', toStandardSchemaV1(VMeterToDeactivateSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(DeviceSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(DeviceSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(DeviceSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Calculates a virtual meter from a formula. \r\n            A meter is coded as ID("METERID")',
      tags: ['VirtualMeterCalculateFormula'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ formula: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualTariffsOfFolderSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualTariffsOfFolderSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualTariffsOfFolderSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualTariffsOfFolderSchema))),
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
              schema: resolver(toStandardSchemaV1(VirtualTariffsOfFolderSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(VirtualTariffsOfFolderSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all virtual tariffs of a folder',
      tags: ['VirtualTariff'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualTariffConsumptionDataSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualTariffConsumptionDataSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualTariffConsumptionDataSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualTariffConsumptionDataSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          folderId: Type.String(),
          startDate: Type.String({ format: 'date-time' }),
          endDate: Type.String({ format: 'date-time' }),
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
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualTariffsOfFolderSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualTariffsOfFolderSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualTariffsOfFolderSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualTariffsOfFolderSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all Virtual Tariffs for a property (folder)',
      tags: ['VirtualTariffsForProperty'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the calculation status for a virtual tariff property',
      tags: ['VirtualTariffsStatusForProperty'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ source: Type.String(), target: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(FolderSettingsSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(FolderSettingsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(FolderSettingsSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(FolderSettingsSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the settings of a folder or meter',
      tags: ['FolderSettings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(FolderMenuItemSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(FolderMenuItemSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(FolderMenuItemSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(FolderMenuItemSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Add or edit a folder or a meter. To add a new folder use and empty ID',
      tags: ['FolderSettings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(FolderSettingsSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Description: Type.Optional(
              Type.String({ description: 'The Description of the folder or meter' }),
            ),
            Enable: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            FolderType: Type.Optional(
              Type.Union(
                [
                  Type.Literal('Folder'),
                  Type.Literal('Location'),
                  Type.Literal('Factory'),
                  Type.Literal('House'),
                  Type.Literal('Office'),
                  Type.Literal('Machine'),
                  Type.Literal('VirtualMeter'),
                  Type.Literal('ElecticityFolder'),
                  Type.Literal('WaterFolder'),
                  Type.Literal('HeatFolder'),
                  Type.Literal('GasFolder'),
                  Type.Literal('TemperatureFolder'),
                  Type.Literal('Sun'),
                  Type.Literal('Light'),
                  Type.Literal('Ice'),
                  Type.Literal('Sofa'),
                  Type.Literal('Food'),
                  Type.Literal('Coffee'),
                  Type.Literal('Car'),
                  Type.Literal('ChargingStation'),
                  Type.Literal('Meter'),
                  Type.Literal('User'),
                  Type.Literal('Trash'),
                  Type.Literal('GridPhotovoltaicPowerSystem'),
                ],
                { description: 'The Type of the folder' },
              ),
            ),
            Name: Type.Optional(Type.String({ description: 'The Name of the folder or meter' })),
            ParentFolderId: Type.Optional(
              Type.String({ description: 'The parent folder ID of this item' }),
            ),
            SerialNumber: Type.Optional(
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
            UseableForVirtualBillingMeters: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            ValueCorrection: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ValueCorrectionParentFolder: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            VisualizationName: Type.Optional(
              Type.String({ description: 'The name of the visualization of the folder' }),
            ),
          },
          { description: 'Container for the folder settings' },
        ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({ source: Type.String(), target: Type.String(), oldFolder: Type.String() }),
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
      toStandardSchemaV1(Type.Object({ source: Type.String(), target: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['OAuth'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          client_id: Type.String(),
          redirect_uri: Type.String(),
          state: Type.String(),
          scope: Type.Optional(Type.String()),
          client_secret: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['OAuth'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          client_id: Type.String(),
          redirect_uri: Type.String(),
          state: Type.String(),
          scope: Type.Optional(Type.String()),
          client_secret: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(PicoChargingDataSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(PicoChargingDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the active charging data of a pico station',
      tags: ['PicoCharging'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(PicoChargingHistoryDataSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(PicoChargingHistoryDataSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PicoChargingHistoryDataSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(PicoChargingHistoryDataSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the last charging history for a pico station',
      tags: ['PicoChargingHistory'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(PicoLoadmanagementGroupDtoSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(PicoLoadmanagementGroupDtoSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PicoLoadmanagementGroupDtoSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(PicoLoadmanagementGroupDtoSchema))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Sets the dynamic current of a load management group or a single station.',
      tags: ['PicoLoadmanagementSetDynamicCurrent'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          serial: Codec(
            Type.Refine(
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
          current: Codec(
            Type.Refine(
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
    '/api/pico/loadmanagementgroup/:id',
    describeRoute({
      deprecated: false,
      operationId: 'PicoLoadmanagementGroup_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PicoLoadmanagementGroupDtoSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PicoLoadmanagementGroupDtoSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(PicoLoadmanagementGroupDtoSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(PicoLoadmanagementGroupDtoSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        "GET: api/pico/loadmanagementgroup\r\n            \r\n            Returns a pico load management group by it's id",
      tags: ['PicoLoadmanagementGroup'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PicoSettingsDtoSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(PicoSettingsDtoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(PicoSettingsDtoSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(PicoSettingsDtoSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'GET: api/pico/settings\r\n            \r\n            Returns the settings of a pico charging station.',
      tags: ['PicoSettings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Try to fix lock the cable of a pico. The pico must be online and a cable (without car) needs to be connected. Otherwise this will fail.',
      tags: ['PicoEnableFixCableLock'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
