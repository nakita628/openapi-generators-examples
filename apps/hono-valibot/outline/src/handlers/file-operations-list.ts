import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PaginationSchema, SortingSchema } from '../components'

export const fileOperationsListHandler = new Hono().post(
  '/fileOperations.list',
  sValidator(
    'json',
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.object({
        type: v.pipe(
          v.picklist(['export', 'import']),
          v.description('The type of fileOperation'),
          v.metadata({ examples: ['export'] }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
