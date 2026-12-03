import { Elysia, t } from 'elysia'
import {
  BoundCongressionalRecord2Schema,
  BoundCongressionalRecordSchema,
} from '../../components/schemas'
import { BoundCongressionalRecordModel } from './model'

export const boundCongressionalRecord = new Elysia()
  .model({
    BoundCongressionalRecord2: BoundCongressionalRecord2Schema,
    BoundCongressionalRecord: BoundCongressionalRecordSchema,
  })
  .get('/bound-congressional-record', ({ query }) => { throw new Error('Not implemented') }, {
    query: BoundCongressionalRecordModel.getBoundCongressionalRecordsQuery,
    response: { 200: 'BoundCongressionalRecord2', 400: t.Void() },
    detail: {
      tags: ['bound-congressional-record'],
      summary: 'Returns a list of bound congressional records issues sorted by most recent.',
      description: 'Returns a list of bound congressional record issues sorted by most recent.',
      operationId: 'getBoundCongressionalRecords',
    },
  })
  .get('/bound-congressional-record/:year', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoundCongressionalRecordModel.getBoundCongressionalRecordsByYearParams,
    query: BoundCongressionalRecordModel.getBoundCongressionalRecordsByYearQuery,
    response: { 200: 'BoundCongressionalRecord2', 400: t.Void() },
    detail: {
      tags: ['bound-congressional-record'],
      summary: 'Returns a list of bound congressional records issues sorted by most recent.',
      description: 'Returns a list of bound congressional record issues sorted by most recent.',
      operationId: 'getBoundCongressionalRecordsByYear',
    },
  })
  .get('/bound-congressional-record/:year/:month', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoundCongressionalRecordModel.getBoundCongressionalRecordsByYearAndMonthParams,
    query: BoundCongressionalRecordModel.getBoundCongressionalRecordsByYearAndMonthQuery,
    response: { 200: 'BoundCongressionalRecord2', 400: t.Void() },
    detail: {
      tags: ['bound-congressional-record'],
      summary: 'Returns a list of bound congressional records issues sorted by most recent.',
      description: 'Returns a list of bound congressional record issues sorted by most recent.',
      operationId: 'getBoundCongressionalRecordsByYearAndMonth',
    },
  })
  .get('/bound-congressional-record/:year/:month/:day', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoundCongressionalRecordModel.getBoundCongressionalRecordsByYearMonthAndDayParams,
    query: BoundCongressionalRecordModel.getBoundCongressionalRecordsByYearMonthAndDayQuery,
    response: { 200: 'BoundCongressionalRecord2', 400: t.Void() },
    detail: {
      tags: ['bound-congressional-record'],
      summary: 'Returns a list of bound congressional records issues sorted by most recent.',
      description: 'Returns a list of bound congressional record issues sorted by most recent.',
      operationId: 'getBoundCongressionalRecordsByYearMonthAndDay',
    },
  })
