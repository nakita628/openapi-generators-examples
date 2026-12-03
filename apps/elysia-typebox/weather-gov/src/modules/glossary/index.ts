import { Elysia, t } from 'elysia'
import { GlossaryModel } from './model'

export const glossary = new Elysia().get('/glossary', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), default: t.Void() },
  detail: { tags: [], description: 'Returns glossary terms', operationId: 'glossary' },
})
