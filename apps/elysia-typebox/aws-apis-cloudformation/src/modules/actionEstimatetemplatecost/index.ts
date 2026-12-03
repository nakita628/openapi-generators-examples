import { Elysia, t } from 'elysia'
import {
  ParameterSchema,
  ParameterKeySchema,
  ParameterValueSchema,
  UsePreviousValueSchema,
} from '../../components/schemas'
import { ActionEstimatetemplatecostModel } from './model'

export const actionEstimatetemplatecost = new Elysia()
  .model({
    Parameter: ParameterSchema,
    ParameterKey: ParameterKeySchema,
    ParameterValue: ParameterValueSchema,
    UsePreviousValue: UsePreviousValueSchema,
  })
  .get('/#Action=EstimateTemplateCost', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEstimatetemplatecostModel.GET_EstimateTemplateCostQuery,
    headers: ActionEstimatetemplatecostModel.GET_EstimateTemplateCostHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns the estimated monthly cost of a template. The return value is an Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template.',
      operationId: 'GET_EstimateTemplateCost',
    },
  })
  .post('/#Action=EstimateTemplateCost', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEstimatetemplatecostModel.POST_EstimateTemplateCostQuery,
    headers: ActionEstimatetemplatecostModel.POST_EstimateTemplateCostHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns the estimated monthly cost of a template. The return value is an Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template.',
      operationId: 'POST_EstimateTemplateCost',
    },
  })
