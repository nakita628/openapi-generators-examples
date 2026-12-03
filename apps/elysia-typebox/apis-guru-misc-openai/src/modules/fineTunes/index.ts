import { Elysia } from 'elysia'
import {
  CreateFineTuneRequestSchema,
  FineTuneSchema,
  FineTuneEventSchema,
  ListFineTuneEventsResponseSchema,
  ListFineTunesResponseSchema,
  OpenAIFileSchema,
} from '../../components/schemas'
import { FineTunesModel } from './model'

export const fineTunes = new Elysia()
  .model({
    CreateFineTuneRequest: CreateFineTuneRequestSchema,
    FineTune: FineTuneSchema,
    FineTuneEvent: FineTuneEventSchema,
    ListFineTuneEventsResponse: ListFineTuneEventsResponseSchema,
    ListFineTunesResponse: ListFineTunesResponseSchema,
    OpenAIFile: OpenAIFileSchema,
  })
  .get('/fine-tunes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListFineTunesResponse' },
    detail: {
      tags: ['OpenAI'],
      summary: "List your organization's fine-tuning jobs\n",
      operationId: 'listFineTunes',
    },
  })
  .post('/fine-tunes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateFineTuneRequest',
    response: { 200: 'FineTune' },
    detail: {
      tags: ['OpenAI'],
      summary:
        'Creates a job that fine-tunes a specified model from a given dataset.\n\nResponse includes details of the enqueued job including job status and the name of the fine-tuned models once complete.\n\n[Learn more about Fine-tuning](/docs/guides/fine-tuning)\n',
      operationId: 'createFineTune',
    },
  })
  .get('/fine-tunes/:fine_tune_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FineTunesModel.retrieveFineTuneParams,
    response: { 200: 'FineTune' },
    detail: {
      tags: ['OpenAI'],
      summary:
        'Gets info about the fine-tune job.\n\n[Learn more about Fine-tuning](/docs/guides/fine-tuning)\n',
      operationId: 'retrieveFineTune',
    },
  })
  .post('/fine-tunes/:fine_tune_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: FineTunesModel.cancelFineTuneParams,
    response: { 200: 'FineTune' },
    detail: {
      tags: ['OpenAI'],
      summary: 'Immediately cancel a fine-tune job.\n',
      operationId: 'cancelFineTune',
    },
  })
  .get('/fine-tunes/:fine_tune_id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FineTunesModel.listFineTuneEventsParams,
    query: FineTunesModel.listFineTuneEventsQuery,
    response: { 200: 'ListFineTuneEventsResponse' },
    detail: {
      tags: ['OpenAI'],
      summary: 'Get fine-grained status updates for a fine-tune job.\n',
      operationId: 'listFineTuneEvents',
    },
  })
