import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema, SortingSchema, DocumentFilterSchema } from '../components'

export const documentsListHandler = new Hono().post(
  '/documents.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      SortingSchema,
      Type.Object({
        filters: Type.Optional(
          Type.Array(DocumentFilterSchema, {
            description:
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `parentDocumentId` or `statusFilter` parameters.',
          }),
        ),
        collectionId: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'Optionally filter to a specific collection. Deprecated – prefer the `filters` parameter.',
            deprecated: true,
          }),
        ),
        userId: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'Optionally filter to documents created by a specific user. Deprecated – prefer the `filters` parameter.',
            deprecated: true,
          }),
        ),
        backlinkDocumentId: Type.Optional(Type.String({ format: 'uuid' })),
        parentDocumentId: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'Optionally filter to child documents of a specific parent. Deprecated – prefer the `filters` parameter.',
            deprecated: true,
          }),
        ),
        statusFilter: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('draft'),
              Type.Literal('archived'),
              Type.Literal('published'),
            ]),
            {
              description:
                'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            },
          ),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
