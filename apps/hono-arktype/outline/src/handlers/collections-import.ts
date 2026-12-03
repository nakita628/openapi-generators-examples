import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PermissionSchema } from '../components'

export const collectionsImportHandler = new Hono().post(
  '/collections.import',
  sValidator(
    'json',
    type({
      attachmentId: type('string.uuid').describe(
        'Identifier for the attachment that contains the file to import.',
      ),
      'format?': type("'outline-markdown' | 'json'").describe(
        'The format of the file being imported.',
      ),
      'permission?': PermissionSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
