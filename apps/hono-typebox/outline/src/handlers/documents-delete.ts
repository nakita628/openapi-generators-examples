import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentsDeleteHandler = new Hono().post(
  '/documents.delete',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        examples: ['hDYep1TPAM'],
      }),
      permanent: Type.Optional(
        Type.Boolean({
          description:
            'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
          examples: [false],
        }),
      ),
      reason: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 2000,
            description:
              'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
