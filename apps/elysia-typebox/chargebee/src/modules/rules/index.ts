import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  RuleSchema,
} from '../../components/schemas'
import { RulesModel } from './model'

export const rules = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    Rule: RuleSchema,
  })
  .get('/rules/:rule-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RulesModel.retrieve_rule_dataParams,
    headers: RulesModel.retrieve_rule_dataHeaders,
    response: {
      200: RulesModel.retrieve_rule_dataResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['rules'],
      summary: 'Retrieve rule data',
      operationId: 'retrieve_rule_data',
      security: [{ BasicAuth: [] }],
    },
  })
