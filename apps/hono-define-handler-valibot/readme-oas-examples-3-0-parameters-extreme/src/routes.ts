import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PetSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    status: v.pipe(
      v.picklist(['available', 'pending', 'sold']),
      v.description('An enum with available options'),
    ),
  }),
)

export type Pet = v.InferOutput<typeof PetSchema>

export const postAnythingAllParamTypesIdId2Handler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id2: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ queryParam: v.string(), queryParam2: v.string() })),
  header: v.partial(v.object({ 'x-header-value': v.string(), 'x-header-data': v.string() })),
  cookie: v.partial(
    v.object({
      cookieString: v.string(),
      cookieInt: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: PetSchema,
})
