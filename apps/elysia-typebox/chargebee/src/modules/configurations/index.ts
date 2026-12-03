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
  ConfigurationSchema,
} from '../../components/schemas'
import { ConfigurationsModel } from './model'

export const configurations = new Elysia()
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
    Configuration: ConfigurationSchema,
  })
  .get('/configurations', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ConfigurationsModel.list_site_configurationsHeaders,
    response: {
      200: ConfigurationsModel.list_site_configurationsResponse200,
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
      tags: ['configurations'],
      summary: 'List site configurations',
      description: 'Returns a list of your domain and product catalog version details.\n',
      operationId: 'list_site_configurations',
      security: [{ BasicAuth: [] }],
    },
  })
