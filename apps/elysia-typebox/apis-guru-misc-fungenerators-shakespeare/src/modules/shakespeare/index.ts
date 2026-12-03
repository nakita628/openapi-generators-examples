import { Elysia, t } from 'elysia'
import { ShakespeareModel } from './model'

export const shakespeare = new Elysia()
  .get('/shakespeare/generate/insult', ({ query }) => { throw new Error('Not implemented') }, {
    query: ShakespeareModel.getShakespeareGenerateInsultQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Generation'],
      description: 'Generate random Shakespeare style insults.',
      operationId: 'getShakespeareGenerateInsult',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/shakespeare/generate/lorem-ipsum', ({ query }) => { throw new Error('Not implemented') }, {
    query: ShakespeareModel.getShakespeareGenerateLoremIpsumQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Generation'],
      description: 'Generate Shakespeare lorem ipsum.',
      operationId: 'getShakespeareGenerateLoremIpsum',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/shakespeare/generate/name', ({ query }) => { throw new Error('Not implemented') }, {
    query: ShakespeareModel.getShakespeareGenerateNameQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Generation'],
      description: 'Generate random Shakespearen names.',
      operationId: 'getShakespeareGenerateName',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/shakespeare/quote', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Works'],
      description: 'Get a random Shakespeare quote.',
      operationId: 'getShakespeareQuote',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/shakespeare/translate', ({ query }) => { throw new Error('Not implemented') }, {
    query: ShakespeareModel.getShakespeareTranslateQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Translation'],
      description: 'Translate from English to Shakespeare English.',
      operationId: 'getShakespeareTranslate',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
