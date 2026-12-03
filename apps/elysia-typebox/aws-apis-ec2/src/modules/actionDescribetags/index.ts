import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribetagsModel } from './model'

export const actionDescribetags = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetagsModel.GET_DescribeTagsQuery,
    headers: ActionDescribetagsModel.GET_DescribeTagsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified tags for your EC2 resources.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tag your Amazon EC2 resources</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_DescribeTags',
    },
  })
  .post('/#Action=DescribeTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetagsModel.POST_DescribeTagsQuery,
    headers: ActionDescribetagsModel.POST_DescribeTagsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified tags for your EC2 resources.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tag your Amazon EC2 resources</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_DescribeTags',
    },
  })
