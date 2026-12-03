import { Elysia } from 'elysia'
import {
  BatchGetTracesResultSchema,
  InvalidRequestExceptionSchema,
  NullableBooleanSchema,
  NullableDoubleSchema,
  SegmentSchema,
  SegmentDocumentSchema,
  SegmentIdSchema,
  SegmentListSchema,
  StringSchema,
  ThrottledExceptionSchema,
  TraceSchema,
  TraceIdSchema,
  TraceListSchema,
  UnprocessedTraceIdListSchema,
} from '../../components/schemas'
import { TracesModel } from './model'

export const traces = new Elysia()
  .model({
    BatchGetTracesResult: BatchGetTracesResultSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NullableBoolean: NullableBooleanSchema,
    NullableDouble: NullableDoubleSchema,
    Segment: SegmentSchema,
    SegmentDocument: SegmentDocumentSchema,
    SegmentId: SegmentIdSchema,
    SegmentList: SegmentListSchema,
    String: StringSchema,
    ThrottledException: ThrottledExceptionSchema,
    Trace: TraceSchema,
    TraceId: TraceIdSchema,
    TraceList: TraceListSchema,
    UnprocessedTraceIdList: UnprocessedTraceIdListSchema,
  })
  .post('/Traces', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: TracesModel.BatchGetTracesQuery,
    headers: TracesModel.BatchGetTracesHeaders,
    body: TracesModel.BatchGetTracesBody,
    response: {
      200: 'BatchGetTracesResult',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves a list of traces specified by ID. Each trace is a collection of segment documents that originates from a single request. Use <code>GetTraceSummaries</code> to get a list of trace IDs.',
      operationId: 'BatchGetTraces',
    },
  })
