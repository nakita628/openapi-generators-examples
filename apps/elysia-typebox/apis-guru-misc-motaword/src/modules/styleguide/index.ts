import { Elysia } from 'elysia'
import {
  AccountStyleGuideUploadRequestSchema,
  ErrorSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
} from '../../components/schemas'
import { StyleguideModel } from './model'

export const styleguide = new Elysia()
  .model({
    AccountStyleGuideUploadRequest: AccountStyleGuideUploadRequestSchema,
    Error: ErrorSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
  })
  .get('/styleguide', () => { throw new Error('Not implemented') }, {
    response: { 200: StyleguideModel.downloadGlobalStyleGuideResponse200, 404: 'Error' },
    detail: {
      tags: ['Style Guide'],
      summary: 'Download account style guide',
      description:
        "Download your account's global style guide. This endpoint is available only for corporate account customers. This style guide will be automatically attached to each new project under your account.",
      operationId: 'downloadGlobalStyleGuide',
    },
  })
  .post('/styleguide', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountStyleGuideUploadRequest',
    response: { 200: 'OperationStatus', 400: 'Error', 405: 'Error' },
    detail: {
      tags: ['Style Guide'],
      summary: 'Create or update the account style guide',
      description:
        "Update your corporate account's global style guide. This endpoint is available only for corporate account customers. This style guide will be automatically attached to each new project under your account.",
      operationId: 'updateGlobalStyleGuide',
    },
  })
