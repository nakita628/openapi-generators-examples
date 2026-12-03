import { Elysia } from 'elysia'
import {
  CrawlerNameListSchema,
  ListCrawlersRequestSchema,
  ListCrawlersResponseSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PageSizeSchema,
  TagValueSchema,
  TagsMapSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueListcrawlersModel } from './model'

export const xAmzTargetAwsglueListcrawlers = new Elysia()
  .model({
    CrawlerNameList: CrawlerNameListSchema,
    ListCrawlersRequest: ListCrawlersRequestSchema,
    ListCrawlersResponse: ListCrawlersResponseSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PageSize: PageSizeSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    Token: TokenSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.ListCrawlers', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsglueListcrawlersModel.ListCrawlersQuery,
    headers: XAmzTargetAwsglueListcrawlersModel.ListCrawlersHeaders,
    body: 'ListCrawlersRequest',
    response: { 200: 'ListCrawlersResponse', 480: 'OperationTimeoutException' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the names of all crawler resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names.</p> <p>This operation takes the optional <code>Tags</code> field, which you can use as a filter on the response so that tagged resources can be retrieved as a group. If you choose to use tags filtering, only resources with the tag are retrieved.</p>',
      operationId: 'ListCrawlers',
    },
  })
