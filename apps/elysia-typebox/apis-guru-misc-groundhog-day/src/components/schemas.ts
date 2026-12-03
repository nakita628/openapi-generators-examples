import { t } from 'elysia'

export const GroundhogSchema = t.Recursive((Self) =>
  t.Object(
    {
      active: t.UnionEnum([0, 1], { default: undefined }),
      city: t.String(),
      contact: t.String(),
      coordinates: t.String(),
      country: t.String(),
      currentPrediction: t.String(),
      description: t.String(),
      id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
      image: t.String(),
      isGroundhog: t.Integer({ minimum: 0, maximum: 1 }),
      name: t.String(),
      predictions: t.Optional(
        t.Array(
          t.Object(
            {
              details: t.String(),
              groundhog: t.Optional(Self),
              shadow: t.Union([t.Integer({ minimum: 0, maximum: 1 }), t.Null()]),
              year: t.Integer({ minimum: 1886, maximum: 9007199254740991 }),
            },
            {
              title: 'Prediction',
              description: 'An annual prediction of an early spring or a longer winter.',
            },
          ),
        ),
      ),
      predictionsCount: t.Optional(
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description: 'All predictions, excluding nulls.',
        }),
      ),
      region: t.String(),
      shortname: t.String(),
      slug: t.String(),
      source: t.String(),
      type: t.String(),
    },
    {
      title: 'Groundhog',
      description: 'An animal that makes an annual prediction on Groundhog Day.',
    },
  ),
)

export const PredictionSchema = t.Object(
  {
    details: t.String(),
    groundhog: t.Optional(GroundhogSchema),
    shadow: t.Union([t.Integer({ minimum: 0, maximum: 1 }), t.Null()]),
    year: t.Integer({ minimum: 1886, maximum: 9007199254740991 }),
  },
  {
    title: 'Prediction',
    description: 'An annual prediction of an early spring or a longer winter.',
  },
)
