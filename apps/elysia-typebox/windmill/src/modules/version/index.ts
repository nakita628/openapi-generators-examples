import { Elysia, t } from 'elysia'
import { VersionModel } from './model'

export const version = new Elysia().get('/version', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['settings'],
    summary: 'get backend version',
    description:
      'The edition and version (e.g. `EE v1.893.0`) for an authenticated caller. Without\ncredentials it answers 200 with the edition alone (`EE` or `CE`), so it stays usable as a\nliveness probe.\n',
    operationId: 'backendVersion',
  },
})
