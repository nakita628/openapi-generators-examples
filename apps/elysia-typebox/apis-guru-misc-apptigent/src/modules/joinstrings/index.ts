import { Elysia } from 'elysia'
import { InputJoinStringsSchema, OutputStringSchema } from '../../components/schemas'
import { JoinstringsModel } from './model'

export const joinstrings = new Elysia()
  .model({ InputJoinStrings: InputJoinStringsSchema, OutputString: OutputStringSchema })
  .post('/JoinStrings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputJoinStrings',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Join strings',
      description: 'Join a collection of strings',
      operationId: 'JoinStrings',
    },
  })
