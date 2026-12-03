import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  FolderReferenceSchema,
  NotesConvertRequestBodySchema,
  NotesConvertResponseSchema,
} from '../../components/schemas'
import { NotesModel } from './model'

export const notes = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    FolderReference: FolderReferenceSchema,
    NotesConvertRequestBody: NotesConvertRequestBodySchema,
    NotesConvertResponse: NotesConvertResponseSchema,
  })
  .post('/notes/convert', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: NotesModel.postNotesConvertV20260Headers,
    body: 'NotesConvertRequestBody',
    response: {
      201: 'NotesConvertResponse',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      413: 'ClientError',
      422: 'ClientError',
      500: 'ClientError',
      501: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Convert to Box Note'],
      summary: 'Convert content to Box Note',
      description:
        'Creates a Box Note (`.boxnote` file) from supported source content. See the `content_format` field for supported formats.',
      operationId: 'post_notes_convert_v2026.0',
    },
  })
