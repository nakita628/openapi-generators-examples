import * as v from 'valibot'

type NodeType = { children?: NodeType[] | undefined }

export const NodeSchema: v.GenericSchema<NodeType> = v.pipe(
  v.partial(v.object({ children: v.array(v.lazy(() => NodeSchema)) })),
  v.metadata({ ref: 'Node' }),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const PetSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['doggie'] })),
    name2: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name3: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name4: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name5: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name6: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name7: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name8: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name9: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name10: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name11: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name12: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name13: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name14: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name15: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name16: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name17: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name18: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    name19: v.optional(v.pipe(v.string(), v.metadata({ examples: ['doggie'] }))),
    photoUrls: v.array(v.string()),
    status: v.optional(
      v.pipe(
        v.picklist(['available', 'pending', 'sold']),
        v.description('pet status in the store'),
      ),
    ),
  }),
  v.metadata({ ref: 'Pet' }),
)

export type Pet = v.InferOutput<typeof PetSchema>

export const ObjectSchema = v.pipe(
  v.partial(
    v.object({
      primitive: v.string(),
      'read-only': v.pipe(v.string(), v.metadata({ readOnly: true })),
      'write-only': v.pipe(v.string(), v.metadata({ writeOnly: true })),
      object: v.partial(v.object({ primitive: v.boolean() })),
      array: v.array(v.partial(v.object({ primitive: v.boolean() }))),
      pets: v.array(PetSchema),
    }),
  ),
  v.metadata({ ref: 'Object' }),
)

export type Object = v.InferOutput<typeof ObjectSchema>
