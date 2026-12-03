import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentsDeleteHandler = new Hono().post(
  '/documents.delete',
  sValidator(
    'json',
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          examples: ['hDYep1TPAM'],
        }),
      permanent: z
        .boolean()
        .meta({
          description:
            'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
          examples: [false],
        })
        .exactOptional(),
      reason: z
        .string()
        .max(2000)
        .nullable()
        .meta({
          description:
            'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
