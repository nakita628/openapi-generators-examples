import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StringSchema, AssociateIamInstanceProfileResultSchema } from '../components'

export const actionAssociateIamInstanceProfileHandler = new Hono()
  .get(
    '/#Action=AssociateIamInstanceProfile',
    describeRoute({
      operationId: 'GET_AssociateIamInstanceProfile',
      description:
        'Associates an IAM instance profile with a running or stopped instance. You cannot associate more than one IAM instance profile with an instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AssociateIamInstanceProfileResultSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'POST_AssociateIamInstanceProfile',
      description:
        'Associates an IAM instance profile with a running or stopped instance. You cannot associate more than one IAM instance profile with an instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AssociateIamInstanceProfileResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'AssociateIamInstanceProfile'", Version: "'2016-11-15'" })),
    validator(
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
