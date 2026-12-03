import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { Example113Schema } from '../components'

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

export const configuredNetworksHandler = new Hono().get(
  '/configured_networks',
  describeRoute({
    deprecated: false,
    description:
      'This gets a list of all saved Wi-Fi networks.\n\nEach network has `ssid`, `wpa_auth`, `wpa_cipher` and `wpa_id`.  \n`wpa_id` is an incrementing number used to identify a saved network.  \n#TODO: Add values for `wpa_auth` and `wpa_cipher`.',
    operationId: 'GetSavedNetworks',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: [{ ssid: 'Wifi name', wpa_auth: 7, wpa_cipher: 4, wpa_id: 0 }],
            schema: resolver(toStandardSchemaV1(Type.Array(Example113Schema))),
          },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Get Saved Networks',
    tags: ['Wifi'],
  }),
  (c) => { throw new Error('Not implemented') },
)
