import { Elysia } from 'elysia'
import {
  CodeSchema,
  ErrorTypeSchema,
  KindSchema,
  ResponseErrorSchema,
  StatusSchema,
  SummarizedTaskViewSchema,
} from '../../components/schemas'
import { SnapshotsModel } from './model'

export const snapshots = new Elysia()
  .model({
    Code: CodeSchema,
    ErrorType: ErrorTypeSchema,
    Kind: KindSchema,
    ResponseError: ResponseErrorSchema,
    Status: StatusSchema,
    SummarizedTaskView: SummarizedTaskViewSchema,
  })
  .post('/snapshots', () => { throw new Error('Not implemented') }, {
    response: { 202: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Snapshots'],
      summary: 'Create a snapshot',
      description:
        'Triggers a snapshot creation process. Once the process is complete, a snapshot is created in the snapshot directory. If the snapshot directory does not exist yet, it will be created.',
      operationId: 'create_snapshot',
      security: [{ Bearer: ['snapshots.create', 'snapshots.*', '*'] }],
    },
  })
