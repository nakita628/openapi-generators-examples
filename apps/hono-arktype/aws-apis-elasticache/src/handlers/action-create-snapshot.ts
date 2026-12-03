import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TagSchema } from '../components'

export const actionCreateSnapshotHandler = new Hono()
  .get(
    '/#Action=CreateSnapshot',
    sValidator(
      'query',
      type({
        'ReplicationGroupId?': 'string',
        'CacheClusterId?': 'string',
        SnapshotName: 'string',
        'KmsKeyId?': 'string',
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: "'CreateSnapshot'",
        Version: "'2015-02-02'",
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateSnapshot',
    sValidator('query', type({ Action: "'CreateSnapshot'", Version: "'2015-02-02'" })),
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
    (c) => { throw new Error('Not implemented') },
  )
