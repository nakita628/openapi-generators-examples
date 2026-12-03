import { Elysia } from 'elysia'
import {
  AggregateBucketSchema,
  AggregateBySchema,
  AggregateRequestSchema,
  AggregateResponseSchema,
  ApplicationSchema,
  BucketByActivitySchema,
  BucketBySessionSchema,
  BucketByTimeSchema,
  BucketByTimePeriodSchema,
  DataPointSchema,
  DatasetSchema,
  MapValueSchema,
  SessionSchema,
  ValueSchema,
  ValueMapValEntrySchema,
} from '../../components/schemas'
import { DatasetAggregateModel } from './model'

export const datasetAggregate = new Elysia()
  .model({
    AggregateBucket: AggregateBucketSchema,
    AggregateBy: AggregateBySchema,
    AggregateRequest: AggregateRequestSchema,
    AggregateResponse: AggregateResponseSchema,
    Application: ApplicationSchema,
    BucketByActivity: BucketByActivitySchema,
    BucketBySession: BucketBySessionSchema,
    BucketByTime: BucketByTimeSchema,
    BucketByTimePeriod: BucketByTimePeriodSchema,
    DataPoint: DataPointSchema,
    Dataset: DatasetSchema,
    MapValue: MapValueSchema,
    Session: SessionSchema,
    Value: ValueSchema,
    ValueMapValEntry: ValueMapValEntrySchema,
  })
  .post('/:userId/dataset:aggregate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DatasetAggregateModel.fitnessUsersDatasetAggregateParams,
    query: DatasetAggregateModel.fitnessUsersDatasetAggregateQuery,
    body: 'AggregateRequest',
    response: { 200: 'AggregateResponse' },
    detail: {
      tags: ['users'],
      description:
        'Aggregates data of a certain type or stream into buckets divided by a given type of boundary. Multiple data sets of multiple types and from multiple sources can be aggregated into exactly one bucket type per request.',
      operationId: 'fitness.users.dataset.aggregate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
    },
  })
