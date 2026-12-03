import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema, SortingSchema } from '../components'

export const eventsListHandler = new Hono().post(
  '/events.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      SortingSchema,
      Type.Object({
        name: Type.Optional(
          Type.String({
            description:
              'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
          }),
        ),
        actorId: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Filter to events performed by the selected user',
          }),
        ),
        documentId: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Filter to events performed in the selected document',
          }),
        ),
        collectionId: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Filter to events performed in the selected collection',
          }),
        ),
        auditLog: Type.Optional(
          Type.Boolean({
            description:
              'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
          }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
