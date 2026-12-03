import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        InstanceId: v.string(),
        Action: v.literal('AssociateIamInstanceProfile'),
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
    validator(
      'query',
      v.object({
        Action: v.literal('AssociateIamInstanceProfile'),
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
