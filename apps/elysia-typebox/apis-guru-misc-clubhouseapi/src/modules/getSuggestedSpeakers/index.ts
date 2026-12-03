import { Elysia, t } from 'elysia'
import { GetSuggestedSpeakersModel } from './model'

export const getSuggestedSpeakers = new Elysia().post('/get_suggested_speakers', ({ body }) => { throw new Error('Not implemented') }, {
  body: GetSuggestedSpeakersModel.postGet_suggested_speakersBody,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: 'gets suggested users when you start a private room',
    operationId: 'postGet_suggested_speakers',
  },
})
