import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a Access Token to write on a Card (e.g. NFC)',
      tags: ['AccessToken'],
    }),
    validator('json', AccessTokenToPutSchema),
    validator(
      'form',
      z
        .object({
          CardId: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The ID of the Card' })
            .exactOptional(),
          UserId: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                'The ID of the User. The credentials provided must have permission to edit the user.\r\n            If no ID is provided, the user in the credentials is taken.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Container Class for the Put action of an Access Token' }),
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
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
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
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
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
    validator('json', ActionToPostSchema),
    validator(
      'form',
      z
        .object({
          Actions: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    ObisCode: z
                      .string()
                      .meta({ description: 'The ObisCode (ID) of the Action' })
                      .exactOptional(),
                    Value: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .meta({ description: 'The Value to Post' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Container class for an action item' }),
              ),
            )
            .meta({ description: 'List with all Actions for this device' })
            .exactOptional(),
          DeviceID: z.string().meta({ description: 'The ID of the Device' }).exactOptional(),
        })
        .meta({ description: 'Container Class for an action to post' }),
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
            'application/json': { schema: resolver(z.array(ActionInformationSchema)) },
            'application/xml': { schema: resolver(z.array(ActionInformationSchema)) },
            'text/json': { schema: resolver(z.array(ActionInformationSchema)) },
            'text/xml': { schema: resolver(z.array(ActionInformationSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all available Actions of a Device',
      tags: ['Actions'],
    }),
    validator('param', z.object({ id: z.string() })),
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
            'application/json': { schema: resolver(AdditionalDeviceInformationSchema) },
            'text/json': { schema: resolver(AdditionalDeviceInformationSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the additional information (e.g. Firmware Version) about a device.',
      tags: ['AdditionalDeviceInformation'],
    }),
    validator('param', z.object({ id: z.string() })),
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
            'application/json': { schema: resolver(z.array(CustomDeviceToPostSchema)) },
            'application/xml': { schema: resolver(z.array(CustomDeviceToPostSchema)) },
            'text/json': { schema: resolver(z.array(CustomDeviceToPostSchema)) },
            'text/xml': { schema: resolver(z.array(CustomDeviceToPostSchema)) },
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
            'application/json': { schema: resolver(CustomDeviceToPostSchema) },
            'application/xml': { schema: resolver(CustomDeviceToPostSchema) },
            'text/json': { schema: resolver(CustomDeviceToPostSchema) },
            'text/xml': { schema: resolver(CustomDeviceToPostSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: "Creates or updates a Custom Device or updates it's values.",
      tags: ['CustomDevice'],
    }),
    validator('json', CustomDeviceToPostSchema),
    validator(
      'form',
      z
        .object({
          Id: z.string().meta({ description: 'The ID of the device' }).exactOptional(),
          Name: z.string().meta({ description: 'The Name of the Device' }).exactOptional(),
          Serial: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The Serial number' })
            .exactOptional(),
          ValueDate: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The Date of the Value (in UTC). If this is null the Server Time is used.',
            })
            .exactOptional(),
          Values: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    Name: z
                      .string()
                      .meta({ description: 'The Name of the Value.' })
                      .exactOptional(),
                    Value: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .meta({ description: 'The Value' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Container Class for the Custom Device Values' }),
              ),
            )
            .meta({ description: 'The Values of the custom Device' })
            .exactOptional(),
        })
        .meta({ description: 'Container Class for the Web API' }),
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
            'application/json': { schema: resolver(CustomDeviceToPostSchema) },
            'application/xml': { schema: resolver(CustomDeviceToPostSchema) },
            'text/json': { schema: resolver(CustomDeviceToPostSchema) },
            'text/xml': { schema: resolver(CustomDeviceToPostSchema) },
          },
          description: 'OK',
        },
      },
      summary: "Gets a Custom Device by it's ID",
      tags: ['CustomDevice'],
    }),
    validator('param', z.object({ id: z.string() })),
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
            'application/json': { schema: resolver(DeviceSchema) },
            'application/xml': { schema: resolver(DeviceSchema) },
            'text/json': { schema: resolver(DeviceSchema) },
            'text/xml': { schema: resolver(DeviceSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a Device by it\'s Serial Number. The Serial is the part before the "-".',
      tags: ['DeviceBySerial'],
    }),
    validator('query', z.object({ serial: z.coerce.bigint().pipe(z.int64()) })),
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
            'application/json': { schema: resolver(z.array(DeviceSchema)) },
            'application/xml': { schema: resolver(z.array(DeviceSchema)) },
            'text/json': { schema: resolver(z.array(DeviceSchema)) },
            'text/xml': { schema: resolver(z.array(DeviceSchema)) },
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
            'application/json': { schema: resolver(DeviceToPostSchema) },
            'application/xml': { schema: resolver(DeviceToPostSchema) },
            'text/json': { schema: resolver(DeviceToPostSchema) },
            'text/xml': { schema: resolver(DeviceToPostSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: "Creates or updates a Device or updates it's values.",
      tags: ['Devices'],
    }),
    validator('json', DeviceToPostSchema),
    validator(
      'form',
      z
        .object({
          ActivePower: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Active Power or current flow rate. In kW or m3/h' })
            .exactOptional(),
          CounterReading: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Meter Counter Reading (Total Energy used) in kWh or m3.' })
            .exactOptional(),
          CounterReadingExport: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Meter Counter Reading only export' })
            .exactOptional(),
          CounterReadingExportT1: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Meter Counter Reading only export (Tariff 1)' })
            .exactOptional(),
          CounterReadingExportT2: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Meter Counter Reading only export (Tariff 2)' })
            .exactOptional(),
          CounterReadingT1: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Meter Counter Reading Tariff 1 in kWh or m3.' })
            .exactOptional(),
          CounterReadingT2: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Meter Counter Reading Tariff 2 in kWh or m3.' })
            .exactOptional(),
          Current: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Current (in A)' })
            .exactOptional(),
          CurrentL1: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Current Phase L1 (in A)' })
            .exactOptional(),
          CurrentL2: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Current Phase L2 (in A)' })
            .exactOptional(),
          CurrentL3: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Current Phase L3 (in A)' })
            .exactOptional(),
          DeviceEnergyType: z
            .enum([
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
            ])
            .meta({ description: 'The Energy Type of this device' })
            .exactOptional(),
          DigitalInput1: z
            .stringbool()
            .meta({ description: 'The digital input number 1' })
            .exactOptional(),
          Id: z.string().meta({ description: 'The ID of the device' }).exactOptional(),
          MeterSubType: z
            .enum([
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
            ])
            .meta({ description: 'The Sub Type of this Meter.' })
            .exactOptional(),
          Name: z.string().meta({ description: 'The Name of the Device' }).exactOptional(),
          PowerFactor: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Power Factor (cos phi). Range: 0 - 1' })
            .exactOptional(),
          PowerFactorL1: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Power Factor (cos phi) Phase L1. Range: 0 - 1' })
            .exactOptional(),
          PowerFactorL2: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Power Factor (cos phi) Phase L2. Range: 0 - 1' })
            .exactOptional(),
          PowerFactorL3: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Power Factor (cos phi) Phase L3. Range: 0 - 1' })
            .exactOptional(),
          Serial: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The Serial number' })
            .exactOptional(),
          Temperature: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Temperature (in degree celsius)' })
            .exactOptional(),
          ValueDate: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The Date of the Value (in UTC). If this is null the Server Time is used.',
            })
            .exactOptional(),
          Voltage: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Voltage (in V)' })
            .exactOptional(),
          VoltageL1: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Voltage Phase L1 (in V)' })
            .exactOptional(),
          VoltageL2: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Voltage Phase L2 (in V)' })
            .exactOptional(),
          VoltageL3: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Voltage Phase L3 (in V)' })
            .exactOptional(),
        })
        .meta({ description: 'Container Class for the Web API' }),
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
            'application/json': { schema: resolver(DeviceSchema) },
            'application/xml': { schema: resolver(DeviceSchema) },
            'text/json': { schema: resolver(DeviceSchema) },
            'text/xml': { schema: resolver(DeviceSchema) },
          },
          description: 'OK',
        },
      },
      summary: "Gets a Device by it's ID",
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.string() })),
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
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        switchState: z.stringbool(),
        switchNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.array(DeviceSchema)) },
            'application/xml': { schema: resolver(z.array(DeviceSchema)) },
            'text/json': { schema: resolver(z.array(DeviceSchema)) },
            'text/xml': { schema: resolver(z.array(DeviceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all Devices for an Energy Type',
      tags: ['DevicesByEnergy'],
    }),
    validator(
      'query',
      z.object({
        meterEnergyType: z.enum([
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
            'application/json': { schema: resolver(z.array(DeviceSchema)) },
            'application/xml': { schema: resolver(z.array(DeviceSchema)) },
            'text/json': { schema: resolver(z.array(DeviceSchema)) },
            'text/xml': { schema: resolver(z.array(DeviceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: "Gets all Devices by it's Sub Type (e.g. E-Charging Station)",
      tags: ['DevicesBySubType'],
    }),
    validator(
      'query',
      z.object({
        meterSubType: z.enum([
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
    validator('param', z.object({ id: z.string() })),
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
            'application/json': { schema: resolver(FolderDataSchema) },
            'text/json': { schema: resolver(FolderDataSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the Values for a folder or a meter',
      tags: ['Folder'],
    }),
    validator('param', z.object({ id: z.string() })),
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
            'application/json': { schema: resolver(FolderMenuConfigurationSchema) },
            'application/xml': { schema: resolver(FolderMenuConfigurationSchema) },
            'text/json': { schema: resolver(FolderMenuConfigurationSchema) },
            'text/xml': { schema: resolver(FolderMenuConfigurationSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the folder menu items (each item might contain child items)',
      tags: ['FolderMenu'],
    }),
    validator('query', z.object({ filter: z.string().exactOptional() })),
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
    validator('json', FolderMenuConfigurationSchema),
    validator(
      'form',
      z
        .object({
          BrowserTimeZoneName: z
            .string()
            .meta({ description: 'The time zone name taken from the browser' })
            .exactOptional(),
          BrowserUtcTime: z
            .string()
            .meta({ description: 'The UTC time taken from the browser' })
            .exactOptional(),
          Items: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    AutoExportSettings: AutoExportSettingsSchema.exactOptional(),
                    Children: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(FolderMenuItemSchema),
                      )
                      .meta({ description: 'Children folder menu items (sub folder menu items)' })
                      .exactOptional(),
                    Description: z
                      .string()
                      .meta({ description: 'The Description of the folder' })
                      .exactOptional(),
                    FolderType: z
                      .enum([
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
                      ])
                      .meta({ description: 'The folder type of the item' })
                      .exactOptional(),
                    Icon: z
                      .string()
                      .meta({ description: 'The path to the Icon of this folder' })
                      .exactOptional(),
                    Id: z
                      .string()
                      .meta({ description: 'The id of the folder menu item' })
                      .exactOptional(),
                    MeterSerialNumber: z
                      .string()
                      .meta({
                        description:
                          'The serial number if the folder menu item is a meter. \r\n            Serial number is handled as a string, as javascript on client side cannot handle long integers properly.',
                      })
                      .exactOptional(),
                    Name: z.string().meta({ description: 'The Name of the item' }).exactOptional(),
                    UserId: z
                      .string()
                      .meta({
                        description: 'The ID of the user of this folder (only for foldertype user)',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'A folder menu item' }),
              ),
            )
            .exactOptional(),
        })
        .meta({
          description: "Container Class for the Web API representing a folder menu and it's items",
        }),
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
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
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
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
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
    validator('json', MBusDataSchema),
    validator('form', MBusDataSchema),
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
    validator('json', MeterFolderInformationToPostSchema),
    validator('form', MeterFolderInformationToPostSchema),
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
            'application/json': { schema: resolver(MeterFolderInformationSchema) },
            'application/xml': { schema: resolver(MeterFolderInformationSchema) },
            'text/json': { schema: resolver(MeterFolderInformationSchema) },
            'text/xml': { schema: resolver(MeterFolderInformationSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Beta: Gets the General Information for a Meter or a Folder',
      tags: ['MeterFolderInformation'],
    }),
    validator('param', z.object({ id: z.string() })),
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
            'application/json': { schema: resolver(DeviceInPastSchema) },
            'application/xml': { schema: resolver(DeviceInPastSchema) },
            'text/json': { schema: resolver(DeviceInPastSchema) },
            'text/xml': { schema: resolver(DeviceInPastSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets the Values for a Meter at a given Date. \r\n            The first Value found before the given Date is returned.',
      tags: ['MeterValues'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ date: z.iso.datetime({ offset: true }) })),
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
            'application/json': { schema: resolver(z.array(RegisterRealtimeApiDataSchema)) },
            'application/xml': { schema: resolver(z.array(RegisterRealtimeApiDataSchema)) },
            'text/json': { schema: resolver(z.array(RegisterRealtimeApiDataSchema)) },
            'text/xml': { schema: resolver(z.array(RegisterRealtimeApiDataSchema)) },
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
    validator('json', RegisterRealtimeApiDataSchema),
    validator('form', RegisterRealtimeApiDataSchema),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('json', SmartMeDeviceConfigurationContainerSchema),
    validator(
      'form',
      z
        .object({
          DeviceEncryptionKey: z
            .string()
            .meta({
              description:
                'The encryption key used to decrypt messages received from an external meter (used only for the smart-me modules)',
            })
            .exactOptional(),
          DevicePinCode: z
            .string()
            .meta({
              description: 'PIN code to enter on a external meter (e.g. for the FNN meters)',
            })
            .exactOptional(),
          DnsUpdateState: z
            .enum(['NoUpdate', 'DnsUpdatePublicIp', 'DnsUpdateInternalIp'])
            .meta({
              description:
                'Configuration of the dynamic DNS service. More information: http://wiki.smart-me.com/index.php/Dynamisches_DNS',
            })
            .exactOptional(),
          EnableModbusTcp: z
            .stringbool()
            .meta({ description: 'Enables or disables Modbus TCP (if the meter supports it).' })
            .exactOptional(),
          Id: z.string().meta({ description: 'The ID of the device' }).exactOptional(),
          InputConfiguration: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    Name: z.string().meta({ description: 'The Name of the Input' }).exactOptional(),
                    Number: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The number of the Input. (1 for Input 1)' })
                      .exactOptional(),
                    OffText: z
                      .string()
                      .meta({ description: 'The visualization text for an OFF action' })
                      .exactOptional(),
                    OnText: z
                      .string()
                      .meta({ description: 'The visualization text for an ON action' })
                      .exactOptional(),
                    Type: z
                      .enum(['TariffInput', 'DigitalInput'])
                      .meta({ description: 'The Type of the output' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Configuration for the input of a meter (digital inputs)' }),
              ),
            )
            .meta({ description: 'The configuration for the intput outputs' })
            .exactOptional(),
          OutputConfiguration: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    DigitalOutputNoConnectionAction: z
                      .enum(['Nothing', 'TurnOff', 'TurnOn', 'SetPwmValue'])
                      .meta({ description: 'The Action when the device has lost the connection' })
                      .exactOptional(),
                    Name: z
                      .string()
                      .meta({ description: 'The Name of the Output' })
                      .exactOptional(),
                    Number: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description: 'The number of the Output. (1 for Output 1, 2 for Output 2)',
                      })
                      .exactOptional(),
                    S0PulseValue: z
                      .enum(['PulseValue1000Kwh', 'PulseValue10000Kwh'])
                      .meta({ description: 'The S0 Pulse Value' })
                      .exactOptional(),
                    Type: z
                      .enum([
                        'ImpulseOutputActiveEnergy',
                        'ImpulseOutputActiveEnergyImport',
                        'ImpulseOutputActiveEnergyExport',
                        'ImpulseOutputReactiveEnergy',
                        'DigitalOutput',
                        'AnalogPwmSignalOutput',
                        'Disabled',
                      ])
                      .meta({ description: 'The Type of the output' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Configuration for the outputs of a meter (analog/digital outputs)',
                  }),
              ),
            )
            .meta({ description: 'The configuration for the external outputs' })
            .exactOptional(),
          ShowReactiveEnergy: z
            .stringbool()
            .meta({ description: 'Shows the reactive energy values (if the meter supports it).' })
            .exactOptional(),
          SwitchConfiguration: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    CanSwitchOff: z
                      .stringbool()
                      .meta({
                        description: 'Flag if the switch can be turned off or is always on.',
                      })
                      .exactOptional(),
                    Number: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The number of the phase. (e.g. 1 for Phase L1)' })
                      .exactOptional(),
                  })
                  .meta({ description: 'The configuration for a phase switch' }),
              ),
            )
            .meta({ description: 'The configuration for the phase switches' })
            .exactOptional(),
          UploadInterval: z
            .enum([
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
            ])
            .meta({
              description:
                'Number of seconds the device will upload the data. For smaller values maybe a professional license is needed.',
            })
            .exactOptional(),
        })
        .meta({ description: 'API Container class for the meter configuration' }),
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
            'application/json': { schema: resolver(SmartMeDeviceConfigurationContainerSchema) },
            'application/xml': { schema: resolver(SmartMeDeviceConfigurationContainerSchema) },
            'text/json': { schema: resolver(SmartMeDeviceConfigurationContainerSchema) },
            'text/xml': { schema: resolver(SmartMeDeviceConfigurationContainerSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the configuration of a smart-me device.',
      tags: ['SmartMeDeviceConfiguration'],
    }),
    validator('param', z.object({ id: z.string() })),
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
    validator('json', SubUserDataSchema),
    validator('form', SubUserDataSchema),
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
            'application/json': { schema: resolver(SubUserDataSchema) },
            'application/xml': { schema: resolver(SubUserDataSchema) },
            'text/json': { schema: resolver(SubUserDataSchema) },
            'text/xml': { schema: resolver(SubUserDataSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a sub user. The user must be assigend to the user that makes this call.',
      tags: ['SubUser'],
    }),
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
            'application/json': { schema: resolver(UserSchema) },
            'application/xml': { schema: resolver(UserSchema) },
            'text/json': { schema: resolver(UserSchema) },
            'text/xml': { schema: resolver(UserSchema) },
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
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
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
            'application/json': { schema: resolver(ValuesDataSchema) },
            'text/json': { schema: resolver(ValuesDataSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all (last) values of a device',
      tags: ['Values'],
    }),
    validator('param', z.object({ id: z.string() })),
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
            'application/json': { schema: resolver(ValuesDataSchema) },
            'text/json': { schema: resolver(ValuesDataSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets all (last) values of a device\r\n            The first Value found before the given Date is returned.',
      tags: ['ValuesInPast'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ date: z.iso.datetime({ offset: true }) })),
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
            'application/json': { schema: resolver(z.array(ValuesDataSchema)) },
            'application/xml': { schema: resolver(z.array(ValuesDataSchema)) },
            'text/json': { schema: resolver(z.array(ValuesDataSchema)) },
            'text/xml': { schema: resolver(z.array(ValuesDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets multiple values of a device. This call needs a smart-me professional licence.',
      tags: ['ValuesInPastMultiple'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
        interval: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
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
            'application/json': { schema: resolver(z.array(DeviceSchema)) },
            'application/xml': { schema: resolver(z.array(DeviceSchema)) },
            'text/json': { schema: resolver(z.array(DeviceSchema)) },
            'text/xml': { schema: resolver(z.array(DeviceSchema)) },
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
            'application/json': { schema: resolver(DeviceSchema) },
            'application/xml': { schema: resolver(DeviceSchema) },
            'text/json': { schema: resolver(DeviceSchema) },
            'text/xml': { schema: resolver(DeviceSchema) },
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
    validator('json', VMeterToActivateSchema),
    validator('form', VMeterToActivateSchema),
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
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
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
    validator('json', VMeterToDeactivateSchema),
    validator('form', VMeterToDeactivateSchema),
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
            'application/json': { schema: resolver(z.array(DeviceSchema)) },
            'application/xml': { schema: resolver(z.array(DeviceSchema)) },
            'text/json': { schema: resolver(z.array(DeviceSchema)) },
            'text/xml': { schema: resolver(z.array(DeviceSchema)) },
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
            'application/json': { schema: resolver(DeviceSchema) },
            'application/xml': { schema: resolver(DeviceSchema) },
            'text/json': { schema: resolver(DeviceSchema) },
            'text/xml': { schema: resolver(DeviceSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Calculates a virtual meter from a formula. \r\n            A meter is coded as ID("METERID")',
      tags: ['VirtualMeterCalculateFormula'],
    }),
    validator('query', z.object({ formula: z.string() })),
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
            'application/json': { schema: resolver(z.array(VirtualTariffsOfFolderSchema)) },
            'application/xml': { schema: resolver(z.array(VirtualTariffsOfFolderSchema)) },
            'text/json': { schema: resolver(z.array(VirtualTariffsOfFolderSchema)) },
            'text/xml': { schema: resolver(z.array(VirtualTariffsOfFolderSchema)) },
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
            'application/json': { schema: resolver(VirtualTariffsOfFolderSchema) },
            'text/json': { schema: resolver(VirtualTariffsOfFolderSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all virtual tariffs of a folder',
      tags: ['VirtualTariff'],
    }),
    validator('param', z.object({ id: z.string() })),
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
            'application/json': { schema: resolver(z.array(VirtualTariffConsumptionDataSchema)) },
            'application/xml': { schema: resolver(z.array(VirtualTariffConsumptionDataSchema)) },
            'text/json': { schema: resolver(z.array(VirtualTariffConsumptionDataSchema)) },
            'text/xml': { schema: resolver(z.array(VirtualTariffConsumptionDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the consumption of a folder with a virtuall tariffs.',
      tags: ['VirtualTariffConsumption'],
    }),
    validator(
      'query',
      z.object({
        folderId: z.string(),
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
      }),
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
            'application/json': { schema: resolver(z.array(VirtualTariffsOfFolderSchema)) },
            'application/xml': { schema: resolver(z.array(VirtualTariffsOfFolderSchema)) },
            'text/json': { schema: resolver(z.array(VirtualTariffsOfFolderSchema)) },
            'text/xml': { schema: resolver(z.array(VirtualTariffsOfFolderSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all Virtual Tariffs for a property (folder)',
      tags: ['VirtualTariffsForProperty'],
    }),
    validator('param', z.object({ id: z.string() })),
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the calculation status for a virtual tariff property',
      tags: ['VirtualTariffsStatusForProperty'],
    }),
    validator('param', z.object({ id: z.string() })),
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
    validator('query', z.object({ source: z.string(), target: z.string() })),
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
            'application/json': { schema: resolver(FolderSettingsSchema) },
            'application/xml': { schema: resolver(FolderSettingsSchema) },
            'text/json': { schema: resolver(FolderSettingsSchema) },
            'text/xml': { schema: resolver(FolderSettingsSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the settings of a folder or meter',
      tags: ['FolderSettings'],
    }),
    validator('param', z.object({ id: z.string() })),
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
            'application/json': { schema: resolver(FolderMenuItemSchema) },
            'application/xml': { schema: resolver(FolderMenuItemSchema) },
            'text/json': { schema: resolver(FolderMenuItemSchema) },
            'text/xml': { schema: resolver(FolderMenuItemSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Add or edit a folder or a meter. To add a new folder use and empty ID',
      tags: ['FolderSettings'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', FolderSettingsSchema),
    validator(
      'form',
      z
        .object({
          Description: z
            .string()
            .meta({ description: 'The Description of the folder or meter' })
            .exactOptional(),
          Enable: z
            .stringbool()
            .meta({ description: 'Flag if the meter is enabled (folder not supported yet)' })
            .exactOptional(),
          FolderType: z
            .enum([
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
            ])
            .meta({ description: 'The Type of the folder' })
            .exactOptional(),
          Name: z.string().meta({ description: 'The Name of the folder or meter' }).exactOptional(),
          ParentFolderId: z
            .string()
            .meta({ description: 'The parent folder ID of this item' })
            .exactOptional(),
          SerialNumber: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The serial number (meter only)' })
            .exactOptional(),
          UseableForVirtualBillingMeters: z
            .stringbool()
            .meta({
              description: 'Flag if the meter is usable for virtual billing meters (e.g. washroom)',
            })
            .exactOptional(),
          ValueCorrection: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The value correction on this meter' })
            .exactOptional(),
          ValueCorrectionParentFolder: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({
              description:
                'The value correction on all parent folders. but not on the meter itself',
            })
            .exactOptional(),
          VisualizationName: z
            .string()
            .meta({ description: 'The name of the visualization of the folder' })
            .exactOptional(),
        })
        .meta({ description: 'Container for the folder settings' }),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('query', z.object({ source: z.string(), target: z.string(), oldFolder: z.string() })),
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
    validator('query', z.object({ source: z.string(), target: z.string() })),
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
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      tags: ['OAuth'],
    }),
    validator(
      'query',
      z.object({
        client_id: z.string(),
        redirect_uri: z.string(),
        state: z.string(),
        scope: z.string().exactOptional(),
        client_secret: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      tags: ['OAuth'],
    }),
    validator(
      'query',
      z.object({
        client_id: z.string(),
        redirect_uri: z.string(),
        state: z.string(),
        scope: z.string().exactOptional(),
        client_secret: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.array(DeviceSchema)) },
            'application/xml': { schema: resolver(z.array(DeviceSchema)) },
            'text/json': { schema: resolver(z.array(DeviceSchema)) },
            'text/xml': { schema: resolver(z.array(DeviceSchema)) },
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
            'application/json': { schema: resolver(PicoChargingDataSchema) },
            'text/json': { schema: resolver(PicoChargingDataSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the active charging data of a pico station',
      tags: ['PicoCharging'],
    }),
    validator('param', z.object({ id: z.string() })),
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
            'application/json': { schema: resolver(z.array(PicoChargingHistoryDataSchema)) },
            'application/xml': { schema: resolver(z.array(PicoChargingHistoryDataSchema)) },
            'text/json': { schema: resolver(z.array(PicoChargingHistoryDataSchema)) },
            'text/xml': { schema: resolver(z.array(PicoChargingHistoryDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the last charging history for a pico station',
      tags: ['PicoChargingHistory'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/loadmanagementgroup',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PicoLoadmanagementGroupDtoSchema)) },
            'application/xml': { schema: resolver(z.array(PicoLoadmanagementGroupDtoSchema)) },
            'text/json': { schema: resolver(z.array(PicoLoadmanagementGroupDtoSchema)) },
            'text/xml': { schema: resolver(z.array(PicoLoadmanagementGroupDtoSchema)) },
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
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Sets the dynamic current of a load management group or a single station.',
      tags: ['PicoLoadmanagementSetDynamicCurrent'],
    }),
    validator('param', z.object({ serial: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        current: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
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
            'application/json': { schema: resolver(PicoLoadmanagementGroupDtoSchema) },
            'application/xml': { schema: resolver(PicoLoadmanagementGroupDtoSchema) },
            'text/json': { schema: resolver(PicoLoadmanagementGroupDtoSchema) },
            'text/xml': { schema: resolver(PicoLoadmanagementGroupDtoSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        "GET: api/pico/loadmanagementgroup\r\n            \r\n            Returns a pico load management group by it's id",
      tags: ['PicoLoadmanagementGroup'],
    }),
    validator('param', z.object({ id: z.string() })),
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
            'application/json': { schema: resolver(PicoSettingsDtoSchema) },
            'application/xml': { schema: resolver(PicoSettingsDtoSchema) },
            'text/json': { schema: resolver(PicoSettingsDtoSchema) },
            'text/xml': { schema: resolver(PicoSettingsDtoSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'GET: api/pico/settings\r\n            \r\n            Returns the settings of a pico charging station.',
      tags: ['PicoSettings'],
    }),
    validator('param', z.object({ id: z.string() })),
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
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Try to fix lock the cable of a pico. The pico must be online and a cable (without car) needs to be connected. Otherwise this will fail.',
      tags: ['PicoEnableFixCableLock'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
