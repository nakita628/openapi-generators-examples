import { Elysia, t } from 'elysia'
import { PirateModel } from './model'

export const pirate = new Elysia()
  .get('/pirate/generate/insult', ({ query }) => { throw new Error('Not implemented') }, {
    query: PirateModel.getPirateGenerateInsultQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Generation'],
      description: 'Generate random pirate insults.',
      operationId: 'getPirateGenerateInsult',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/pirate/generate/lorem-ipsum', ({ query }) => { throw new Error('Not implemented') }, {
    query: PirateModel.getPirateGenerateLoremIpsumQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Generation'],
      description: 'Generate pirate lorem ipsum.',
      operationId: 'getPirateGenerateLoremIpsum',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/pirate/generate/name', ({ query }) => { throw new Error('Not implemented') }, {
    query: PirateModel.getPirateGenerateNameQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Generation'],
      description: 'Generate random pirate names.',
      operationId: 'getPirateGenerateName',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/pirate/translate', ({ query }) => { throw new Error('Not implemented') }, {
    query: PirateModel.getPirateTranslateQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Translation'],
      description: 'Translate from English to pirate.',
      operationId: 'getPirateTranslate',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
