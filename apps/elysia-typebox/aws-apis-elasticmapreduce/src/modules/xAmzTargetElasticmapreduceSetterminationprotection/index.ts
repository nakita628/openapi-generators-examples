import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  InternalServerErrorSchema,
  SetTerminationProtectionInputSchema,
  XmlStringSchema,
  XmlStringListSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceSetterminationprotectionModel } from './model'

export const xAmzTargetElasticmapreduceSetterminationprotection = new Elysia()
  .model({
    Boolean: BooleanSchema,
    InternalServerError: InternalServerErrorSchema,
    SetTerminationProtectionInput: SetTerminationProtectionInputSchema,
    XmlString: XmlStringSchema,
    XmlStringList: XmlStringListSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.SetTerminationProtection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetElasticmapreduceSetterminationprotectionModel.SetTerminationProtectionHeaders,
    body: 'SetTerminationProtectionInput',
    response: { 200: t.Void(), 480: 'InternalServerError' },
    detail: {
      tags: [],
      description:
        '<p>SetTerminationProtection locks a cluster (job flow) so the EC2 instances in the cluster cannot be terminated by user intervention, an API call, or in the event of a job-flow error. The cluster still terminates upon successful completion of the job flow. Calling <code>SetTerminationProtection</code> on a cluster is similar to calling the Amazon EC2 <code>DisableAPITermination</code> API on all EC2 instances in a cluster.</p> <p> <code>SetTerminationProtection</code> is used to prevent accidental termination of a cluster and to ensure that in the event of an error, the instances persist so that you can recover any data stored in their ephemeral instance storage.</p> <p> To terminate a cluster that has been locked by setting <code>SetTerminationProtection</code> to <code>true</code>, you must first unlock the job flow by a subsequent call to <code>SetTerminationProtection</code> in which you set the value to <code>false</code>. </p> <p> For more information, see<a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/UsingEMR_TerminationProtection.html">Managing Cluster Termination</a> in the <i>Amazon EMR Management Guide</i>. </p>',
      operationId: 'SetTerminationProtection',
    },
  })
