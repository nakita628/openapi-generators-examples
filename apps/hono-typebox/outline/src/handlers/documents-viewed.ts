import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema } from '../components'

export const documentsViewedHandler = new Hono().post(
  '/documents.viewed',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      Type.Object({
        sort: Type.Optional(
          Type.Union([Type.Literal('updatedAt'), Type.Literal('createdAt')], {
            description:
              'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
            default: 'updatedAt',
          }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
            examples: ['DESC'],
            default: 'DESC',
          }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
