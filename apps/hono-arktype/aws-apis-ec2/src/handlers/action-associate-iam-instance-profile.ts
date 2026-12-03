import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const actionAssociateIamInstanceProfileHandler = new Hono()
  .get(
    '/#Action=AssociateIamInstanceProfile',
    sValidator(
      'query',
      type({
        IamInstanceProfile: type({
          'Arn?': type(StringSchema).and(
            type('unknown').describe('The Amazon Resource Name (ARN) of the instance profile.'),
          ),
          'Name?': type(StringSchema).and(
            type('unknown').describe('The name of the instance profile.'),
          ),
        }).describe('Describes an IAM instance profile.'),
        InstanceId: 'string',
        Action: "'AssociateIamInstanceProfile'",
        Version: "'2016-11-15'",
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
    '/#Action=AssociateIamInstanceProfile',
    sValidator('query', type({ Action: "'AssociateIamInstanceProfile'", Version: "'2016-11-15'" })),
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
