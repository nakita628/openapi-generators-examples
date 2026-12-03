import { Elysia } from 'elysia'
import {
  GenerateOptionsSchema,
  SkinDataSchema,
  SkinInfoSchema,
  TextureInfoSchema,
} from '../../components/schemas'
import { GenerateModel } from './model'

export const generate = new Elysia()
  .model({
    GenerateOptions: GenerateOptionsSchema,
    SkinData: SkinDataSchema,
    SkinInfo: SkinInfoSchema,
    TextureInfo: TextureInfoSchema,
  })
  .post('/generate/upload', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GenerateModel.postGenerateUploadHeaders,
    body: GenerateModel.postGenerateUploadBody,
    response: {
      200: GenerateModel.postGenerateUploadResponse200,
      400: GenerateModel.postGenerateUploadResponse400,
      429: GenerateModel.postGenerateUploadResponse429,
      500: GenerateModel.postGenerateUploadResponse500,
    },
    detail: {
      tags: ['generate'],
      operationId: 'postGenerateUpload',
      security: [{ apiKey: [], bearerAuth: [] }],
    },
  })
  .post('/generate/url', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GenerateModel.postGenerateUrlHeaders,
    body: GenerateModel.postGenerateUrlBody,
    response: {
      200: GenerateModel.postGenerateUrlResponse200,
      400: GenerateModel.postGenerateUrlResponse400,
      429: GenerateModel.postGenerateUrlResponse429,
      500: GenerateModel.postGenerateUrlResponse500,
    },
    detail: {
      tags: ['generate'],
      operationId: 'postGenerateUrl',
      security: [{ apiKey: [], bearerAuth: [] }],
    },
  })
  .post('/generate/user', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GenerateModel.postGenerateUserHeaders,
    body: GenerateModel.postGenerateUserBody,
    response: {
      200: GenerateModel.postGenerateUserResponse200,
      400: GenerateModel.postGenerateUserResponse400,
      429: GenerateModel.postGenerateUserResponse429,
      500: GenerateModel.postGenerateUserResponse500,
    },
    detail: {
      tags: ['generate'],
      operationId: 'postGenerateUser',
      security: [{ apiKey: [], bearerAuth: [] }],
    },
  })
