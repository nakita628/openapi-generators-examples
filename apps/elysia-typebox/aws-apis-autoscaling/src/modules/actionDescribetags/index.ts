import { Elysia, t } from 'elysia'
import { FilterSchema, ValuesSchema, XmlStringSchema } from '../../components/schemas'
import { ActionDescribetagsModel } from './model'

export const actionDescribetags = new Elysia()
  .model({ Filter: FilterSchema, Values: ValuesSchema, XmlString: XmlStringSchema })
  .get('/#Action=DescribeTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetagsModel.GET_DescribeTagsQuery,
    headers: ActionDescribetagsModel.GET_DescribeTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified tags.</p> <p>You can use filters to limit the results. For example, you can query for the tags for a specific Auto Scaling group. You can specify multiple values for a filter. A tag must match at least one of the specified values for it to be included in the results.</p> <p>You can also specify multiple filters. The result includes information for a particular tag only if it matches all the filters. If there\'s no match, no special message is returned.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'GET_DescribeTags',
    },
  })
  .post('/#Action=DescribeTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetagsModel.POST_DescribeTagsQuery,
    headers: ActionDescribetagsModel.POST_DescribeTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified tags.</p> <p>You can use filters to limit the results. For example, you can query for the tags for a specific Auto Scaling group. You can specify multiple values for a filter. A tag must match at least one of the specified values for it to be included in the results.</p> <p>You can also specify multiple filters. The result includes information for a particular tag only if it matches all the filters. If there\'s no match, no special message is returned.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'POST_DescribeTags',
    },
  })
