import { Elysia } from 'elysia'
import {
  DocumentSchemaVersionSchema,
  HubArnSchema,
  HubContentArnSchema,
  HubContentDescriptionSchema,
  HubContentDisplayNameSchema,
  HubContentDocumentSchema,
  HubContentMarkdownSchema,
  HubContentNameSchema,
  HubContentSearchKeywordListSchema,
  HubContentTypeSchema,
  HubContentVersionSchema,
  HubNameSchema,
  HubSearchKeywordSchema,
  ImportHubContentRequestSchema,
  ImportHubContentResponseSchema,
  ResourceInUseSchema,
  ResourceLimitExceededSchema,
  ResourceNotFoundSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerImporthubcontentModel } from './model'

export const xAmzTargetSagemakerImporthubcontent = new Elysia()
  .model({
    DocumentSchemaVersion: DocumentSchemaVersionSchema,
    HubArn: HubArnSchema,
    HubContentArn: HubContentArnSchema,
    HubContentDescription: HubContentDescriptionSchema,
    HubContentDisplayName: HubContentDisplayNameSchema,
    HubContentDocument: HubContentDocumentSchema,
    HubContentMarkdown: HubContentMarkdownSchema,
    HubContentName: HubContentNameSchema,
    HubContentSearchKeywordList: HubContentSearchKeywordListSchema,
    HubContentType: HubContentTypeSchema,
    HubContentVersion: HubContentVersionSchema,
    HubName: HubNameSchema,
    HubSearchKeyword: HubSearchKeywordSchema,
    ImportHubContentRequest: ImportHubContentRequestSchema,
    ImportHubContentResponse: ImportHubContentResponseSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ImportHubContent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerImporthubcontentModel.ImportHubContentHeaders,
    body: 'ImportHubContentRequest',
    response: {
      200: 'ImportHubContentResponse',
      480: 'ResourceInUse',
      481: 'ResourceLimitExceeded',
      482: 'ResourceNotFound',
    },
    detail: {
      tags: [],
      description:
        '<p>Import hub content.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      operationId: 'ImportHubContent',
    },
  })
