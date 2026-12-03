import { Elysia } from 'elysia'
import { ErrorModelSchema } from '../../components/schemas'
import { TemplateModel } from './model'

export const template = new Elysia()
  .model({ ErrorModel: ErrorModelSchema })
  .get('/Template/:DtoDataType', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TemplateModel.GetTemplateModelParams,
    headers: TemplateModel.GetTemplateModelHeaders,
    response: {
      200: TemplateModel.GetTemplateModelResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Templates'],
      summary: 'Get the object template',
      description: 'Returns a template instance of the specified data type',
      operationId: 'GetTemplateModel',
    },
  })
