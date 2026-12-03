import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ExtensionConfigSchema, ExtensionConfigTagSchema } from '../components'

export const configurationHandler = new Hono().get(
  '/configuration',
  describeRoute({
    operationId: 'extensionConfiguration',
    responses: {
      '200': {
        content: { 'application/jose': { schema: resolver(ExtensionConfigSchema) } },
        description: '',
        headers: {
          'Cache-Control': {
            example: 'max-age=1800, must-revalidate, private',
            required: true,
            schema: { type: 'string' },
          },
          ETag: { required: true, schema: ExtensionConfigTagSchema },
          'x-applecloudextension-session-id': {
            schema: { maxLength: 128, minLength: 1, type: 'string' },
          },
        },
      },
      '304': {
        description: '',
        headers: {
          'Cache-Control': {
            example: 'max-age=1800, must-revalidate, private',
            required: true,
            schema: { type: 'string' },
          },
          'x-applecloudextension-session-id': {
            schema: { maxLength: 128, minLength: 1, type: 'string' },
          },
        },
      },
    },
    summary: 'Configuration Resource',
    tags: ['config'],
  }),
  validator(
    'header',
    type({
      'x-applecloudextension-session-id': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'x-applecloudextension-retry-count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'request-timeout': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'user-agent': type('string')
        .and(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/)
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
      'accept-language': 'string',
      'if-none-match?': ExtensionConfigTagSchema,
      'cache-control': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
