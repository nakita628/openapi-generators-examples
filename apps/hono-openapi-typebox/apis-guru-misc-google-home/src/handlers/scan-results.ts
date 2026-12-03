import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { Example114Schema } from '../components'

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

export const scanResultsHandler = new Hono().get(
  '/scan_results',
  describeRoute({
    deprecated: false,
    description:
      'This gets a list of all nearby Wi-Fi access points.\n\nThe list only has the connected AP by default. Once a scan is triggered by `/setup/scan_wifi`, the whole list is cached for ~3 minutes. Then it will revert to returning only the connected AP again.',
    operationId: 'GetWi-FiScanResults',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: [
              {
                bssid: 'APBSSID1',
                signal_level: -20,
                ssid: 'APSSID1',
                wpa_auth: 7,
                wpa_cipher: 4,
                wpa_id: 0,
              },
            ],
            schema: resolver(toStandardSchemaV1(Type.Array(Example114Schema))),
          },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Get Wi-Fi Scan Results',
    tags: ['Wifi'],
  }),
  (c) => { throw new Error('Not implemented') },
)
