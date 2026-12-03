import { Elysia, t } from 'elysia'
import { QshowModel } from './model'

export const qshow = new Elysia()
  .get('/qshow', ({ query }) => { throw new Error('Not implemented') }, {
    query: QshowModel.getQshowQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Qshow'],
      description: 'Gets a details about a qshow.\n',
      operationId: 'getQshow',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .put('/qshow', ({ query }) => { throw new Error('Not implemented') }, {
    query: QshowModel.putQshowQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Qshow'],
      description: 'Create and add a new qshow to your private collection.',
      operationId: 'putQshow',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .delete('/qshow', ({ query }) => { throw new Error('Not implemented') }, {
    query: QshowModel.deleteQshowQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Qshow'],
      description: 'Delete a qshow.\n',
      operationId: 'deleteQshow',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .patch('/qshow', ({ query }) => { throw new Error('Not implemented') }, {
    query: QshowModel.patchQshowQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Qshow'],
      description: 'Update an existing qshow.',
      operationId: 'patchQshow',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/qshow/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: QshowModel.getQshowListQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Qshow'],
      description: 'Get the list of Qshows in They Said So platform.',
      operationId: 'getQshowList',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/qshow/quotes', ({ query }) => { throw new Error('Not implemented') }, {
    query: QshowModel.getQshowQuotesQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Qshow'],
      description: 'Get the quotes in a given Qshow.',
      operationId: 'getQshowQuotes',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .post('/qshow/quotes/add', ({ query }) => { throw new Error('Not implemented') }, {
    query: QshowModel.postQshowQuotesAddQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Qshow'],
      description: 'Add a quote to a given Qshow.',
      operationId: 'postQshowQuotesAdd',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .post('/qshow/quotes/remove', ({ query }) => { throw new Error('Not implemented') }, {
    query: QshowModel.postQshowQuotesRemoveQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Qshow'],
      description: 'Remove a quote to a given Qshow.',
      operationId: 'postQshowQuotesRemove',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
