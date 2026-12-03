import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentsArchiveHandler = new Hono().post(
  '/documents.archive',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        examples: ['hDYep1TPAM'],
      }),
      reason: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 2000,
            description:
              'An optional reason for archiving the document. This is stored and returned as `deprecatedReason`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
