import { Type, type Static } from 'typebox'

export const ModelSchema = Type.Object(
  {
    one: Type.Optional(Type.String({ description: 'type array' })),
    two: Type.Optional(Type.Null({ description: "type 'null'" })),
    three: Type.Optional(
      Type.Union([Type.String({ description: "type array including 'null'" }), Type.Null()]),
    ),
    four: Type.Optional(Type.Array(Type.Any(), { description: 'array with no items' })),
    five: Type.Optional(
      Type.String({ description: 'singular example', examples: ['exampleValue'] }),
    ),
    six: Type.Optional(Type.Any({ description: 'exclusiveMinimum true' })),
    seven: Type.Optional(Type.Any({ description: 'exclusiveMinimum false' })),
    eight: Type.Optional(Type.Any({ description: 'exclusiveMaximum true' })),
    nine: Type.Optional(Type.Any({ description: 'exclusiveMaximum false' })),
    ten: Type.Optional(Type.Union([Type.String({ description: 'nullable string' }), Type.Null()])),
    eleven: Type.Optional(
      Type.Union([Type.String({ description: 'x-nullable string' }), Type.Null()]),
    ),
    twelve: Type.Optional(Type.Any({ description: 'file/binary' })),
  },
  { ref: 'model' },
)

export type Model = Static<typeof ModelSchema>
