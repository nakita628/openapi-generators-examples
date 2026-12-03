import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ExtensionConfigTagSchema } from '../components'

export const configurationHandler = new Hono().get(
  '/configuration',
  sValidator(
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
