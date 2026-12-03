import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  ListTagsForResourceResponseSchema,
  TagsSchema,
  StringSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    Tags: TagsSchema,
    String: StringSchema,
  })
  .get('/tags/:resource-arn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: { 200: 'ListTagsForResourceResponse', 480: 'BadRequestException' },
    detail: {
      tags: [],
      description: 'Retrieves a list of resource tags for a resource arn.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:resource-arn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: { 204: t.Void(), 480: 'BadRequestException' },
    detail: {
      tags: [],
      description:
        "Adds tags to a Greengrass resource. Valid resources are 'Group', 'ConnectorDefinition', 'CoreDefinition', 'DeviceDefinition', 'FunctionDefinition', 'LoggerDefinition', 'SubscriptionDefinition', 'ResourceDefinition', and 'BulkDeployment'.",
      operationId: 'TagResource',
    },
  })
