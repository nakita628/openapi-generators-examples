import { defineHandler } from 'hono/factory'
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

export type Groundhog = typeof GroundhogSchema.infer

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

export type Prediction = typeof PredictionSchema.infer

export const getApiV1Handler = defineHandler({
  response: {
    '~standard': type({
      '_links?': type({
        'groundhog?': type({ href: 'string' }),
        'groundhogs?': type({ href: 'string' }),
        'predictions?': type({ href: 'string' }),
        'self?': type({ href: 'string' }),
        'spec?': type({ href: 'string' }),
      }),
      message: 'string',
    })['~standard'],
  },
})

export const getApiV1GroundhogsHandler = defineHandler({
  query: {
    '~standard': type({ 'country?': 'string', 'isGroundhog?': "'1' | '0' | 'true' | 'false'" })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'groundhogs?': type(GroundhogSchema).array() })['~standard'] },
})

export const getApiV1GroundhogsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  response: { '~standard': type({ 'groundhog?': GroundhogSchema })['~standard'] },
})

export const getApiV1PredictionsHandler = defineHandler({
  query: {
    '~standard': type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1886'),
    })['~standard'],
  },
  response: { '~standard': type({ 'predictions?': type(PredictionSchema).array() })['~standard'] },
})

export const getApiV1SpecHandler = defineHandler({})
