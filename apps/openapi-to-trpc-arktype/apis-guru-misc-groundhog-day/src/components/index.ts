import { type, scope } from 'arktype'

export const GroundhogSchema = scope({
  PredictionSchema: [
    {
      details: 'string',
      'groundhog?': 'GroundhogSchema',
      shadow: 'number.integer >= 0 & number.integer <= 1 | null',
      year: 'number.integer >= 1886',
    },
    '@',
    'An annual prediction of an early spring or a longer winter.',
  ],
  GroundhogSchema: [
    {
      active: '0 | 1',
      city: 'string',
      contact: 'string',
      coordinates: 'string',
      country: 'string',
      currentPrediction: 'string',
      description: 'string',
      id: 'number.integer >= 1',
      image: 'string',
      isGroundhog: 'number.integer >= 0 & number.integer <= 1',
      name: 'string',
      'predictions?': 'PredictionSchema[]',
      'predictionsCount?': ['number.integer >= 1', '@', 'All predictions, excluding nulls.'],
      region: 'string',
      shortname: 'string',
      slug: 'string',
      source: 'string',
      type: 'string',
    },
    '@',
    'An animal that makes an annual prediction on Groundhog Day.',
  ],
}).export().GroundhogSchema

export type GroundhogSchema = typeof GroundhogSchema.infer

export const PredictionSchema = scope({
  PredictionSchema: [
    {
      details: 'string',
      'groundhog?': 'GroundhogSchema',
      shadow: 'number.integer >= 0 & number.integer <= 1 | null',
      year: 'number.integer >= 1886',
    },
    '@',
    'An annual prediction of an early spring or a longer winter.',
  ],
  GroundhogSchema: [
    {
      active: '0 | 1',
      city: 'string',
      contact: 'string',
      coordinates: 'string',
      country: 'string',
      currentPrediction: 'string',
      description: 'string',
      id: 'number.integer >= 1',
      image: 'string',
      isGroundhog: 'number.integer >= 0 & number.integer <= 1',
      name: 'string',
      'predictions?': 'PredictionSchema[]',
      'predictionsCount?': ['number.integer >= 1', '@', 'All predictions, excluding nulls.'],
      region: 'string',
      shortname: 'string',
      slug: 'string',
      source: 'string',
      type: 'string',
    },
    '@',
    'An animal that makes an annual prediction on Groundhog Day.',
  ],
}).export().PredictionSchema

export type PredictionSchema = typeof PredictionSchema.infer
