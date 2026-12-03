import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema } from '../components'

export const pinsListHandler = new Hono().post(
  '/pins.list',
  sValidator(
    'json',
    type(PaginationSchema).and(
      type({
        'collectionId?': type('string.uuid | null').describe(
          'The collection to list pins for. Omit to list home screen pins.',
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
