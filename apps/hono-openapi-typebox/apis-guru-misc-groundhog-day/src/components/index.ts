import { Type, type Static } from 'typebox'

export const GroundhogSchema = Type.Cyclic(
  {
    PredictionSchema: Type.Object(
      {
        details: Type.String(),
        groundhog: Type.Optional(Type.Ref('GroundhogSchema')),
        shadow: Type.Union([Type.Integer({ minimum: 0, maximum: 1 }), Type.Null()]),
        year: Type.Integer({ minimum: 1886 }),
      },
      { description: 'An annual prediction of an early spring or a longer winter.' },
    ),
    GroundhogSchema: Type.Object(
      {
        active: Type.Union([Type.Literal(0), Type.Literal(1)]),
        city: Type.String(),
        contact: Type.String(),
        coordinates: Type.String(),
        country: Type.String(),
        currentPrediction: Type.String(),
        description: Type.String(),
        id: Type.Integer({ minimum: 1 }),
        image: Type.String(),
        isGroundhog: Type.Integer({ minimum: 0, maximum: 1 }),
        name: Type.String(),
        predictions: Type.Optional(Type.Array(Type.Ref('PredictionSchema'))),
        predictionsCount: Type.Optional(
          Type.Integer({ minimum: 1, description: 'All predictions, excluding nulls.' }),
        ),
        region: Type.String(),
        shortname: Type.String(),
        slug: Type.String(),
        source: Type.String(),
        type: Type.String(),
      },
      { description: 'An animal that makes an annual prediction on Groundhog Day.' },
    ),
  },
  'GroundhogSchema',
  { ref: 'Groundhog' },
)

export type Groundhog = Static<typeof GroundhogSchema>

export const PredictionSchema = Type.Cyclic(
  {
    GroundhogSchema: Type.Object(
      {
        active: Type.Union([Type.Literal(0), Type.Literal(1)]),
        city: Type.String(),
        contact: Type.String(),
        coordinates: Type.String(),
        country: Type.String(),
        currentPrediction: Type.String(),
        description: Type.String(),
        id: Type.Integer({ minimum: 1 }),
        image: Type.String(),
        isGroundhog: Type.Integer({ minimum: 0, maximum: 1 }),
        name: Type.String(),
        predictions: Type.Optional(Type.Array(Type.Ref('PredictionSchema'))),
        predictionsCount: Type.Optional(
          Type.Integer({ minimum: 1, description: 'All predictions, excluding nulls.' }),
        ),
        region: Type.String(),
        shortname: Type.String(),
        slug: Type.String(),
        source: Type.String(),
        type: Type.String(),
      },
      { description: 'An animal that makes an annual prediction on Groundhog Day.' },
    ),
    PredictionSchema: Type.Object(
      {
        details: Type.String(),
        groundhog: Type.Optional(Type.Ref('GroundhogSchema')),
        shadow: Type.Union([Type.Integer({ minimum: 0, maximum: 1 }), Type.Null()]),
        year: Type.Integer({ minimum: 1886 }),
      },
      { description: 'An annual prediction of an early spring or a longer winter.' },
    ),
  },
  'PredictionSchema',
  { ref: 'Prediction' },
)

export type Prediction = Static<typeof PredictionSchema>
