import { Elysia, t } from 'elysia'
import { GroundhogSchema, PredictionSchema } from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({ Groundhog: GroundhogSchema, Prediction: PredictionSchema })
  .get('/api/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.rootResponse200 },
    detail: {
      tags: ['info'],
      summary: 'Root',
      description: 'Returns a welcome message.',
      operationId: 'root',
    },
  })
  .get('/api/v1/groundhogs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.groundhogsQuery,
    response: { 200: ApiModel.groundhogsResponse200 },
    detail: {
      tags: ['groundhogs'],
      summary: 'Get all groundhogs',
      description: 'Returns all prognosticating animals with their known predictions.',
      operationId: 'groundhogs',
    },
  })
  .get('/api/v1/groundhogs/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.groundhogParams,
    response: { 200: ApiModel.groundhogResponse200, 400: ApiModel.groundhogResponse400 },
    detail: {
      tags: ['groundhogs'],
      summary: 'Get a groundhog by slug',
      description: 'Returns a prognosticating animal and its known predictions.',
      operationId: 'groundhog',
    },
  })
  .get('/api/v1/predictions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.predictionsQuery,
    response: {
      200: ApiModel.predictionsResponse200,
      302: t.Void(),
      400: ApiModel.predictionsResponse400,
    },
    detail: {
      tags: ['predictions'],
      summary: 'Get predictions for a given year',
      description: 'Get all predictions for a given year.',
      operationId: 'predictions',
    },
  })
  .get('/api/v1/spec', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['info'],
      summary: 'Get JSON schema',
      description: 'Gets the schema for the JSON API as a yaml file.',
      operationId: 'spec',
    },
  })
