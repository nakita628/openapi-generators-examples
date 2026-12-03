import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BatchPermissionsRequestEntrySchema } from '../components'

export const batchRevokePermissionsHandler = new Hono().post(
  '/BatchRevokePermissions',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      CatalogId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ),
      Entries: v.pipe(
        v.array(BatchPermissionsRequestEntrySchema),
        v.description(
          'A list of up to 20 entries for resource permissions to be revoked by batch operation to the principal.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
