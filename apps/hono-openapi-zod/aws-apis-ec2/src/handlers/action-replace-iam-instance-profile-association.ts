import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        AssociationId: z.string(),
        Action: z.literal('ReplaceIamInstanceProfileAssociation'),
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
      z.object({
        Action: z.literal('ReplaceIamInstanceProfileAssociation'),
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
