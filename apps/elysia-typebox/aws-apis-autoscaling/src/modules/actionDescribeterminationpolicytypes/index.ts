import { Elysia, t } from 'elysia'
import { ActionDescribeterminationpolicytypesModel } from './model'

export const actionDescribeterminationpolicytypes = new Elysia()
  .get('/#Action=DescribeTerminationPolicyTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeterminationpolicytypesModel.GET_DescribeTerminationPolicyTypesQuery,
    headers: ActionDescribeterminationpolicytypesModel.GET_DescribeTerminationPolicyTypesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the termination policies supported by Amazon EC2 Auto Scaling.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html">Work with Amazon EC2 Auto Scaling termination policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'GET_DescribeTerminationPolicyTypes',
    },
  })
  .post('/#Action=DescribeTerminationPolicyTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeterminationpolicytypesModel.POST_DescribeTerminationPolicyTypesQuery,
    headers: ActionDescribeterminationpolicytypesModel.POST_DescribeTerminationPolicyTypesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the termination policies supported by Amazon EC2 Auto Scaling.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html">Work with Amazon EC2 Auto Scaling termination policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'POST_DescribeTerminationPolicyTypes',
    },
  })
