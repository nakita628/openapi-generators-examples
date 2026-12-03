import { Elysia, t } from 'elysia'
import { ErrorSchema, StackSchema, TemplateKindSchema } from '../../components/schemas'
import { StacksModel } from './model'

export const stacks = new Elysia()
  .model({ Error: ErrorSchema, Stack: StackSchema, TemplateKind: TemplateKindSchema })
  .get('/stacks', ({ query }) => { throw new Error('Not implemented') }, {
    query: StacksModel.ListStacksQuery,
    response: {
      200: StacksModel.ListStacksResponse200,
      400: 'Error',
      401: StacksModel.ListStacksResponse401,
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Templates'],
      summary: 'List installed stacks',
      description:
        'Lists installed InfluxDB stacks.\n\nTo limit stacks in the response, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all installed stacks\nfor the organization.\n\n#### Related guides\n\n- [View InfluxDB stacks](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/).\n',
      operationId: 'ListStacks',
    },
  })
  .post('/stacks', ({ body }) => { throw new Error('Not implemented') }, {
    body: StacksModel.CreateStackBody,
    response: {
      201: 'Stack',
      401: StacksModel.CreateStackResponse401,
      422: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Templates'],
      summary: 'Create a stack',
      description:
        'Creates or initializes a stack.\n\nUse this endpoint to _manually_ initialize a new stack with the following\noptional information:\n\n  - Stack name\n  - Stack description\n  - URLs for template manifest files\n\nTo automatically create a stack when applying templates,\nuse the [/api/v2/templates/apply endpoint](#operation/ApplyTemplate).\n\n#### Required permissions\n\n- `write` permission for the organization\n\n#### Related guides\n\n- [Initialize an InfluxDB stack](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/init/).\n- [Use InfluxDB templates](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#apply-templates-to-an-influxdb-instance).\n',
      operationId: 'CreateStack',
    },
  })
  .get('/stacks/:stack_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StacksModel.ReadStackParams,
    response: { 200: 'Stack', default: 'Error' },
    detail: { tags: ['Templates'], summary: 'Retrieve a stack', operationId: 'ReadStack' },
  })
  .delete('/stacks/:stack_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StacksModel.DeleteStackParams,
    query: StacksModel.DeleteStackQuery,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Templates'],
      summary: 'Delete a stack and associated resources',
      operationId: 'DeleteStack',
    },
  })
  .patch('/stacks/:stack_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StacksModel.UpdateStackParams,
    body: StacksModel.UpdateStackBody,
    response: { 200: 'Stack', default: 'Error' },
    detail: { tags: ['Templates'], summary: 'Update a stack', operationId: 'UpdateStack' },
  })
  .post('/stacks/:stack_id/uninstall', ({ params }) => { throw new Error('Not implemented') }, {
    params: StacksModel.UninstallStackParams,
    response: { 200: 'Stack', default: 'Error' },
    detail: { tags: ['Templates'], summary: 'Uninstall a stack', operationId: 'UninstallStack' },
  })
