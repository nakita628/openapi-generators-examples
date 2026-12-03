import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeclassiclinkinstancesModel } from './model'

export const actionDescribeclassiclinkinstances = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeClassicLinkInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclassiclinkinstancesModel.GET_DescribeClassicLinkInstancesQuery,
    headers: ActionDescribeclassiclinkinstancesModel.GET_DescribeClassicLinkInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of your linked EC2-Classic instances. This request only returns information about EC2-Classic instances linked to a VPC through ClassicLink. You cannot use this request to return information about other instances.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'GET_DescribeClassicLinkInstances',
    },
  })
  .post('/#Action=DescribeClassicLinkInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclassiclinkinstancesModel.POST_DescribeClassicLinkInstancesQuery,
    headers: ActionDescribeclassiclinkinstancesModel.POST_DescribeClassicLinkInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of your linked EC2-Classic instances. This request only returns information about EC2-Classic instances linked to a VPC through ClassicLink. You cannot use this request to return information about other instances.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'POST_DescribeClassicLinkInstances',
    },
  })
