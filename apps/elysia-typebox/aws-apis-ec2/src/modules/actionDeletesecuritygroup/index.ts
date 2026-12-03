import { Elysia, t } from 'elysia'
import { ActionDeletesecuritygroupModel } from './model'

export const actionDeletesecuritygroup = new Elysia()
  .get('/#Action=DeleteSecurityGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesecuritygroupModel.GET_DeleteSecurityGroupQuery,
    headers: ActionDeletesecuritygroupModel.GET_DeleteSecurityGroupHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a security group.</p> <p>If you attempt to delete a security group that is associated with an instance, or is referenced by another security group, the operation fails with <code>InvalidGroup.InUse</code> in EC2-Classic or <code>DependencyViolation</code> in EC2-VPC.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'GET_DeleteSecurityGroup',
    },
  })
  .post('/#Action=DeleteSecurityGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesecuritygroupModel.POST_DeleteSecurityGroupQuery,
    headers: ActionDeletesecuritygroupModel.POST_DeleteSecurityGroupHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a security group.</p> <p>If you attempt to delete a security group that is associated with an instance, or is referenced by another security group, the operation fails with <code>InvalidGroup.InUse</code> in EC2-Classic or <code>DependencyViolation</code> in EC2-VPC.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'POST_DeleteSecurityGroup',
    },
  })
