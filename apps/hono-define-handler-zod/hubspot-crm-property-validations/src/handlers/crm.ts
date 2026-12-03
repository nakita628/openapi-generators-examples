import { Hono } from 'hono'
import {
  getCrmPropertyValidations202609ObjectTypeIdHandler,
  getCrmPropertyValidations202609ObjectTypeIdPropertyNameHandler,
  getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeHandler,
  putCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/property-validations/2026-09/:objectTypeId',
    getCrmPropertyValidations202609ObjectTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/property-validations/2026-09/:objectTypeId/:propertyName',
    getCrmPropertyValidations202609ObjectTypeIdPropertyNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/property-validations/2026-09/:objectTypeId/:propertyName/rule-type/:ruleType',
    getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/crm/property-validations/2026-09/:objectTypeId/:propertyName/rule-type/:ruleType',
    putCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
