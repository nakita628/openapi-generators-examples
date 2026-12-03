import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AccessTokenToPutSchema,
  ActionToPostSchema,
  CustomDeviceToPostSchema,
  DeviceToPostSchema,
  FolderMenuConfigurationSchema,
  FolderSettingsSchema,
  MBusDataSchema,
  MeterFolderInformationToPostSchema,
  RegisterRealtimeApiDataSchema,
  SmartMeDeviceConfigurationContainerSchema,
  SubUserDataSchema,
  VMeterToActivateSchema,
  VMeterToDeactivateSchema,
} from '../components'

export const apiHandler = new Hono()
  .put(
    '/api/AccessToken',
    tbValidator('json', AccessTokenToPutSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Account/login', (c) => { throw new Error('Not implemented') })
  .post('/api/Account/login', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Actions',
    tbValidator('json', ActionToPostSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Actions/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/AdditionalDeviceInformation/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/CustomDevice', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/CustomDevice',
    tbValidator('json', CustomDeviceToPostSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/CustomDevice/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/DeviceBySerial',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Devices', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Devices',
    tbValidator('json', DeviceToPostSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Devices/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/Devices/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/DevicesByEnergy',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/DevicesBySubType',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/FastSendDeviceValues/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Folder/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/FolderMenu',
    tbValidator('query', Type.Object({ filter: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/FolderMenu',
    tbValidator('json', FolderMenuConfigurationSchema),
    tbValidator('form', FolderMenuConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Health', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/MBus',
    tbValidator('json', MBusDataSchema),
    tbValidator('form', MBusDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/MeterFolderInformation',
    tbValidator('json', MeterFolderInformationToPostSchema),
    tbValidator('form', MeterFolderInformationToPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/MeterFolderInformation/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/MeterValues/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ date: Type.String({ format: 'date-time' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/RegisterForRealtimeApi', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/RegisterForRealtimeApi',
    tbValidator('json', RegisterRealtimeApiDataSchema),
    tbValidator('form', RegisterRealtimeApiDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/RegisterForRealtimeApi/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SmartMeDeviceConfiguration',
    tbValidator('json', SmartMeDeviceConfigurationContainerSchema),
    tbValidator(
      'form',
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
                  description: 'Configuration for the outputs of a meter (analog/digital outputs)',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SmartMeDeviceConfiguration/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SubUser',
    tbValidator('json', SubUserDataSchema),
    tbValidator('form', SubUserDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/SubUser/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/SubUser/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/api/User', (c) => { throw new Error('Not implemented') })
  .delete('/api/User', (c) => { throw new Error('Not implemented') })
  .get('/api/Values/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ValuesInPast/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ date: Type.String({ format: 'date-time' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ValuesInPastMultiple/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/VirtualBillingMeterActive', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/VirtualBillingMeterActive',
    tbValidator('json', VMeterToActivateSchema),
    tbValidator('form', VMeterToActivateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/VirtualBillingMeterDeactivate',
    tbValidator('json', VMeterToDeactivateSchema),
    tbValidator('form', VMeterToDeactivateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/VirtualBillingMeters', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/VirtualMeterCalculateFormula',
    tbValidator('query', Type.Object({ formula: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/VirtualTariff', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/VirtualTariff/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariffConsumption',
    tbValidator(
      'query',
      Type.Object({
        folderId: Type.String(),
        startDate: Type.String({ format: 'date-time' }),
        endDate: Type.String({ format: 'date-time' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariffsForProperty/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariffsStatusForProperty/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/assign',
    tbValidator('query', Type.Object({ source: Type.String(), target: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/settings/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/settings/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', FolderSettingsSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/folder/settings/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/user/assign',
    tbValidator(
      'query',
      Type.Object({ source: Type.String(), target: Type.String(), oldFolder: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/folder/user/assign',
    tbValidator('query', Type.Object({ source: Type.String(), target: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oauth/authorize',
    tbValidator(
      'query',
      Type.Object({
        client_id: Type.String(),
        redirect_uri: Type.String(),
        state: Type.String(),
        scope: Type.Optional(Type.String()),
        client_secret: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oauth/authorize',
    tbValidator(
      'query',
      Type.Object({
        client_id: Type.String(),
        redirect_uri: Type.String(),
        state: Type.String(),
        scope: Type.Optional(Type.String()),
        client_secret: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pico', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pico/charging/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pico/history/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/api/pico/loadmanagementgroup', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pico/loadmanagementgroup/current/:serial',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/loadmanagementgroup/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/settings/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pico/tryenablecablelock/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
