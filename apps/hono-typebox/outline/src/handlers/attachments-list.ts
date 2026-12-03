import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema, SortingSchema } from '../components'

export const attachmentsListHandler = new Hono().post(
  '/attachments.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      SortingSchema,
      Type.Object({
        documentId: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Filter to attachments associated with this document.',
          }),
        ),
        userId: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Filter to attachments uploaded by this user.',
          }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
