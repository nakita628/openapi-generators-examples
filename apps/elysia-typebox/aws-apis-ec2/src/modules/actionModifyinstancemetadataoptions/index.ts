import { Elysia, t } from 'elysia'
import { ActionModifyinstancemetadataoptionsModel } from './model'

export const actionModifyinstancemetadataoptions = new Elysia()
  .get('/#Action=ModifyInstanceMetadataOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyinstancemetadataoptionsModel.GET_ModifyInstanceMetadataOptionsQuery,
    headers: ActionModifyinstancemetadataoptionsModel.GET_ModifyInstanceMetadataOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modify the instance metadata parameters on a running or stopped instance. When you modify the parameters on a stopped instance, they are applied when the instance is started. When you modify the parameters on a running instance, the API responds with a state of “pending”. After the parameter modifications are successfully applied to the instance, the state of the modifications changes from “pending” to “applied” in subsequent describe-instances API calls. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'GET_ModifyInstanceMetadataOptions',
    },
  })
  .post('/#Action=ModifyInstanceMetadataOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyinstancemetadataoptionsModel.POST_ModifyInstanceMetadataOptionsQuery,
    headers: ActionModifyinstancemetadataoptionsModel.POST_ModifyInstanceMetadataOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modify the instance metadata parameters on a running or stopped instance. When you modify the parameters on a stopped instance, they are applied when the instance is started. When you modify the parameters on a running instance, the API responds with a state of “pending”. After the parameter modifications are successfully applied to the instance, the state of the modifications changes from “pending” to “applied” in subsequent describe-instances API calls. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'POST_ModifyInstanceMetadataOptions',
    },
  })
