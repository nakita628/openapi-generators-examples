import { Elysia, t } from 'elysia'
import { FactModel } from './model'

export const fact = new Elysia()
  .get('/fact', ({ query }) => { throw new Error('Not implemented') }, {
    query: FactModel.getFactQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Random Facts', 'Private Facts'],
      description: 'Get a Fact belonging to the id.',
      operationId: 'getFact',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .put('/fact', ({ query }) => { throw new Error('Not implemented') }, {
    query: FactModel.putFactQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Private Facts'],
      description: 'Add a Fact entry to the database (private collection).',
      operationId: 'putFact',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .delete('/fact', ({ query }) => { throw new Error('Not implemented') }, {
    query: FactModel.deleteFactQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Private Facts'],
      description: 'Delete a Fact entry identified by the id.',
      operationId: 'deleteFact',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/fact/categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: FactModel.getFactCategoriesQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Random Facts'],
      description: 'Get a random Fact.',
      operationId: 'getFactCategories',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/fact/fod', ({ query }) => { throw new Error('Not implemented') }, {
    query: FactModel.getFactFodQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Fact of the day'],
      description: 'Get fact of the day for the given category.',
      operationId: 'getFactFod',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/fact/fod/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Fact of the day'],
      description: 'Get the list of supported fact of the day categories.',
      operationId: 'getFactFodCategories',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/fact/numbers', ({ query }) => { throw new Error('Not implemented') }, {
    query: FactModel.getFactNumbersQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Number Facts'],
      description: 'Get a random fact about a number',
      operationId: 'getFactNumbers',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/fact/onthisday/born', ({ query }) => { throw new Error('Not implemented') }, {
    query: FactModel.getFactOnthisdayBornQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['On this day'],
      description:
        'Returns a random ( famous/ relatively famous ) person born on a given day and month',
      operationId: 'getFactOnthisdayBorn',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/fact/onthisday/died', ({ query }) => { throw new Error('Not implemented') }, {
    query: FactModel.getFactOnthisdayDiedQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['On this day'],
      description:
        'Returns a random ( famous/ relatively famous ) person died on a given day and month',
      operationId: 'getFactOnthisdayDied',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/fact/onthisday/event', ({ query }) => { throw new Error('Not implemented') }, {
    query: FactModel.getFactOnthisdayEventQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['On this day'],
      description:
        'Returns a random ( famous/ relatively famous ) historic event on a given day and month',
      operationId: 'getFactOnthisdayEvent',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/fact/random', ({ query }) => { throw new Error('Not implemented') }, {
    query: FactModel.getFactRandomQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Random Facts'],
      description: 'Get a random Fact for a given category(optional) and subcategory(optional).',
      operationId: 'getFactRandom',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/fact/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: FactModel.getFactSearchQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Random Facts'],
      description:
        'Search for random Fact which has the text in the query, for a given category(optional) and subcategory(optional).',
      operationId: 'getFactSearch',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
