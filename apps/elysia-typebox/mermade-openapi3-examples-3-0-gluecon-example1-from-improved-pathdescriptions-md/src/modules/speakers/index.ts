import { Elysia, t } from 'elysia'
import { SpeakersModel } from './model'

export const speakers = new Elysia()
  .get('/speakers', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: [], operationId: 'getSpeakers' },
  })
  .post('/speakers', () => { throw new Error('Not implemented') }, {
    response: { 201: t.Void() },
    detail: {
      tags: [],
      description: 'Use a `application/x-www-urlencoded-form` to send speaker related information',
      operationId: 'postSpeakers',
    },
  })
  .delete('/speakers', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: [], operationId: 'deleteSpeakers' },
  })
