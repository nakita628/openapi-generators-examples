import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ExtensionSchema = z
  .object({
    avg_rating: z.float32().exactOptional(),
    extension_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    install_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    prev_avg_rating: z.float32().exactOptional(),
    prev_install_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    prev_rating_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    rating_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    update_ts: z.iso.datetime({ offset: true }).exactOptional(),
    url: z.url().exactOptional(),
  })
  .meta({
    examples: [
      {
        avg_rating: 4.5,
        extension_id: 4186,
        install_count: 2333,
        prev_avg_rating: 4.57142857142857,
        prev_install_count: 1225,
        prev_rating_count: 7,
        rating_count: 10,
        update_ts: 'Tue, 24 Sep 2019 22:16:41 GMT',
        url: 'https://chrome.google.com/webstore/detail/bitcoin-price-ticker/bgddejjmhilkdllbakkgddjodommlimc',
      },
    ],
  })

export type Extension = z.infer<typeof ExtensionSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }

export const getUserExtensionsHandler = defineHandler({ response: z.array(ExtensionSchema) })
