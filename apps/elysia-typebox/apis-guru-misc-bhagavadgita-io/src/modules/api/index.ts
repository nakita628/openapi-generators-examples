import { Elysia, t } from 'elysia'
import { ChapterSchemaSchema, VerseSchemaSchema } from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({ ChapterSchema: ChapterSchemaSchema, VerseSchema: VerseSchemaSchema })
  .get('/api/v1/chapters', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChaptersQuery,
    response: { 200: 'ChapterSchema', 400: t.Void(), 401: t.Void(), 402: t.Void(), 500: t.Void() },
    detail: {
      tags: ['chapter'],
      summary: 'Get all the 18 Chapters of the Bhagavad Gita.',
      description: 'Get a list of all the 18 Chapters of the Bhagavad Gita.<br/>',
      operationId: 'getApiV1Chapters',
    },
  })
  .get('/api/v1/chapters/:chapter_number', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ChaptersByChapter_numberParams,
    query: ApiModel.getApiV1ChaptersByChapter_numberQuery,
    response: {
      200: 'ChapterSchema',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['chapter'],
      summary: 'Get a specific chapter from the Bhagavad Gita.',
      description: 'Get information about a specific chapter from the Bhagavad Gita.<br/>',
      operationId: 'getApiV1ChaptersByChapter_number',
    },
  })
  .get('/api/v1/chapters/:chapter_number/verses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ChaptersByChapter_numberVersesParams,
    query: ApiModel.getApiV1ChaptersByChapter_numberVersesQuery,
    response: {
      200: 'VerseSchema',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['verse'],
      summary: 'Get all the Verses from a Chapter.',
      description: 'Get a list of all Verses from a particular Chapter.<br/>',
      operationId: 'getApiV1ChaptersByChapter_numberVerses',
    },
  })
  .get('/api/v1/chapters/:chapter_number/verses/:verse_number', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ChaptersByChapter_numberVersesByVerse_numberParams,
    query: ApiModel.getApiV1ChaptersByChapter_numberVersesByVerse_numberQuery,
    response: {
      200: 'VerseSchema',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['verse'],
      summary: 'Get a particular verse from a chapter.',
      description: 'Get a specific verse from a specific chapter.<br/>',
      operationId: 'getApiV1ChaptersByChapter_numberVersesByVerse_number',
    },
  })
  .get('/api/v1/verses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1VersesQuery,
    response: { 200: 'VerseSchema', 400: t.Void(), 401: t.Void(), 402: t.Void(), 500: t.Void() },
    detail: {
      tags: ['verse'],
      summary: 'Get all the Verses.',
      description: 'Get a list of all Verses.<br/>',
      operationId: 'getApiV1Verses',
    },
  })
