import { Elysia, t } from 'elysia'
import { ActionDescribevolumeattributeModel } from './model'

export const actionDescribevolumeattribute = new Elysia()
  .get('/#Action=DescribeVolumeAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevolumeattributeModel.GET_DescribeVolumeAttributeQuery,
    headers: ActionDescribevolumeattributeModel.GET_DescribeVolumeAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified attribute of the specified volume. You can specify only one attribute at a time.</p> <p>For more information about EBS volumes, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumes.html">Amazon EBS volumes</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_DescribeVolumeAttribute',
    },
  })
  .post('/#Action=DescribeVolumeAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevolumeattributeModel.POST_DescribeVolumeAttributeQuery,
    headers: ActionDescribevolumeattributeModel.POST_DescribeVolumeAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified attribute of the specified volume. You can specify only one attribute at a time.</p> <p>For more information about EBS volumes, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumes.html">Amazon EBS volumes</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_DescribeVolumeAttribute',
    },
  })
