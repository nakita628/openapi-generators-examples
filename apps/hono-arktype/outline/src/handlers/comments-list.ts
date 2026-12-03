import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema, SortingSchema } from '../components'

export const commentsListHandler = new Hono().post(
  '/comments.list',
  sValidator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'documentId?': type('string.uuid').describe('Filter to a specific document'),
        'collectionId?': type('string.uuid').describe('Filter to a specific collection'),
        'includeAnchorText?': type('boolean').describe(
          'Include the document text that the comment is anchored to, if any, in the response.',
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
