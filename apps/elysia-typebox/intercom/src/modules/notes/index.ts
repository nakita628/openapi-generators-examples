import { Elysia } from 'elysia'
import {
  AdminSchema,
  DeletedNoteObjectSchema,
  ErrorSchema,
  NoteSchema,
  TeamPriorityLevelSchema,
} from '../../components/schemas'
import { NotesModel } from './model'

export const notes = new Elysia()
  .model({
    Admin: AdminSchema,
    DeletedNoteObject: DeletedNoteObjectSchema,
    Error: ErrorSchema,
    Note: NoteSchema,
    TeamPriorityLevel: TeamPriorityLevelSchema,
  })
  .get('/notes/:note_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotesModel.retrieveNoteParams,
    headers: NotesModel.retrieveNoteHeaders,
    response: { 200: 'Note', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Notes'],
      summary: 'Retrieve a note',
      description: 'You can fetch the details of a single note.',
      operationId: 'retrieveNote',
    },
  })
  .delete('/notes/:note_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotesModel.deleteNoteParams,
    headers: NotesModel.deleteNoteHeaders,
    response: { 200: 'DeletedNoteObject', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Notes'],
      summary: 'Delete a note',
      description:
        'You can delete a single contact or company note. Notes of other kinds cannot be deleted through the API.\n\nRequires the `write_users_companies` OAuth scope.\n',
      operationId: 'deleteNote',
    },
  })
