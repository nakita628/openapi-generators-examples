import { Elysia } from 'elysia'
import {
  EncryptionConfigSchema,
  EncryptionStatusSchema,
  EncryptionTypeSchema,
  GetEncryptionConfigResultSchema,
  InvalidRequestExceptionSchema,
  StringSchema,
  ThrottledExceptionSchema,
} from '../../components/schemas'
import { EncryptionconfigModel } from './model'

export const encryptionconfig = new Elysia()
  .model({
    EncryptionConfig: EncryptionConfigSchema,
    EncryptionStatus: EncryptionStatusSchema,
    EncryptionType: EncryptionTypeSchema,
    GetEncryptionConfigResult: GetEncryptionConfigResultSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    String: StringSchema,
    ThrottledException: ThrottledExceptionSchema,
  })
  .post('/EncryptionConfig', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: EncryptionconfigModel.GetEncryptionConfigHeaders,
    response: {
      200: 'GetEncryptionConfigResult',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the current encryption configuration for X-Ray data.',
      operationId: 'GetEncryptionConfig',
    },
  })
