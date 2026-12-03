import { Elysia } from 'elysia'
import { ErrorSchema, FlagsSchema } from '../../components/schemas'
import { FlagsModel } from './model'

export const flags = new Elysia()
  .model({ Error: ErrorSchema, Flags: FlagsSchema })
  .get('/flags', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: FlagsModel.GetFlagsHeaders,
    response: { 200: 'Flags', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Return the feature flags for the currently authenticated user',
      operationId: 'GetFlags',
    },
  })
