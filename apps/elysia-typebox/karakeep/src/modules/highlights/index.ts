import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  HighlightSchema,
  HighlightWithBookmarkSchema,
  PaginatedHighlightsSchema,
} from '../../components/schemas'
import { HighlightsModel } from './model'

export const highlights = new Elysia()
  .model({
    Error: ErrorSchema,
    Highlight: HighlightSchema,
    HighlightWithBookmark: HighlightWithBookmarkSchema,
    PaginatedHighlights: PaginatedHighlightsSchema,
  })
  .get('/highlights', ({ query }) => { throw new Error('Not implemented') }, {
    query: HighlightsModel.listHighlightsQuery,
    response: { 200: 'PaginatedHighlights', 401: t.Void() },
    detail: {
      tags: ['Highlights'],
      summary: 'Get all highlights',
      description:
        'Retrieve a paginated list of all highlights across all bookmarks for the authenticated user.',
      operationId: 'listHighlights',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/highlights', ({ body }) => { throw new Error('Not implemented') }, {
    body: HighlightsModel.createHighlightBody,
    response: { 201: 'Highlight', 400: 'Error', 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Highlights'],
      summary: 'Create a new highlight',
      description:
        "Create a new text highlight on a bookmark. Highlights are defined by character offsets within the bookmark's content and support color coding.",
      operationId: 'createHighlight',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/highlights/:highlightId', ({ params }) => { throw new Error('Not implemented') }, {
    params: HighlightsModel.getHighlightParams,
    response: { 200: 'Highlight', 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Highlights'],
      summary: 'Get a single highlight',
      description: 'Retrieve a single highlight by its ID.',
      operationId: 'getHighlight',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/highlights/:highlightId', ({ params }) => { throw new Error('Not implemented') }, {
    params: HighlightsModel.deleteHighlightParams,
    response: { 200: 'Highlight', 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Highlights'],
      summary: 'Delete a highlight',
      description: 'Delete a highlight by its ID.',
      operationId: 'deleteHighlight',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/highlights/:highlightId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: HighlightsModel.updateHighlightParams,
    body: HighlightsModel.updateHighlightBody,
    response: { 200: 'Highlight', 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Highlights'],
      summary: 'Update a highlight',
      description: 'Partially update a highlight. Supports changing the color or note.',
      operationId: 'updateHighlight',
      security: [{ bearerAuth: [] }],
    },
  })
