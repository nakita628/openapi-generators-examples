import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ChangeDiscoverabilityRequestSchema,
  Example110Schema,
  Example111Schema,
  Example112Schema,
  ForgetpaireddeviceRequestSchema,
  PairwithSpeakerRequestSchema,
  ScanfordevicesRequestSchema,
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

export const bluetoothHandler = new Hono()
  .post(
    '/bluetooth/bond',
    describeRoute({
      deprecated: false,
      description:
        '*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For both parts**\n\nThis is to forget paired devices by mac address. Works for both kinds of devices (Part 1 and Part 2).',
      operationId: 'Forgetpaireddevice',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
          description: '',
          headers: {},
        },
      },
      summary: 'Forget paired device',
      tags: ['Bluetooth'],
    }),
    validator('json', toStandardSchemaV1(ForgetpaireddeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bluetooth/connect',
    describeRoute({
      deprecated: false,
      description:
        '*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For Part 2 only**\n\nThis pairs with other bluetooth speakers by mac address.',
      operationId: 'PairwithSpeaker',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
          description: '',
          headers: {},
        },
      },
      summary: 'Pair with Speaker',
      tags: ['Bluetooth'],
    }),
    validator('json', toStandardSchemaV1(PairwithSpeakerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bluetooth/discovery',
    describeRoute({
      deprecated: false,
      description:
        "*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For Part 1 only**\n\nThis enables/disables Home's bluetooth discovery and other devices can pair with Home (where Home acts as a speaker).",
      operationId: 'ChangeDiscoverability',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
          description: '',
          headers: {},
        },
      },
      summary: 'Change Discoverability',
      tags: ['Bluetooth'],
    }),
    validator('json', toStandardSchemaV1(ChangeDiscoverabilityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bluetooth/get_bonded',
    describeRoute({
      deprecated: false,
      description:
        "*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For both parts**\n\nThis gives a list of all paired or 'bonded' devices. The response field names are self-descriptive.",
      operationId: 'GetPairedDevices',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  bond_date: 1503212407260.55,
                  device_class: 5898764,
                  device_type: 1,
                  last_connect_date: 1514807829482.111,
                  mac_address: 'xx:xx:xx:xx:xx:xx',
                  name: 'Device Name',
                  rssi: -255,
                  service_uuids: [
                    'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
                    'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
                  ],
                },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(Example111Schema))),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get Paired Devices',
      tags: ['Bluetooth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bluetooth/scan',
    describeRoute({
      deprecated: false,
      description:
        '*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For Part 2 only**\n\nThis initiates scan for other bluetooth speakers/devices. Scan results will be updated continuously for `timeout` seconds.  \nTo get the scan results, see /setup/bluetooth/scan_results.',
      operationId: 'Scanfordevices',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
          description: '',
          headers: {},
        },
      },
      summary: 'Scan for devices',
      tags: ['Bluetooth'],
    }),
    validator('json', toStandardSchemaV1(ScanfordevicesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bluetooth/scan_results',
    describeRoute({
      deprecated: false,
      description:
        '*See note for Bluetooth under `/setup/bluetooth/status`*\n\n**For Part 2 only**\n\nThis returns a list of all nearby bluetooth devices. While the Home app only shows speakers, this list contains all devices including TVs, mobiles, etc.\n\n`rssi` is signal strength, `name` is name, `mac_address` is mac address.  \n`device_class` and `device_type` are bluetooth codes.  \n\nThe Home app only lists those devices with `expected_profiles` > 0. Basically, the device should function as a speaker.',
      operationId: 'GetScanResults',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  device_class: 525372,
                  device_type: 3,
                  expected_profiles: 0,
                  mac_address: 'xx:xx:xx:xx:xx:xx',
                  name: 'KD-49X8200E',
                  rssi: -90,
                },
                {
                  device_class: 5898764,
                  device_type: 1,
                  expected_profiles: 0,
                  mac_address: 'xx:xx:xx:xx:xx:xx',
                  name: 'vivo 1714',
                  rssi: -96,
                },
                {
                  device_class: 2491396,
                  device_type: 1,
                  expected_profiles: 1,
                  mac_address: 'xx:xx:xx:xx:xx:xx',
                  name: 'Bluetooth Speaker',
                  rssi: -93,
                },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(Example112Schema))),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get Scan Results',
      tags: ['Bluetooth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bluetooth/status',
    describeRoute({
      deprecated: false,
      description:
        '> **There are 2 parts of Bluetooth.**\n>\n> *Part 1*: Devices like phones connect to Home and play audio through Home.  \n> For this, /setup/bluetooth/discovery is used to make Home discoverable. Then devices can connect to it as if Home is just another bluetooth speaker.\n>\n> *Part 2*: Bluetooth speakers connect to Home and Home plays audio through the speakers.\n> For this, /setup/bluetooth/scan and /setup/bluetooth/scan_results are used to connect to other speakers.\n>\n> The other endpoints are common for both parts.\n\n\n**For both parts**\n\nThis gives the status of all bluetooth things.\n- Not sure what `audio_mode` is.\n- `discovery_enabled` states whether Home is discoverable. (**Part 1**)\n- `connecting_devices` is a list of all media sources (like phones) connected to Home. (**Part 1**)\n- `scanning_enabled` states whether Home scanning for other bluetooth speakers/devices. (**Part 2**)\n- `connected_devices` is a list of all speakers connected to Home. (**Part 2**)',
      operationId: 'Status',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                audio_mode: 0,
                connected_devices: [
                  {
                    device: {
                      bond_date: 1529248165656.613,
                      device_class: 2491396,
                      device_type: 1,
                      last_connect_date: 0,
                      mac_address: 'xx:xx:xx:xx:xx:xx',
                      name: 'PHILIPS BT64',
                      rssi: -255,
                      service_uuids: [
                        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
                        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
                        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
                        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
                        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
                        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
                      ],
                    },
                    enabled_profiles: 2,
                  },
                ],
                connecting_devices: [],
                discovery_enabled: false,
                remote_sink: {
                  bond_date: 1529248165656.613,
                  device_class: 2491396,
                  device_type: 1,
                  last_connect_date: 0,
                  mac_address: 'xx:xx:xx:xx:xx:xx',
                  name: 'PHILIPS BT64',
                  rssi: -255,
                  service_uuids: [
                    'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
                    'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
                    'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
                    'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
                    'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
                    'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
                  ],
                },
                scanning_enabled: false,
              },
              schema: resolver(toStandardSchemaV1(Example110Schema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Status',
      tags: ['Bluetooth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
