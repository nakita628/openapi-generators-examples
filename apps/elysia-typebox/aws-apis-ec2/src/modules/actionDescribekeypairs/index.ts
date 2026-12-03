import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribekeypairsModel } from './model'

export const actionDescribekeypairs = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeKeyPairs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribekeypairsModel.GET_DescribeKeyPairsQuery,
    headers: ActionDescribekeypairsModel.GET_DescribeKeyPairsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified key pairs or all of your key pairs.</p> <p>For more information about key pairs, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_DescribeKeyPairs',
    },
  })
  .post('/#Action=DescribeKeyPairs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribekeypairsModel.POST_DescribeKeyPairsQuery,
    headers: ActionDescribekeypairsModel.POST_DescribeKeyPairsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified key pairs or all of your key pairs.</p> <p>For more information about key pairs, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_DescribeKeyPairs',
    },
  })
