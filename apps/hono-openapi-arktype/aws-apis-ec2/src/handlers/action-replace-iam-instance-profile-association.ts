import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StringSchema, ReplaceIamInstanceProfileAssociationResultSchema } from '../components'

export const actionReplaceIamInstanceProfileAssociationHandler = new Hono()
  .get(
    '/#Action=ReplaceIamInstanceProfileAssociation',
    describeRoute({
      operationId: 'GET_ReplaceIamInstanceProfileAssociation',
      description:
        "<p>Replaces an IAM instance profile for the specified running instance. You can use this action to change the IAM instance profile that's associated with an instance without having to disassociate the existing IAM instance profile first.</p> <p>Use <a>DescribeIamInstanceProfileAssociations</a> to get the association ID.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ReplaceIamInstanceProfileAssociationResultSchema) },
          },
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
        AssociationId: 'string',
        Action: "'ReplaceIamInstanceProfileAssociation'",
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
    '/#Action=ReplaceIamInstanceProfileAssociation',
    describeRoute({
      operationId: 'POST_ReplaceIamInstanceProfileAssociation',
      description:
        "<p>Replaces an IAM instance profile for the specified running instance. You can use this action to change the IAM instance profile that's associated with an instance without having to disassociate the existing IAM instance profile first.</p> <p>Use <a>DescribeIamInstanceProfileAssociations</a> to get the association ID.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ReplaceIamInstanceProfileAssociationResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'ReplaceIamInstanceProfileAssociation'", Version: "'2016-11-15'" }),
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
