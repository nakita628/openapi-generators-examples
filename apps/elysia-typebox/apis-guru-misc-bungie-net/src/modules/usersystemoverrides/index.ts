import { Elysia, t } from 'elysia'
import { UsersystemoverridesModel } from './model'

export const usersystemoverrides = new Elysia().get('/UserSystemOverrides', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: [''],
    description:
      'Get the user-specific system overrides that should be respected alongside common systems.',
    operationId: '.GetUserSystemOverrides',
  },
})
