import { Elysia, t } from 'elysia'
import { RiddleModel } from './model'

export const riddle = new Elysia()
  .get('/riddle', ({ query }) => { throw new Error('Not implemented') }, {
    query: RiddleModel.getRiddleQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Private Riddles'],
      description:
        'Get a Riddle entry for a given id. Retrieves a riddle question and answer based on the id.',
      operationId: 'getRiddle',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .put('/riddle', ({ query }) => { throw new Error('Not implemented') }, {
    query: RiddleModel.putRiddleQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Private Riddles'],
      description: 'Create a random Riddle entry.',
      operationId: 'putRiddle',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .post('/riddle', ({ query }) => { throw new Error('Not implemented') }, {
    query: RiddleModel.postRiddleQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Private Riddles'],
      description:
        "Create a random Riddle entry. Same as 'PUT' but can be used when some of the client libraries don't support 'PUT'.",
      operationId: 'postRiddle',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .delete('/riddle', ({ query }) => { throw new Error('Not implemented') }, {
    query: RiddleModel.deleteRiddleQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Private Riddles'],
      description: 'Create a random Riddle entry.',
      operationId: 'deleteRiddle',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/riddle/random', ({ query }) => { throw new Error('Not implemented') }, {
    query: RiddleModel.getRiddleRandomQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Random Riddle'],
      description: 'Get a random riddle for a given category(optional)',
      operationId: 'getRiddleRandom',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/riddle/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RiddleModel.getRiddleSearchQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Random Riddle'],
      description:
        'Search for random riddle which has the text in the query, for a given category(optional).',
      operationId: 'getRiddleSearch',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
