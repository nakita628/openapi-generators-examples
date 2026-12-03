import { Elysia } from 'elysia'
import {
  AccountGlossaryUploadRequestSchema,
  ErrorSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
} from '../../components/schemas'
import { GlossaryModel } from './model'

export const glossary = new Elysia()
  .model({
    AccountGlossaryUploadRequest: AccountGlossaryUploadRequestSchema,
    Error: ErrorSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
  })
  .get('/glossary', () => { throw new Error('Not implemented') }, {
    response: { 200: GlossaryModel.downloadGlobalGlossaryResponse200, 404: 'Error' },
    detail: {
      tags: ['Glossary'],
      summary: 'Download account glossary.',
      description:
        "Download your corporate account's global glossary. This endpoint is available only for corporate account customers. This glossary will be automatically attached to each new project under your account.",
      operationId: 'downloadGlobalGlossary',
    },
  })
  .post('/glossary', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountGlossaryUploadRequest',
    response: { 200: 'OperationStatus', 400: 'Error', 405: 'Error' },
    detail: {
      tags: ['Glossary'],
      summary: 'Create or update the account glossary',
      description:
        "Update your corporate account's global glossary. This endpoint is available only for corporate account customers. This glossary will be automatically attached to each new project under your account.",
      operationId: 'updateGlobalGlossary',
    },
  })
