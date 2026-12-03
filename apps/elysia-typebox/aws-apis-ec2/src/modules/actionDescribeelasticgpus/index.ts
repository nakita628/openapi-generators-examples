import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeelasticgpusModel } from './model'

export const actionDescribeelasticgpus = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeElasticGpus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeelasticgpusModel.GET_DescribeElasticGpusQuery,
    headers: ActionDescribeelasticgpusModel.GET_DescribeElasticGpusHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the Elastic Graphics accelerator associated with your instances. For more information about Elastic Graphics, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/elastic-graphics.html">Amazon Elastic Graphics</a>.',
      operationId: 'GET_DescribeElasticGpus',
    },
  })
  .post('/#Action=DescribeElasticGpus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeelasticgpusModel.POST_DescribeElasticGpusQuery,
    headers: ActionDescribeelasticgpusModel.POST_DescribeElasticGpusHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the Elastic Graphics accelerator associated with your instances. For more information about Elastic Graphics, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/elastic-graphics.html">Amazon Elastic Graphics</a>.',
      operationId: 'POST_DescribeElasticGpus',
    },
  })
