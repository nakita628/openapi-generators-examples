import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PermissionSchema } from '../components'

export const collectionsImportHandler = new Hono().post(
  '/collections.import',
  tbValidator(
    'json',
    Type.Object({
      attachmentId: Type.String({
        format: 'uuid',
        description: 'Identifier for the attachment that contains the file to import.',
      }),
      format: Type.Optional(
        Type.Union([Type.Literal('outline-markdown'), Type.Literal('json')], {
          description: 'The format of the file being imported.',
          default: 'outline-markdown',
        }),
      ),
      permission: Type.Optional(PermissionSchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
