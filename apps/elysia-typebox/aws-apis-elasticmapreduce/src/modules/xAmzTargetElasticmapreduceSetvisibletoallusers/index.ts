import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  InternalServerErrorSchema,
  SetVisibleToAllUsersInputSchema,
  XmlStringSchema,
  XmlStringListSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceSetvisibletoallusersModel } from './model'

export const xAmzTargetElasticmapreduceSetvisibletoallusers = new Elysia()
  .model({
    Boolean: BooleanSchema,
    InternalServerError: InternalServerErrorSchema,
    SetVisibleToAllUsersInput: SetVisibleToAllUsersInputSchema,
    XmlString: XmlStringSchema,
    XmlStringList: XmlStringListSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceSetvisibletoallusersModel.SetVisibleToAllUsersHeaders,
    body: 'SetVisibleToAllUsersInput',
    response: { 200: t.Void(), 480: 'InternalServerError' },
    detail: {
      tags: [],
      description:
        '<important> <p>The SetVisibleToAllUsers parameter is no longer supported. Your cluster may be visible to all users in your account. To restrict cluster access using an IAM policy, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-access-iam.html">Identity and Access Management for EMR</a>. </p> </important> <p>Sets the <a>Cluster$VisibleToAllUsers</a> value for an EMR cluster. When <code>true</code>, IAM principals in the Amazon Web Services account can perform EMR cluster actions that their IAM policies allow. When <code>false</code>, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform EMR actions on the cluster, regardless of IAM permissions policies attached to other IAM principals.</p> <p>This action works on running clusters. When you create a cluster, use the <a>RunJobFlowInput$VisibleToAllUsers</a> parameter.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/security_iam_emr-with-iam.html#security_set_visible_to_all_users">Understanding the EMR Cluster VisibleToAllUsers Setting</a> in the <i>Amazon EMRManagement Guide</i>.</p>',
      operationId: 'SetVisibleToAllUsers',
    },
  })
