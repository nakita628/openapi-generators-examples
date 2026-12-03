import { Elysia, t } from 'elysia'
import { HyperparameterModelSchema } from '../../components/schemas'
import { HyperparameterModel } from './model'

export const hyperparameter = new Elysia()
  .model({ HyperparameterModel: HyperparameterModelSchema })
  .get('/hyperparameter', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: HyperparameterModel.getHyperparameterHeaders,
    response: { 200: 'HyperparameterModel' },
    detail: {
      tags: ['Hyperparameter Management'],
      summary: 'Get hyperparameters',
      description: 'Get entity global hyperparameters.',
      operationId: 'getHyperparameter',
    },
  })
  .post('/hyperparameter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: HyperparameterModel.postHyperparameterHeaders,
    body: 'HyperparameterModel',
    response: { 200: t.Void() },
    detail: {
      tags: ['Hyperparameter Management'],
      summary: 'Set hyperparameters',
      description:
        'Set entity global hyperparameters. Hyperparameters can be overwritten by user and planning level (add to JSON body).',
      operationId: 'postHyperparameter',
    },
  })
