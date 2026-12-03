import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbsecuritygroupsModel } from './model'

export const actionDescribedbsecuritygroups = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBSecurityGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbsecuritygroupsModel.GET_DescribeDBSecurityGroupsQuery,
    headers: ActionDescribedbsecuritygroupsModel.GET_DescribeDBSecurityGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of <code>DBSecurityGroup</code> descriptions. If a <code>DBSecurityGroupName</code> is specified, the list will contain only the descriptions of the specified DB security group.</p> <note> <p>EC2-Classic was retired on August 15, 2022. If you haven\'t migrated from EC2-Classic to a VPC, we recommend that you migrate as soon as possible. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>, the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>, and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.Non-VPC2VPC.html">Moving a DB instance not in a VPC into a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> </note>',
      operationId: 'GET_DescribeDBSecurityGroups',
    },
  })
  .post('/#Action=DescribeDBSecurityGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbsecuritygroupsModel.POST_DescribeDBSecurityGroupsQuery,
    headers: ActionDescribedbsecuritygroupsModel.POST_DescribeDBSecurityGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of <code>DBSecurityGroup</code> descriptions. If a <code>DBSecurityGroupName</code> is specified, the list will contain only the descriptions of the specified DB security group.</p> <note> <p>EC2-Classic was retired on August 15, 2022. If you haven\'t migrated from EC2-Classic to a VPC, we recommend that you migrate as soon as possible. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>, the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>, and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.Non-VPC2VPC.html">Moving a DB instance not in a VPC into a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> </note>',
      operationId: 'POST_DescribeDBSecurityGroups',
    },
  })
