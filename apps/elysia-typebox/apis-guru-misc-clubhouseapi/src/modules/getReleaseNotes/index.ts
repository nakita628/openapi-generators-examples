import { Elysia, t } from 'elysia'
import { GetReleaseNotesModel } from './model'

export const getReleaseNotes = new Elysia().post('/get_release_notes', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'gets release notes.', operationId: 'postGet_release_notes' },
})
