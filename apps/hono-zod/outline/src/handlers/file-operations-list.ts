import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema, SortingSchema } from '../components'

export const fileOperationsListHandler = new Hono().post(
  '/fileOperations.list',
  sValidator(
    'json',
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        type: z
          .enum(['export', 'import'])
          .meta({ description: 'The type of fileOperation', examples: ['export'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
