import { Elysia, t } from 'elysia'
import {
  InvalidParameterValueExceptionSchema,
  LimitExceededExceptionSchema,
  ListTagsOutputSchema,
  MissingParameterValueExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagValueSchema,
  TagsSchema,
  StringSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListTagsOutput: ListTagsOutputSchema,
    MissingParameterValueException: MissingParameterValueExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    String: StringSchema,
  })
  .get('/tags/:resourceArn', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsParams,
    query: TagsModel.ListTagsQuery,
    headers: TagsModel.ListTagsHeaders,
    response: {
      200: 'ListTagsOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of key-value pairs assigned to a target recovery point, backup plan, or backup vault.</p> <p> <code>ListTags</code> only works for resource types that support full Backup management of their backups. Those resource types are listed in the "Full Backup management" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table.</p>',
      operationId: 'ListTags',
    },
  })
  .post('/tags/:resourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Assigns a set of key-value pairs to a recovery point, backup plan, or backup vault identified by an Amazon Resource Name (ARN).',
      operationId: 'TagResource',
    },
  })
