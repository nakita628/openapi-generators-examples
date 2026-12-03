import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PermissionSchema } from '../components'

export const documentsMembershipsHandler = new Hono().post(
  '/documents.memberships',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          jsonSchemaExamples: ['hDYep1TPAM'],
        }),
        query: Schema.optionalKey(
          Schema.String.annotate({ description: 'If set, will filter the results by user name' }),
        ),
        permission: Schema.optionalKey(PermissionSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
