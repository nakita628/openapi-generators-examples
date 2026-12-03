import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema } from '../components'

export const pinsListHandler = new Hono().post(
  '/pins.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      Type.Object({
        collectionId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description: 'The collection to list pins for. Omit to list home screen pins.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
