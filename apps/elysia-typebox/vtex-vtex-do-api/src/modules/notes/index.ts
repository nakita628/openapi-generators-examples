import { Elysia } from 'elysia'
import { NotesModel } from './model'

export const notes = new Elysia()
  .get('/notes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NotesModel.GetNotesbyorderIdQuery,
    headers: NotesModel.GetNotesbyorderIdHeaders,
    response: { 200: NotesModel.GetNotesbyorderIdResponse200 },
    detail: {
      tags: ['Note'],
      summary: 'Get Notes by orderId',
      description: 'Retrieves notes related to a specific `orderId`.',
      operationId: 'GetNotesbyorderId',
    },
  })
  .post('/notes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: NotesModel.NewNoteHeaders,
    body: NotesModel.NewNoteBody,
    response: { 200: NotesModel.NewNoteResponse200 },
    detail: {
      tags: ['Note'],
      summary: 'Create Note',
      description:
        "This endpoint creates a new note in VTEX DO. Be aware of the following limitations:\r\n\n\r- The maximum number of notes for an order is 30.\r\n\n\r- The maximum number of characters in a note's description is 2000.",
      operationId: 'NewNote',
    },
  })
  .get('/notes/:noteId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NotesModel.GetNoteParams,
    query: NotesModel.GetNoteQuery,
    headers: NotesModel.GetNoteHeaders,
    response: { 200: NotesModel.GetNoteResponse200 },
    detail: {
      tags: ['Note'],
      summary: 'Retrieve Note',
      description: 'Retrieves a given note in VTEX DO, filtering by `noteId`.',
      operationId: 'GetNote',
    },
  })
