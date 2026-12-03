import { Elysia } from 'elysia'
import { StatusSchema } from '../../components/schemas'
import { StatusPhpModel } from './model'

export const statusPhp = new Elysia()
  .model({ Status: StatusSchema })
  .get('/status.php', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Status' },
    detail: { tags: [], operationId: 'get-status' },
  })
