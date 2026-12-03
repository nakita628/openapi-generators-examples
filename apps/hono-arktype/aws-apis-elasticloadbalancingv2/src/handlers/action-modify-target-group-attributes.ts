import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TargetGroupAttributeSchema } from '../components'

export const actionModifyTargetGroupAttributesHandler = new Hono()
  .get(
    '/#Action=ModifyTargetGroupAttributes',
    sValidator(
      'query',
      type({
        TargetGroupArn: 'string',
        Attributes: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TargetGroupAttributeSchema).array(),
        ),
        Action: "'ModifyTargetGroupAttributes'",
        Version: "'2015-12-01'",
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
    '/#Action=ModifyTargetGroupAttributes',
    sValidator('query', type({ Action: "'ModifyTargetGroupAttributes'", Version: "'2015-12-01'" })),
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
