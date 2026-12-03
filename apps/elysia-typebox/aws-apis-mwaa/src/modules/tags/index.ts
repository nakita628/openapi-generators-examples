import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  ListTagsForResourceOutputSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagResourceOutputSchema,
  TagValueSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    ListTagsForResourceOutput: ListTagsForResourceOutputSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagResourceOutput: TagResourceOutputSchema,
    TagValue: TagValueSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/tags/:ResourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceOutput',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Lists the key-value tag pairs associated to the Amazon Managed Workflows for Apache Airflow (MWAA) environment. For example, <code>"Environment": "Staging"</code>. ',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:ResourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      200: 'TagResourceOutput',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Associates key-value tag pairs to your Amazon Managed Workflows for Apache Airflow (MWAA) environment. ',
      operationId: 'TagResource',
    },
  })
