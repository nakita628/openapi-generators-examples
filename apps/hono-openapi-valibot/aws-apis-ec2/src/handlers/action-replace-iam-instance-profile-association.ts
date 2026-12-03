import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        IamInstanceProfile: v.pipe(
          v.partial(
            v.object({
              Arn: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon Resource Name (ARN) of the instance profile.'),
                ),
              ]),
              Name: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The name of the instance profile.')),
              ]),
            }),
          ),
          v.description('Describes an IAM instance profile.'),
        ),
        AssociationId: v.string(),
        Action: v.literal('ReplaceIamInstanceProfileAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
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
      v.object({
        Action: v.literal('ReplaceIamInstanceProfileAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
