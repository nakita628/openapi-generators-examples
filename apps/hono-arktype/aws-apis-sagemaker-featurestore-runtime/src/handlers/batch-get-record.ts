import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BatchGetRecordIdentifierSchema } from '../components'

export const batchGetRecordHandler = new Hono().post(
  '/BatchGetRecord',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      Identifiers: type(type(BatchGetRecordIdentifierSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
