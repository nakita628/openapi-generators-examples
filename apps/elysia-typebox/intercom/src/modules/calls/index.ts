import { Elysia, t } from 'elysia'
import {
  CallSchema,
  CallListSchema,
  CallTranscriptTurnSchema,
  DatetimeSchema,
  ErrorSchema,
  PagesLinkSchema,
} from '../../components/schemas'
import { CallsModel } from './model'

export const calls = new Elysia()
  .model({
    Call: CallSchema,
    CallList: CallListSchema,
    CallTranscriptTurn: CallTranscriptTurnSchema,
    Datetime: DatetimeSchema,
    Error: ErrorSchema,
    PagesLink: PagesLinkSchema,
  })
  .get('/calls', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CallsModel.listCallsQuery,
    headers: CallsModel.listCallsHeaders,
    response: { 200: 'CallList', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Calls'],
      summary: 'List all calls',
      description:
        'Retrieve a paginated list of calls.\n\nRequires the `read_conversations` OAuth scope.\n',
      operationId: 'listCalls',
    },
  })
  .get('/calls/:call_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CallsModel.showCallParams,
    headers: CallsModel.showCallHeaders,
    response: { 200: 'Call', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Calls'],
      summary: 'Get a call',
      description:
        'Retrieve a single call by id.\n\nRequires the `read_conversations` OAuth scope.\n',
      operationId: 'showCall',
    },
  })
  .get('/calls/:call_id/recording', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CallsModel.showCallRecordingParams,
    headers: CallsModel.showCallRecordingHeaders,
    response: { 302: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Calls'],
      summary: 'Get call recording by call id',
      description:
        "Redirects to a signed URL for the call's recording if it exists.\n\nRequires the `read_conversations` OAuth scope.\n",
      operationId: 'showCallRecording',
    },
  })
  .get('/calls/:call_id/transcript', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CallsModel.showCallTranscriptParams,
    headers: CallsModel.showCallTranscriptHeaders,
    response: { 200: CallsModel.showCallTranscriptResponse200, 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Calls'],
      summary: 'Get call transcript by call id',
      description:
        'Returns the transcript for the specified call as a JSON array of turns.\n\nRequires the `read_conversations` OAuth scope.\n',
      operationId: 'showCallTranscript',
    },
  })
  .post('/calls/search', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CallsModel.listCallsWithTranscriptsHeaders,
    body: CallsModel.listCallsWithTranscriptsBody,
    response: { 200: CallsModel.listCallsWithTranscriptsResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Calls'],
      summary: 'List calls with transcripts',
      description:
        'Retrieve calls by a list of conversation ids and include transcripts when available.\nA maximum of 20 `conversation_ids` can be provided. If none are provided or more than 20 are provided, a 400 error is returned.\n\nRequires the `read_conversations` OAuth scope.\n',
      operationId: 'listCallsWithTranscripts',
    },
  })
