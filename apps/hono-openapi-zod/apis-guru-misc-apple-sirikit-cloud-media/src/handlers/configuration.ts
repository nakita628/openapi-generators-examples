import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-applecloudextension-session-id': z.string().min(1).max(128),
      'x-applecloudextension-retry-count': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      'request-timeout': z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      ),
      'user-agent': z
        .string()
        .regex(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/)
        .max(250),
      'accept-language': z.string(),
      'if-none-match': ExtensionConfigTagSchema.exactOptional(),
      'cache-control': z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
