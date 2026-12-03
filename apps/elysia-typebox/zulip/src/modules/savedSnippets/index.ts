import { Elysia } from 'elysia'
import {
  CodedErrorSchema,
  CodedErrorBaseSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
  SavedSnippetSchema,
} from '../../components/schemas'
import { SavedSnippetsModel } from './model'

export const savedSnippets = new Elysia()
  .model({
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
    SavedSnippet: SavedSnippetSchema,
  })
  .get('/saved_snippets', () => { throw new Error('Not implemented') }, {
    response: { 200: SavedSnippetsModel.getSavedSnippetsResponse200 },
    detail: {
      tags: ['drafts'],
      summary: 'Get all saved snippets',
      description:
        'Fetch all the saved snippets for the current user.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
      operationId: 'get-saved-snippets',
    },
  })
  .post('/saved_snippets', ({ body }) => { throw new Error('Not implemented') }, {
    body: SavedSnippetsModel.createSavedSnippetBody,
    response: {
      200: SavedSnippetsModel.createSavedSnippetResponse200,
      400: SavedSnippetsModel.createSavedSnippetResponse400,
    },
    detail: {
      tags: ['drafts'],
      summary: 'Create a saved snippet',
      description:
        'Create a new saved snippet for the current user.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
      operationId: 'create-saved-snippet',
    },
  })
  .delete('/saved_snippets/:saved_snippet_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SavedSnippetsModel.deleteSavedSnippetParams,
    response: { 200: 'JsonSuccess', 404: SavedSnippetsModel.deleteSavedSnippetResponse404 },
    detail: {
      tags: ['drafts'],
      summary: 'Delete a saved snippet',
      description:
        'Delete a saved snippet.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
      operationId: 'delete-saved-snippet',
    },
  })
  .patch('/saved_snippets/:saved_snippet_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SavedSnippetsModel.editSavedSnippetParams,
    body: SavedSnippetsModel.editSavedSnippetBody,
    response: { 200: 'JsonSuccess', 404: SavedSnippetsModel.editSavedSnippetResponse404 },
    detail: {
      tags: ['drafts'],
      summary: 'Edit a saved snippet',
      description:
        'Edit a saved snippet for the current user.\n\n**Changes**: New in Zulip 10.0 (feature level 368).\n',
      operationId: 'edit-saved-snippet',
    },
  })
