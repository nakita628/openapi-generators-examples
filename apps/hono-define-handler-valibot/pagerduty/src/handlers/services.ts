import { Hono } from 'hono'
import {
  getServicesHandler,
  postServicesHandler,
  getServicesIdHandler,
  putServicesIdHandler,
  deleteServicesIdHandler,
  getServicesIdAuditRecordsHandler,
  getServicesIdChangeEventsHandler,
  postServicesIdIntegrationsHandler,
  getServicesIdIntegrationsIntegrationIdHandler,
  putServicesIdIntegrationsIntegrationIdHandler,
  getServicesIdRulesHandler,
  postServicesIdRulesHandler,
  postServicesIdRulesConvertHandler,
  getServicesIdRulesRuleIdHandler,
  putServicesIdRulesRuleIdHandler,
  deleteServicesIdRulesRuleIdHandler,
  getServicesCustomFieldsHandler,
  postServicesCustomFieldsHandler,
  getServicesCustomFieldsFieldIdHandler,
  putServicesCustomFieldsFieldIdHandler,
  deleteServicesCustomFieldsFieldIdHandler,
  getServicesCustomFieldsFieldIdFieldOptionsHandler,
  postServicesCustomFieldsFieldIdFieldOptionsHandler,
  getServicesCustomFieldsFieldIdFieldOptionsFieldOptionIdHandler,
  putServicesCustomFieldsFieldIdFieldOptionsFieldOptionIdHandler,
  deleteServicesCustomFieldsFieldIdFieldOptionsFieldOptionIdHandler,
  getServicesIdCustomFieldsValuesHandler,
  putServicesIdCustomFieldsValuesHandler,
  getServicesIdEnablementsHandler,
  putServicesIdEnablementsFeatureNameHandler,
} from '../routes'

export const servicesHandler = new Hono()
  .get(
    '/services',
    getServicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services',
    postServicesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:id',
    getServicesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/services/:id',
    putServicesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/services/:id',
    deleteServicesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:id/audit/records',
    getServicesIdAuditRecordsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:id/change_events',
    getServicesIdChangeEventsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:id/integrations',
    postServicesIdIntegrationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:id/integrations/:integration_id',
    getServicesIdIntegrationsIntegrationIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/services/:id/integrations/:integration_id',
    putServicesIdIntegrationsIntegrationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:id/rules',
    getServicesIdRulesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:id/rules',
    postServicesIdRulesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:id/rules/convert',
    postServicesIdRulesConvertHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:id/rules/:rule_id',
    getServicesIdRulesRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/services/:id/rules/:rule_id',
    putServicesIdRulesRuleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/services/:id/rules/:rule_id',
    deleteServicesIdRulesRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/custom_fields',
    getServicesCustomFieldsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/custom_fields',
    postServicesCustomFieldsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/custom_fields/:field_id',
    getServicesCustomFieldsFieldIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/services/custom_fields/:field_id',
    putServicesCustomFieldsFieldIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/services/custom_fields/:field_id',
    deleteServicesCustomFieldsFieldIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/custom_fields/:field_id/field_options',
    getServicesCustomFieldsFieldIdFieldOptionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/custom_fields/:field_id/field_options',
    postServicesCustomFieldsFieldIdFieldOptionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/custom_fields/:field_id/field_options/:field_option_id',
    getServicesCustomFieldsFieldIdFieldOptionsFieldOptionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/services/custom_fields/:field_id/field_options/:field_option_id',
    putServicesCustomFieldsFieldIdFieldOptionsFieldOptionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/services/custom_fields/:field_id/field_options/:field_option_id',
    deleteServicesCustomFieldsFieldIdFieldOptionsFieldOptionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/services/:id/custom_fields/values',
    getServicesIdCustomFieldsValuesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/services/:id/custom_fields/values',
    putServicesIdCustomFieldsValuesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:id/enablements',
    getServicesIdEnablementsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/services/:id/enablements/:feature_name',
    putServicesIdEnablementsFeatureNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
