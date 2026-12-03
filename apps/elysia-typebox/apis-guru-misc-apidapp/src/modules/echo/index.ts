import { Elysia } from 'elysia'
import { EmptySchema } from '../../components/schemas'
import { EchoModel } from './model'

export const echo = new Elysia()
  .model({ Empty: EmptySchema })
  .options('/echo', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsEcho' },
  })
