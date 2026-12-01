import { Elysia } from 'elysia'
import { AttachModuleResponseSchema } from '../../components/schemas'
import { ModuleModel } from './model'

export const module = new Elysia()
  .model({ AttachModuleResponse: AttachModuleResponseSchema })
  .post('/module/auth/v1/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: ModuleModel.attachModuleBody,
    response: { 200: 'AttachModuleResponse' },
    detail: {
      tags: ['line-module-attach'],
      description: 'Attach by operation of the module channel provider',
      operationId: 'attachModule',
    },
  })
