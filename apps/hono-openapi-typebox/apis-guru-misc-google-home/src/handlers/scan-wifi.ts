import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const scanWifiHandler = new Hono().post(
  '/scan_wifi',
  describeRoute({
    deprecated: false,
    description:
      'This initiates scanning for Wi-Fi networks.\n\nThe results can be obtained with `/setup/scan_results` after triggering the scan with this request.',
    operationId: 'ScanforNetworks',
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
        description: '',
        headers: {},
      },
    },
    summary: 'Scan for Networks',
    tags: ['Wifi'],
  }),
  (c) => { throw new Error('Not implemented') },
)
