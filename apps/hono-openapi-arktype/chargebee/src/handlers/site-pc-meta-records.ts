import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  SitePcMetaRecordSchema,
} from '../components'

export const sitePcMetaRecordsHandler = new Hono().get(
  '/site_pc_meta_records',
  describeRoute({
    tags: ['site_pc_meta_records'],
    summary: 'List site pc meta records',
    operationId: 'list_site_pc_meta_records',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                list: type(
                  type({
                    site_pc_meta_record: SitePcMetaRecordSchema.describe(
                      'Resource object representing site_pc_meta_record',
                    ),
                  }),
                ).array(),
                'next_offset?': type('string')
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                  )
                  .describe(
                    'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
                  ),
              }),
            ),
          },
        },
      },
      '400': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_400Schema) } },
      },
      '401': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_401Schema) } },
      },
      '403': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_403Schema) } },
      },
      '404': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_404Schema) } },
      },
      '405': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_405Schema) } },
      },
      '409': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_409Schema) } },
      },
      '422': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_422Schema) } },
      },
      '429': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_429Schema) } },
      },
      '500': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_500Schema) } },
      },
      '503': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_503Schema) } },
      },
    },
    deprecated: false,
    security: [{ BasicAuth: [] }],
  }),
  validator(
    'query',
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        )
        .describe('The number of resources to be returned.'),
      'offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          "Determines your position in the list for pagination. To ensure that the next page is retrieved correctly, always set 'offset' to the value of 'next_offset' obtained in the previous iteration of the API call.",
        ),
    }),
  ),
  validator(
    'header',
    type({
      'chargebee-request-origin-device?': type('string').describe(
        'The device from which the customer has made the request',
      ),
      'chargebee-request-origin-user?': type('string.email').describe(
        'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      ),
      'chargebee-request-origin-user-encoded?': type('string.email').describe(
        'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      ),
      'chargebee-request-origin-ip?': type('string')
        .and(
          /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
        )
        .describe('The IP address of the customer where the request originated'),
      'chargebee-business-entity-id?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
