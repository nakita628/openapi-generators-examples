import { Elysia } from 'elysia'
import { EmptySchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ Empty: EmptySchema })
  .options('/', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'options' },
  })
