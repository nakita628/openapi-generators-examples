import { Elysia, t } from 'elysia'
import { SubmissionsModel } from './model'

export const submissions = new Elysia().get('/submissions/options', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['submissions'],
    description: 'Options required for submitting activity report forms',
    operationId: 'submissions_options_list',
  },
})
