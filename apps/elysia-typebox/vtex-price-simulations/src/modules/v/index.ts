import { Elysia } from 'elysia'
import { VModel } from './model'

export const v = new Elysia()
  .post('/_v/custom-prices/rules', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VModel.post_vCustomPricesRulesHeaders,
    body: VModel.post_vCustomPricesRulesBody,
    response: { 200: VModel.post_vCustomPricesRulesResponse200 },
    detail: {
      tags: ['Price Association'],
      summary: 'Create price association',
      description: 'Creates a new price association for a shopping scenario',
      operationId: 'post_vCustomPricesRules',
    },
  })
  .get('/_v/custom-prices/rules/:priceAssociationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VModel.get_vCustomPricesRulesByPriceAssociationIdParams,
    headers: VModel.get_vCustomPricesRulesByPriceAssociationIdHeaders,
    response: { 200: VModel.get_vCustomPricesRulesByPriceAssociationIdResponse200 },
    detail: {
      tags: ['Price Association'],
      summary: 'Get price association by ID',
      description: 'Retrieves price association for a shopping scenario by its ID',
      operationId: 'get_vCustomPricesRulesByPriceAssociationId',
    },
  })
  .put('/_v/custom-prices/rules/:priceAssociationId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VModel.put_vCustomPricesRulesByPriceAssociationIdParams,
    headers: VModel.put_vCustomPricesRulesByPriceAssociationIdHeaders,
    body: VModel.put_vCustomPricesRulesByPriceAssociationIdBody,
    response: { 200: VModel.put_vCustomPricesRulesByPriceAssociationIdResponse200 },
    detail: {
      tags: ['Price Association'],
      summary: 'Update price association by ID',
      description: 'Updates a price association for a shopping scenario by its ID',
      operationId: 'put_vCustomPricesRulesByPriceAssociationId',
    },
  })
  .delete('/_v/custom-prices/rules/:priceAssociationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VModel.delete_vCustomPricesRulesByPriceAssociationIdParams,
    headers: VModel.delete_vCustomPricesRulesByPriceAssociationIdHeaders,
    response: { 200: VModel.delete_vCustomPricesRulesByPriceAssociationIdResponse200 },
    detail: {
      tags: ['Price Association'],
      summary: 'Disassociate price association by ID',
      description: 'Disassociates a price association from a shopping scenario by its ID',
      operationId: 'delete_vCustomPricesRulesByPriceAssociationId',
    },
  })
  .get('/_v/custom-prices/session/schema', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: VModel.get_vCustomPricesSessionSchemaHeaders,
    response: { 200: VModel.get_vCustomPricesSessionSchemaResponse200 },
    detail: {
      tags: ['Custom Prices'],
      summary: 'Get custom prices schema',
      description: 'Retrieves all custom price for all shopping scenarios',
      operationId: 'get_vCustomPricesSessionSchema',
    },
  })
  .post('/_v/custom-prices/session/schema', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VModel.post_vCustomPricesSessionSchemaHeaders,
    body: VModel.post_vCustomPricesSessionSchemaBody,
    response: { 200: VModel.post_vCustomPricesSessionSchemaResponse200 },
    detail: {
      tags: ['Custom Prices'],
      summary: 'Create or Update custom prices schema',
      description: 'Creates a new custom price for a shopping scenario or updates an existing one',
      operationId: 'post_vCustomPricesSessionSchema',
    },
  })
