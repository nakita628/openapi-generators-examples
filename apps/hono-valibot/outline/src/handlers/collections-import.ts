import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PermissionSchema } from '../components'

export const collectionsImportHandler = new Hono().post(
  '/collections.import',
  sValidator(
    'json',
    v.object({
      attachmentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the attachment that contains the file to import.'),
      ),
      format: v.pipe(
        v.optional(v.picklist(['outline-markdown', 'json']), 'outline-markdown'),
        v.description('The format of the file being imported.'),
      ),
      permission: v.optional(PermissionSchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
