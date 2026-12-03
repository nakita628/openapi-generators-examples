import * as z from 'zod'

export const ModelSchema = z
  .object({
    one: z.union([z.int(), z.string()]).meta({ description: 'type array' }).exactOptional(),
    two: z.null().meta({ description: "type 'null'" }).exactOptional(),
    three: z
      .string()
      .nullable()
      .meta({ description: "type array including 'null'" })
      .exactOptional(),
    four: z.array(z.any()).meta({ description: 'array with no items' }).exactOptional(),
    five: z
      .string()
      .meta({ description: 'singular example', examples: ['exampleValue'] })
      .exactOptional(),
    six: z.any().meta({ description: 'exclusiveMinimum true' }).exactOptional(),
    seven: z.any().meta({ description: 'exclusiveMinimum false' }).exactOptional(),
    eight: z.any().meta({ description: 'exclusiveMaximum true' }).exactOptional(),
    nine: z.any().meta({ description: 'exclusiveMaximum false' }).exactOptional(),
    ten: z.string().nullable().meta({ description: 'nullable string' }).exactOptional(),
    eleven: z.string().nullable().meta({ description: 'x-nullable string' }).exactOptional(),
    twelve: z.any().meta({ description: 'file/binary' }).exactOptional(),
  })
  .meta({ ref: 'model' })

export type Model = z.infer<typeof ModelSchema>
