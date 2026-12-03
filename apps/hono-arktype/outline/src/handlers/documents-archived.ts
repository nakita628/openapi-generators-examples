import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema, SortingSchema } from '../components'

export const documentsArchivedHandler = new Hono().post(
  '/documents.archived',
  sValidator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'collectionId?': type('string.uuid').describe('Optionally filter to a specific collection'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
