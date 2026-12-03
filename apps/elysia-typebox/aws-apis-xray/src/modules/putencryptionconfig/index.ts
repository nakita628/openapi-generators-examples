import { Elysia } from 'elysia'
import {
  EncryptionConfigSchema,
  EncryptionStatusSchema,
  EncryptionTypeSchema,
  InvalidRequestExceptionSchema,
  PutEncryptionConfigResultSchema,
  StringSchema,
  ThrottledExceptionSchema,
} from '../../components/schemas'
import { PutencryptionconfigModel } from './model'

export const putencryptionconfig = new Elysia()
  .model({
    EncryptionConfig: EncryptionConfigSchema,
    EncryptionStatus: EncryptionStatusSchema,
    EncryptionType: EncryptionTypeSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PutEncryptionConfigResult: PutEncryptionConfigResultSchema,
    String: StringSchema,
    ThrottledException: ThrottledExceptionSchema,
  })
  .post('/PutEncryptionConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PutencryptionconfigModel.PutEncryptionConfigHeaders,
    body: PutencryptionconfigModel.PutEncryptionConfigBody,
    response: {
      200: 'PutEncryptionConfigResult',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
    },
    detail: {
      tags: [],
      description: 'Updates the encryption configuration for X-Ray data.',
      operationId: 'PutEncryptionConfig',
    },
  })
