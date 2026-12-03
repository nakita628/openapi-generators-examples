import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SettingSchema } from '../components'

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

export const settingsHandler = new Hono().get(
  '/Settings',
  describeRoute({
    security: [{ OAuth2: ['assets', 'assets.read'] }],
    tags: ['Asset'],
    summary: 'searches fixed asset settings',
    operationId: 'getAssetSettings',
    description:
      'By passing in the appropriate options, you can search for available fixed asset types in the system',
    responses: {
      '200': {
        description: 'search results matching criteria',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SettingSchema)),
            example: {
              assetNumberPrefix: 'FA-',
              assetNumberSequence: '0007',
              assetStartDate: '2016-01-01T00:00:00',
              optInForTax: false,
            },
          },
        },
      },
      '400': { description: 'bad input parameter' },
    },
  }),
  validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
