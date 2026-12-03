import { Elysia, t } from 'elysia'
import { ContactSuggestionsModel } from './model'

export const contactSuggestions = new Elysia().get('/contact-suggestions', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Contact Suggestions'],
    summary: 'List Contact Suggestions',
    operationId: 'List Contact Suggestions',
  },
})
