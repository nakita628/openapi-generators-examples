import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        IamInstanceProfile: z
          .object({
            Arn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({ description: 'The Amazon Resource Name (ARN) of the instance profile.' }),
              )
              .exactOptional(),
            Name: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the instance profile.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an IAM instance profile.' }),
        InstanceId: z.string(),
        Action: z.literal('AssociateIamInstanceProfile'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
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
    validator(
      'query',
      z.object({
        Action: z.literal('AssociateIamInstanceProfile'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
