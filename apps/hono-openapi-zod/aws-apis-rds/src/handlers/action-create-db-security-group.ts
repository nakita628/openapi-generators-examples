import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagSchema,
  CreateDBSecurityGroupResultSchema,
  DBSecurityGroupAlreadyExistsFaultSchema,
  DBSecurityGroupQuotaExceededFaultSchema,
  DBSecurityGroupNotSupportedFaultSchema,
} from '../components'

export const actionCreateDbSecurityGroupHandler = new Hono()
  .get(
    '/#Action=CreateDBSecurityGroup',
    describeRoute({
      operationId: 'GET_CreateDBSecurityGroup',
      description:
        '<p>Creates a new DB security group. DB security groups control access to a DB instance.</p> <p>A DB security group controls access to EC2-Classic DB instances that are not in a VPC.</p> <note> <p>EC2-Classic was retired on August 15, 2022. If you haven\'t migrated from EC2-Classic to a VPC, we recommend that you migrate as soon as possible. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>, the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>, and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.Non-VPC2VPC.html">Moving a DB instance not in a VPC into a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDBSecurityGroupResultSchema) } },
        },
        '480': {
          description: 'DBSecurityGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBSecurityGroupAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'DBSecurityGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBSecurityGroupQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'DBSecurityGroupNotSupportedFault',
          content: { 'text/xml': { schema: resolver(DBSecurityGroupNotSupportedFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DBSecurityGroupName: z.string(),
        DBSecurityGroupDescription: z.string(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CreateDBSecurityGroup'),
        Version: z.literal('2014-10-31'),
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
    '/#Action=CreateDBSecurityGroup',
    describeRoute({
      operationId: 'POST_CreateDBSecurityGroup',
      description:
        '<p>Creates a new DB security group. DB security groups control access to a DB instance.</p> <p>A DB security group controls access to EC2-Classic DB instances that are not in a VPC.</p> <note> <p>EC2-Classic was retired on August 15, 2022. If you haven\'t migrated from EC2-Classic to a VPC, we recommend that you migrate as soon as possible. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>, the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>, and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.Non-VPC2VPC.html">Moving a DB instance not in a VPC into a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDBSecurityGroupResultSchema) } },
        },
        '480': {
          description: 'DBSecurityGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBSecurityGroupAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'DBSecurityGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBSecurityGroupQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'DBSecurityGroupNotSupportedFault',
          content: { 'text/xml': { schema: resolver(DBSecurityGroupNotSupportedFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateDBSecurityGroup'), Version: z.literal('2014-10-31') }),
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
