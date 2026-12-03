import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DBSecurityGroupName: v.string(),
        DBSecurityGroupDescription: v.string(),
        Tags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.intersect([TagSchema, v.any()])),
            ),
            v.description(
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            ),
          ),
        ),
        Action: v.literal('CreateDBSecurityGroup'),
        Version: v.literal('2014-10-31'),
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
      v.object({ Action: v.literal('CreateDBSecurityGroup'), Version: v.literal('2014-10-31') }),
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
