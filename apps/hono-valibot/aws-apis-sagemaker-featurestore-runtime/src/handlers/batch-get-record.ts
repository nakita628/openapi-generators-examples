import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BatchGetRecordIdentifierSchema } from '../components'

export const batchGetRecordHandler = new Hono().post(
  '/BatchGetRecord',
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
      Identifiers: v.pipe(
        v.pipe(v.array(BatchGetRecordIdentifierSchema), v.minLength(1), v.maxLength(10)),
        v.description(
          'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
