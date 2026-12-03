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
  CustomFieldConfigSchema,
} from '../../components/schemas'
import { CustomFieldConfigsModel } from './model'

export const customFieldConfigs = new Elysia()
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
    CustomFieldConfig: CustomFieldConfigSchema,
  })
  .get('/custom_field_configs/retrieve', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CustomFieldConfigsModel.retrieve_the_meta_dataQuery,
    headers: CustomFieldConfigsModel.retrieve_the_meta_dataHeaders,
    response: {
      200: CustomFieldConfigsModel.retrieve_the_meta_dataResponse200,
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
      tags: ['custom_field_configs'],
      summary: 'Retrieve a custom field configuration',
      description:
        'Retrieves the configuration for the [custom field](/docs/api/advanced-features#custom-fields) that matches the specified entity type and API name.\n',
      operationId: 'retrieve_the_meta_data',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/custom_field_configs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CustomFieldConfigsModel.list_custom_field_configsQuery,
    headers: CustomFieldConfigsModel.list_custom_field_configsHeaders,
    response: {
      200: CustomFieldConfigsModel.list_custom_field_configsResponse200,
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
      tags: ['custom_field_configs'],
      summary: 'List custom field configurations',
      description:
        'Lists the configurations for all [custom fields](/docs/api/advanced-features#custom-fields) defined for the specified entity type.\n',
      operationId: 'list_custom_field_configs',
      security: [{ BasicAuth: [] }],
    },
  })
