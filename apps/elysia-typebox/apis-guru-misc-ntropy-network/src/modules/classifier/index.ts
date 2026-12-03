import { Elysia, t } from 'elysia'
import { ClassifierModel } from './model'

export const classifier = new Elysia()
  .get('/classifier/business/batch/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassifierModel.getABatchOfBusinessTransactionClassificationResultsParams,
    response: {
      200: ClassifierModel.getABatchOfBusinessTransactionClassificationResultsResponse200,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['classifier', 'business', 'batch1'],
      summary: 'Get a batch of business transaction classification results.',
      description: 'Get a batch of business transaction classification results.',
      operationId: 'getABatchOfBusinessTransactionClassificationResults',
    },
  })
  .get('/classifier/consumer/batch/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassifierModel.getABatchOfConsumerTransactionClassificationResultsParams,
    response: {
      200: ClassifierModel.getABatchOfConsumerTransactionClassificationResultsResponse200,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['classifier', 'consumer', 'batch'],
      summary: 'Get a batch of consumer transaction classification results.',
      description: 'Get a batch of consumer transaction classification results.',
      operationId: 'getABatchOfConsumerTransactionClassificationResults',
    },
  })
