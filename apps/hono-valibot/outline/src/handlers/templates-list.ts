import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PaginationSchema, SortingSchema } from '../components'

export const templatesListHandler = new Hono().post(
  '/templates.list',
  sValidator(
    'json',
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.partial(
        v.object({
          collectionId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Optionally filter to a specific collection'),
          ),
          query: v.pipe(v.string(), v.description('Search query to filter templates by title')),
        }),
      ),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
