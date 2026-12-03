import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-applecloudextension-session-id': v.pipe(
        v.string(),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      'x-applecloudextension-retry-count': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
      ),
      'request-timeout': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(1),
      ),
      'user-agent': v.pipe(
        v.string(),
        v.regex(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
        v.maxCodePoints(250),
      ),
      'accept-language': v.string(),
      'if-none-match': v.optional(ExtensionConfigTagSchema),
      'cache-control': v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
