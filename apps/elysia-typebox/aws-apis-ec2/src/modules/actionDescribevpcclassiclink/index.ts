import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribevpcclassiclinkModel } from './model'

export const actionDescribevpcclassiclink = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeVpcClassicLink', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpcclassiclinkModel.GET_DescribeVpcClassicLinkQuery,
    headers: ActionDescribevpcclassiclinkModel.GET_DescribeVpcClassicLinkHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the ClassicLink status of one or more VPCs.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'GET_DescribeVpcClassicLink',
    },
  })
  .post('/#Action=DescribeVpcClassicLink', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpcclassiclinkModel.POST_DescribeVpcClassicLinkQuery,
    headers: ActionDescribevpcclassiclinkModel.POST_DescribeVpcClassicLinkHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the ClassicLink status of one or more VPCs.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'POST_DescribeVpcClassicLink',
    },
  })
