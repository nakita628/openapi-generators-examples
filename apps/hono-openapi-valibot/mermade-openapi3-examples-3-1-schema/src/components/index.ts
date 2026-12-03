import * as v from 'valibot'

export const ModelSchema = v.pipe(
  v.partial(
    v.object({
      one: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description('type array'),
      ),
      two: v.pipe(v.null(), v.description("type 'null'")),
      three: v.pipe(v.nullable(v.string()), v.description("type array including 'null'")),
      four: v.pipe(v.array(v.any()), v.description('array with no items')),
      five: v.pipe(
        v.string(),
        v.description('singular example'),
        v.metadata({ examples: ['exampleValue'] }),
      ),
      six: v.pipe(v.any(), v.description('exclusiveMinimum true')),
      seven: v.pipe(v.any(), v.description('exclusiveMinimum false')),
      eight: v.pipe(v.any(), v.description('exclusiveMaximum true')),
      nine: v.pipe(v.any(), v.description('exclusiveMaximum false')),
      ten: v.pipe(v.nullable(v.string()), v.description('nullable string')),
      eleven: v.pipe(v.nullable(v.string()), v.description('x-nullable string')),
      twelve: v.pipe(v.any(), v.description('file/binary')),
    }),
  ),
  v.metadata({ ref: 'model' }),
)

export type Model = v.InferOutput<typeof ModelSchema>
