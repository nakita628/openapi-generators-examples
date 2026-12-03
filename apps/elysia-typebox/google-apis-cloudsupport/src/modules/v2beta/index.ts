import { Elysia } from 'elysia'
import {
  ActorSchema,
  AttachmentSchema,
  CaseSchema,
  CaseClassificationSchema,
  CommentSchema,
  CreateAttachmentRequestSchema,
  ListAttachmentsResponseSchema,
  ListCasesResponseSchema,
  ListCommentsResponseSchema,
  SearchCaseClassificationsResponseSchema,
  SearchCasesResponseSchema,
} from '../../components/schemas'
import { V2betaModel } from './model'

export const v2beta = new Elysia()
  .model({
    Actor: ActorSchema,
    Attachment: AttachmentSchema,
    Case: CaseSchema,
    CaseClassification: CaseClassificationSchema,
    Comment: CommentSchema,
    CreateAttachmentRequest: CreateAttachmentRequestSchema,
    ListAttachmentsResponse: ListAttachmentsResponseSchema,
    ListCasesResponse: ListCasesResponseSchema,
    ListCommentsResponse: ListCommentsResponseSchema,
    SearchCaseClassificationsResponse: SearchCaseClassificationsResponseSchema,
    SearchCasesResponse: SearchCasesResponseSchema,
  })
  .get('/v2beta/caseClassifications:search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2betaModel.cloudsupportCaseClassificationsSearchQuery,
    response: { 200: 'SearchCaseClassificationsResponse' },
    detail: {
      tags: ['caseClassifications'],
      description:
        'Retrieve valid classifications to be used when creating a support case. The classications are hierarchical, with each classification containing all levels of the hierarchy, separated by " > ". For example "Technical Issue > Compute > Compute Engine".',
      operationId: 'cloudsupport.caseClassifications.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2beta/cases:search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2betaModel.cloudsupportCasesSearchQuery,
    response: { 200: 'SearchCasesResponse' },
    detail: {
      tags: ['cases'],
      description: 'Search cases using the specified query.',
      operationId: 'cloudsupport.cases.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.cloudsupportCasesGetParams,
    query: V2betaModel.cloudsupportCasesGetQuery,
    response: { 200: 'Case' },
    detail: {
      tags: ['cases'],
      description: 'Retrieve the specified case.',
      operationId: 'cloudsupport.cases.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v2beta/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.cloudsupportCasesPatchParams,
    query: V2betaModel.cloudsupportCasesPatchQuery,
    body: 'Case',
    response: { 200: 'Case' },
    detail: {
      tags: ['cases'],
      description: 'Update the specified case. Only a subset of fields can be updated.',
      operationId: 'cloudsupport.cases.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2beta/:parent/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.cloudsupportCasesAttachmentsListParams,
    query: V2betaModel.cloudsupportCasesAttachmentsListQuery,
    response: { 200: 'ListAttachmentsResponse' },
    detail: {
      tags: ['cases'],
      description: 'Retrieve all attachments associated with a support case.',
      operationId: 'cloudsupport.cases.attachments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2beta/:parent/attachments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.cloudsupportMediaUploadParams,
    query: V2betaModel.cloudsupportMediaUploadQuery,
    body: 'CreateAttachmentRequest',
    response: { 200: 'Attachment' },
    detail: {
      tags: ['media'],
      description:
        'Create a file attachment on a case or Cloud resource. The attachment object must have the following fields set: filename.',
      operationId: 'cloudsupport.media.upload',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2beta/:parent/cases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.cloudsupportCasesListParams,
    query: V2betaModel.cloudsupportCasesListQuery,
    response: { 200: 'ListCasesResponse' },
    detail: {
      tags: ['cases'],
      description:
        'Retrieve all cases under the specified parent. Note: Listing cases under an Organization returns only the cases directly parented by that organization. To retrieve all cases under an organization, including cases parented by projects under that organization, use `cases.search`.',
      operationId: 'cloudsupport.cases.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2beta/:parent/cases', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.cloudsupportCasesCreateParams,
    query: V2betaModel.cloudsupportCasesCreateQuery,
    body: 'Case',
    response: { 200: 'Case' },
    detail: {
      tags: ['cases'],
      description:
        'Create a new case and associate it with the given Cloud resource. The case object must have the following fields set: display_name, description, classification, and severity.',
      operationId: 'cloudsupport.cases.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2beta/:parent/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.cloudsupportCasesCommentsListParams,
    query: V2betaModel.cloudsupportCasesCommentsListQuery,
    response: { 200: 'ListCommentsResponse' },
    detail: {
      tags: ['cases'],
      description: 'Retrieve all Comments associated with the Case object.',
      operationId: 'cloudsupport.cases.comments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2beta/:parent/comments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.cloudsupportCasesCommentsCreateParams,
    query: V2betaModel.cloudsupportCasesCommentsCreateQuery,
    body: 'Comment',
    response: { 200: 'Comment' },
    detail: {
      tags: ['cases'],
      description:
        'Add a new comment to the specified Case. The comment object must have the following fields set: body.',
      operationId: 'cloudsupport.cases.comments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
