import { Elysia } from 'elysia'
import {
  InputSplitStringSchema,
  OutputStringSchema,
  OutputStringArraySchema,
} from '../../components/schemas'
import { SplitstringModel } from './model'

export const splitstring = new Elysia()
  .model({
    InputSplitString: InputSplitStringSchema,
    OutputString: OutputStringSchema,
    OutputStringArray: OutputStringArraySchema,
  })
  .post('/SplitString', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputSplitString',
    response: { 200: 'OutputStringArray', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Split string',
      description: 'Split a string based upon one or more characters',
      operationId: 'SplitString',
    },
  })
