import { Elysia } from 'elysia'
import {
  CodeSchema,
  ErrorTypeSchema,
  KindSchema,
  ResponseErrorSchema,
  StatusSchema,
  SummarizedTaskViewSchema,
} from '../../components/schemas'
import { DumpsModel } from './model'

export const dumps = new Elysia()
  .model({
    Code: CodeSchema,
    ErrorType: ErrorTypeSchema,
    Kind: KindSchema,
    ResponseError: ResponseErrorSchema,
    Status: StatusSchema,
    SummarizedTaskView: SummarizedTaskViewSchema,
  })
  .post('/dumps', () => { throw new Error('Not implemented') }, {
    response: { 202: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Dumps'],
      summary: 'Create a dump',
      description:
        'Triggers a dump creation process. Once the process is complete, a dump is created in the\n[dump directory](https://www.meilisearch.com/docs/learn/self_hosted/configure_meilisearch_at_launch#dump-directory).\nIf the dump directory does not exist yet, it will be created.',
      operationId: 'create_dump',
      security: [{ Bearer: ['dumps.create', 'dumps.*', '*'] }],
    },
  })
