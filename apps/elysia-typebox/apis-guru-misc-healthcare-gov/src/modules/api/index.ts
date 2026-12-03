import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/articles:mediaTypeExtension', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiArticlesByMediaTypeExtensionParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Returns pages content.',
      operationId: 'getApiArticlesByMediaTypeExtension',
    },
  })
  .get('/api/blog:mediaTypeExtension', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBlogByMediaTypeExtensionParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Returns pages content.',
      operationId: 'getApiBlogByMediaTypeExtension',
    },
  })
  .get('/api/glossary:mediaTypeExtension', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiGlossaryByMediaTypeExtensionParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Returns pages content.',
      operationId: 'getApiGlossaryByMediaTypeExtension',
    },
  })
  .get('/api/questions:mediaTypeExtension', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiQuestionsByMediaTypeExtensionParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Returns pages content.',
      operationId: 'getApiQuestionsByMediaTypeExtension',
    },
  })
  .get('/api/states:mediaTypeExtension', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiStatesByMediaTypeExtensionParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Returns pages content.',
      operationId: 'getApiStatesByMediaTypeExtension',
    },
  })
  .get('/api/topics:mediaTypeExtension', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiTopicsByMediaTypeExtensionParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Returns pages content.',
      operationId: 'getApiTopicsByMediaTypeExtension',
    },
  })
