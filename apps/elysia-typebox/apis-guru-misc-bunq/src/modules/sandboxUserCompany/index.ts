import { Elysia } from 'elysia'
import {
  BunqIdSchema,
  ErrorSchema,
  SandboxUserCompanySchema,
  SandboxUserCompanyCreateSchema,
} from '../../components/schemas'
import { SandboxUserCompanyModel } from './model'

export const sandboxUserCompany = new Elysia()
  .model({
    BunqId: BunqIdSchema,
    Error: ErrorSchema,
    SandboxUserCompany: SandboxUserCompanySchema,
    SandboxUserCompanyCreate: SandboxUserCompanyCreateSchema,
  })
  .post('/sandbox-user-company', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SandboxUserCompanyModel.CREATE_SandboxUserCompanyHeaders,
    body: 'SandboxUserCompany',
    response: {
      200: 'SandboxUserCompanyCreate',
      400: SandboxUserCompanyModel.CREATE_SandboxUserCompanyResponse400,
    },
    detail: {
      tags: ['sandbox-user-company'],
      description: 'Used to create a sandbox userCompany.',
      operationId: 'CREATE_SandboxUserCompany',
    },
  })
