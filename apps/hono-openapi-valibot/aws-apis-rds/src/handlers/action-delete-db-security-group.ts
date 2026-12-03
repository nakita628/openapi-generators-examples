import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DBSecurityGroupNotFoundFaultSchema,
  InvalidDBSecurityGroupStateFaultSchema,
} from '../components'

export const actionDeleteDbSecurityGroupHandler = new Hono()
  .get(
    '/#Action=DeleteDBSecurityGroup',
    describeRoute({
      operationId: 'GET_DeleteDBSecurityGroup',
      description:
        '<p>Deletes a DB security group.</p> <p>The specified DB security group must not be associated with any DB instances.</p> <note> <p>EC2-Classic was retired on August 15, 2022. If you haven\'t migrated from EC2-Classic to a VPC, we recommend that you migrate as soon as possible. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>, the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>, and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.Non-VPC2VPC.html">Moving a DB instance not in a VPC into a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidDBSecurityGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSecurityGroupStateFaultSchema) } },
        },
        '481': {
          description: 'DBSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSecurityGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DBSecurityGroupName: v.string(),
        Action: v.literal('DeleteDBSecurityGroup'),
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
    '/#Action=DeleteDBSecurityGroup',
    describeRoute({
      operationId: 'POST_DeleteDBSecurityGroup',
      description:
        '<p>Deletes a DB security group.</p> <p>The specified DB security group must not be associated with any DB instances.</p> <note> <p>EC2-Classic was retired on August 15, 2022. If you haven\'t migrated from EC2-Classic to a VPC, we recommend that you migrate as soon as possible. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>, the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>, and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.Non-VPC2VPC.html">Moving a DB instance not in a VPC into a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidDBSecurityGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSecurityGroupStateFaultSchema) } },
        },
        '481': {
          description: 'DBSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSecurityGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('DeleteDBSecurityGroup'), Version: v.literal('2014-10-31') }),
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
