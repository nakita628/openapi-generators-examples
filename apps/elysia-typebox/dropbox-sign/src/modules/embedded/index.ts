import { Elysia } from 'elysia'
import {
  EmbeddedEditUrlRequestSchema,
  EmbeddedEditUrlResponseSchema,
  EmbeddedEditUrlResponseEmbeddedSchema,
  EmbeddedSignUrlResponseSchema,
  EmbeddedSignUrlResponseEmbeddedSchema,
  ErrorResponseSchema,
  ErrorResponseErrorSchema,
  SubEditorOptionsSchema,
  SubMergeFieldSchema,
  WarningResponseSchema,
} from '../../components/schemas'
import { EmbeddedModel } from './model'

export const embedded = new Elysia()
  .model({
    EmbeddedEditUrlRequest: EmbeddedEditUrlRequestSchema,
    EmbeddedEditUrlResponse: EmbeddedEditUrlResponseSchema,
    EmbeddedEditUrlResponseEmbedded: EmbeddedEditUrlResponseEmbeddedSchema,
    EmbeddedSignUrlResponse: EmbeddedSignUrlResponseSchema,
    EmbeddedSignUrlResponseEmbedded: EmbeddedSignUrlResponseEmbeddedSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseError: ErrorResponseErrorSchema,
    SubEditorOptions: SubEditorOptionsSchema,
    SubMergeField: SubMergeFieldSchema,
    WarningResponse: WarningResponseSchema,
  })
  .post('/embedded/edit_url/:template_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EmbeddedModel.embeddedEditUrlParams,
    body: 'EmbeddedEditUrlRequest',
    response: { 200: 'EmbeddedEditUrlResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Embedded'],
      summary: 'Get Embedded Template Edit URL',
      description:
        'Retrieves an embedded object containing a template url that can be opened in an iFrame. Note that only templates created via the embedded template process are available to be edited with this endpoint.',
      operationId: 'embeddedEditUrl',
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    },
  })
  .get('/embedded/sign_url/:signature_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmbeddedModel.embeddedSignUrlParams,
    response: { 200: 'EmbeddedSignUrlResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Embedded'],
      summary: 'Get Embedded Sign URL',
      description:
        'Retrieves an embedded object containing a signature url that can be opened in an iFrame. Note that templates created via the embedded template process will only be accessible through the API.',
      operationId: 'embeddedSignUrl',
      security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
    },
  })
