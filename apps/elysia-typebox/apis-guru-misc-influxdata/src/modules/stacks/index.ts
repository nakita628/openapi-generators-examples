import { Elysia, t } from 'elysia'
import { ErrorSchema, StackSchema, TemplateKindSchema } from '../../components/schemas'
import { StacksModel } from './model'

export const stacks = new Elysia()
  .model({ Error: ErrorSchema, Stack: StackSchema, TemplateKind: TemplateKindSchema })
  .get('/stacks', ({ query }) => { throw new Error('Not implemented') }, {
    query: StacksModel.ListStacksQuery,
    response: { 200: StacksModel.ListStacksResponse200, default: 'Error' },
    detail: {
      tags: ['InfluxDB Templates'],
      summary: 'List all installed InfluxDB templates',
      operationId: 'ListStacks',
    },
  })
  .post('/stacks', ({ body }) => { throw new Error('Not implemented') }, {
    body: StacksModel.CreateStackBody,
    response: { 201: 'Stack', default: 'Error' },
    detail: {
      tags: ['InfluxDB Templates'],
      summary: 'Create a new stack',
      operationId: 'CreateStack',
    },
  })
  .get('/stacks/:stack_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StacksModel.ReadStackParams,
    response: { 200: 'Stack', default: 'Error' },
    detail: { tags: ['InfluxDB Templates'], summary: 'Retrieve a stack', operationId: 'ReadStack' },
  })
  .delete('/stacks/:stack_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StacksModel.DeleteStackParams,
    query: StacksModel.DeleteStackQuery,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['InfluxDB Templates'],
      summary: 'Delete a stack and associated resources',
      operationId: 'DeleteStack',
    },
  })
  .patch('/stacks/:stack_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StacksModel.UpdateStackParams,
    body: StacksModel.UpdateStackBody,
    response: { 200: 'Stack', default: 'Error' },
    detail: {
      tags: ['InfluxDB Templates'],
      summary: 'Update an InfluxDB Stack',
      operationId: 'UpdateStack',
    },
  })
  .post('/stacks/:stack_id/uninstall', ({ params }) => { throw new Error('Not implemented') }, {
    params: StacksModel.UninstallStackParams,
    response: { 200: 'Stack', default: 'Error' },
    detail: {
      tags: ['InfluxDB Templates'],
      summary: 'Uninstall an InfluxDB Stack',
      operationId: 'UninstallStack',
    },
  })
