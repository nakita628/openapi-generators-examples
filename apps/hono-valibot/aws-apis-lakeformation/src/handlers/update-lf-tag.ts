import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LFTagValueSchema } from '../components'

export const updateLfTagHandler = new Hono().post(
  '/UpdateLFTag',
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
      TagKey: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('The key-name for the LF-tag for which to add or delete values.'),
      ),
      TagValuesToDelete: v.optional(
        v.pipe(
          v.pipe(v.array(LFTagValueSchema), v.minLength(1), v.maxLength(50)),
          v.description('A list of LF-tag values to delete from the LF-tag.'),
        ),
      ),
      TagValuesToAdd: v.optional(
        v.pipe(
          v.pipe(v.array(LFTagValueSchema), v.minLength(1), v.maxLength(50)),
          v.description('A list of LF-tag values to add from the LF-tag.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
