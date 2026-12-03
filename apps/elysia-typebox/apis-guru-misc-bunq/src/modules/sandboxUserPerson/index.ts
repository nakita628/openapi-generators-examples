import { Elysia } from 'elysia'
import {
  BunqIdSchema,
  ErrorSchema,
  SandboxUserPersonSchema,
  SandboxUserPersonCreateSchema,
} from '../../components/schemas'
import { SandboxUserPersonModel } from './model'

export const sandboxUserPerson = new Elysia()
  .model({
    BunqId: BunqIdSchema,
    Error: ErrorSchema,
    SandboxUserPerson: SandboxUserPersonSchema,
    SandboxUserPersonCreate: SandboxUserPersonCreateSchema,
  })
  .post('/sandbox-user-person', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SandboxUserPersonModel.CREATE_SandboxUserPersonHeaders,
    body: 'SandboxUserPerson',
    response: {
      200: 'SandboxUserPersonCreate',
      400: SandboxUserPersonModel.CREATE_SandboxUserPersonResponse400,
    },
    detail: {
      tags: ['sandbox-user-person'],
      description: 'Used to create a sandbox userPerson.',
      operationId: 'CREATE_SandboxUserPerson',
    },
  })
