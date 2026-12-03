import { Elysia } from 'elysia'
import {
  InputVerifyHashSchema,
  OutputBooleanSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { VerifyhashModel } from './model'

export const verifyhash = new Elysia()
  .model({
    InputVerifyHash: InputVerifyHashSchema,
    OutputBoolean: OutputBooleanSchema,
    OutputString: OutputStringSchema,
  })
  .post('/VerifyHash', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputVerifyHash',
    response: { 200: 'OutputBoolean', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Verify hash',
      description: 'Verify a hashed value against the original source string',
      operationId: 'VerifyHash',
    },
  })
