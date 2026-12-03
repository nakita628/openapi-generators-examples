import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PaginationSchema } from '../components'

export const documentsViewedHandler = new Hono().post(
  '/documents.viewed',
  sValidator(
    'json',
    v.intersect([
      PaginationSchema,
      v.object({
        sort: v.pipe(
          v.optional(v.picklist(['updatedAt', 'createdAt']), 'updatedAt'),
          v.description(
            'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
          ),
        ),
        direction: v.pipe(
          v.optional(v.picklist(['ASC', 'DESC']), 'DESC'),
          v.metadata({ examples: ['DESC'] }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
