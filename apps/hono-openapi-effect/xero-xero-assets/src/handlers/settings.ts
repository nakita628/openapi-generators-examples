import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SettingSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(SettingSchema)),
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
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
