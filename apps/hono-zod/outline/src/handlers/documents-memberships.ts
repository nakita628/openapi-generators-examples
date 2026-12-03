import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PermissionSchema } from '../components'

export const documentsMembershipsHandler = new Hono().post(
  '/documents.memberships',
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
      query: z
        .string()
        .meta({ description: 'If set, will filter the results by user name' })
        .exactOptional(),
      permission: PermissionSchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
