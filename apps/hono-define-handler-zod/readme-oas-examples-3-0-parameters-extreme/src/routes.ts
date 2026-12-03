import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PetSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  status: z
    .enum(['available', 'pending', 'sold'])
    .meta({ description: 'An enum with available options' })
    .exactOptional(),
})

export type Pet = z.infer<typeof PetSchema>

export const postAnythingAllParamTypesIdId2Handler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    id2: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    queryParam: z.string().exactOptional(),
    queryParam2: z.string().exactOptional(),
  }),
  header: z.object({
    'x-header-value': z.string().exactOptional(),
    'x-header-data': z.string().exactOptional(),
  }),
  cookie: z.object({
    cookieString: z.string().exactOptional(),
    cookieInt: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: PetSchema,
})
