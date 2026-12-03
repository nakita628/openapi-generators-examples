import { Elysia, t } from 'elysia'
import {
  DailyCongressionalRecord2Schema,
  DailyCongressionalRecordArticlesSchema,
  DailyCongressionalRecordIssueSchema,
  ArticleSchema,
  DailyCongressionalRecordSchema,
  FullIssueSchema,
  SectionArticleSchema,
} from '../../components/schemas'
import { DailyCongressionalRecordModel } from './model'

export const dailyCongressionalRecord = new Elysia()
  .model({
    DailyCongressionalRecord2: DailyCongressionalRecord2Schema,
    DailyCongressionalRecordArticles: DailyCongressionalRecordArticlesSchema,
    DailyCongressionalRecordIssue: DailyCongressionalRecordIssueSchema,
    Article: ArticleSchema,
    DailyCongressionalRecord: DailyCongressionalRecordSchema,
    FullIssue: FullIssueSchema,
    SectionArticle: SectionArticleSchema,
  })
  .get('/daily-congressional-record', ({ query }) => { throw new Error('Not implemented') }, {
    query: DailyCongressionalRecordModel.getDailyCongressionalRecordsQuery,
    response: { 200: 'DailyCongressionalRecord2', 400: t.Void() },
    detail: {
      tags: ['daily-congressional-record'],
      summary: 'Returns a list of daily congressional record issues sorted by most recent.',
      description: 'Returns a list of daily congressional record issues sorted by most recent.',
      operationId: 'getDailyCongressionalRecords',
    },
  })
  .get('/daily-congressional-record/:volumeNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DailyCongressionalRecordModel.getDailyCongressionalRecordsByVolumeNumberParams,
    query: DailyCongressionalRecordModel.getDailyCongressionalRecordsByVolumeNumberQuery,
    response: { 200: 'DailyCongressionalRecord2', 400: t.Void() },
    detail: {
      tags: ['daily-congressional-record'],
      summary:
        'Returns a list of daily Congressional Records filtered by the specified volume number.',
      description:
        'Returns a list of daily Congressional Records filtered by the specified volume number.',
      operationId: 'getDailyCongressionalRecordsByVolumeNumber',
    },
  })
  .get('/daily-congressional-record/:volumeNumber/:issueNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DailyCongressionalRecordModel.getDailyCongressionalRecordIssueParams,
    query: DailyCongressionalRecordModel.getDailyCongressionalRecordIssueQuery,
    response: { 200: 'DailyCongressionalRecordIssue', 400: t.Void() },
    detail: {
      tags: ['daily-congressional-record'],
      summary:
        'Returns a list of daily Congressional Records filtered by the specified volume number and specified issue number.',
      description:
        'Returns a list of daily Congressional Records filtered by the specified volume number and specified issue number.',
      operationId: 'getDailyCongressionalRecordIssue',
    },
  })
  .get(
    '/daily-congressional-record/:volumeNumber/:issueNumber/articles',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DailyCongressionalRecordModel.getDailyCongressionalRecordIssueArticlesParams,
      query: DailyCongressionalRecordModel.getDailyCongressionalRecordIssueArticlesQuery,
      response: { 200: 'DailyCongressionalRecordArticles', 400: t.Void() },
      detail: {
        tags: ['daily-congressional-record'],
        summary:
          'Returns a list of daily Congressional Record articles filtered by the specified volume number and specified issue number.',
        description:
          'Returns a list of daily Congressional Record articles filtered by the specified volume number and specified issue number.',
        operationId: 'getDailyCongressionalRecordIssueArticles',
      },
    },
  )
