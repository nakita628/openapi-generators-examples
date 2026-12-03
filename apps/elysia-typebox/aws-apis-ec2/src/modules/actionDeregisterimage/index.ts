import { Elysia, t } from 'elysia'
import { ActionDeregisterimageModel } from './model'

export const actionDeregisterimage = new Elysia()
  .get('/#Action=DeregisterImage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeregisterimageModel.GET_DeregisterImageQuery,
    headers: ActionDeregisterimageModel.GET_DeregisterImageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Deregisters the specified AMI. After you deregister an AMI, it can't be used to launch new instances.</p> <p>If you deregister an AMI that matches a Recycle Bin retention rule, the AMI is retained in the Recycle Bin for the specified retention period. For more information, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recycle-bin.html\">Recycle Bin</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>When you deregister an AMI, it doesn't affect any instances that you've already launched from the AMI. You'll continue to incur usage costs for those instances until you terminate them.</p> <p>When you deregister an Amazon EBS-backed AMI, it doesn't affect the snapshot that was created for the root volume of the instance during the AMI creation process. When you deregister an instance store-backed AMI, it doesn't affect the files that you uploaded to Amazon S3 when you created the AMI.</p>",
      operationId: 'GET_DeregisterImage',
    },
  })
  .post('/#Action=DeregisterImage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeregisterimageModel.POST_DeregisterImageQuery,
    headers: ActionDeregisterimageModel.POST_DeregisterImageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Deregisters the specified AMI. After you deregister an AMI, it can't be used to launch new instances.</p> <p>If you deregister an AMI that matches a Recycle Bin retention rule, the AMI is retained in the Recycle Bin for the specified retention period. For more information, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recycle-bin.html\">Recycle Bin</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>When you deregister an AMI, it doesn't affect any instances that you've already launched from the AMI. You'll continue to incur usage costs for those instances until you terminate them.</p> <p>When you deregister an Amazon EBS-backed AMI, it doesn't affect the snapshot that was created for the root volume of the instance during the AMI creation process. When you deregister an instance store-backed AMI, it doesn't affect the files that you uploaded to Amazon S3 when you created the AMI.</p>",
      operationId: 'POST_DeregisterImage',
    },
  })
