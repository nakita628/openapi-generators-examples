import { defineHandler } from 'hono/factory'
import * as z from 'zod'

type NodeType = { children?: NodeType[] }

export const NodeSchema: z.ZodType<NodeType> = z.object({
  children: z.array(z.lazy(() => NodeSchema)).exactOptional(),
})

export type Node = z.infer<typeof NodeSchema>

export const PetSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().meta({ examples: ['doggie'] }),
  name2: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name3: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name4: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name5: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name6: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name7: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name8: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name9: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name10: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name11: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name12: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name13: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name14: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name15: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name16: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name17: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name18: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  name19: z
    .string()
    .meta({ examples: ['doggie'] })
    .exactOptional(),
  photoUrls: z.array(z.string()),
  status: z
    .enum(['available', 'pending', 'sold'])
    .meta({ description: 'pet status in the store' })
    .exactOptional(),
})

export type Pet = z.infer<typeof PetSchema>

export const ObjectSchema = z.object({
  primitive: z.string().exactOptional(),
  'read-only': z.string().meta({ readOnly: true }).exactOptional(),
  'write-only': z.string().meta({ writeOnly: true }).exactOptional(),
  object: z.object({ primitive: z.boolean().exactOptional() }).exactOptional(),
  array: z.array(z.object({ primitive: z.boolean().exactOptional() })).exactOptional(),
  pets: z.array(PetSchema).exactOptional(),
})

export type Object = z.infer<typeof ObjectSchema>

export const getAnythingArrayOfPrimitivesHandler = defineHandler({ response: z.array(z.string()) })

export const getAnythingObjectHandler = defineHandler({
  json: ObjectSchema,
  response: ObjectSchema,
})

export const getAnythingMarkdownHandler = defineHandler({ response: ObjectSchema })

export const getAnythingArrayOfObjectsHandler = defineHandler({ response: z.array(ObjectSchema) })

export const getAnythingPolymorphismHandler = defineHandler({
  response: z.xor([z.string(), PetSchema, z.string()]),
})

export const getAnythingRecursiveHandler = defineHandler({ response: z.array(NodeSchema) })

export const getAnythingReturnsAsJsonButIsActuallyStringHandler = defineHandler({
  response: z.uuid(),
})

export const getMultipleResponsesObjectHandler = defineHandler({
  response: z.object({ hello: z.string().exactOptional(), there: z.string().exactOptional() }),
})
