import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PublicPropertyValidationRuleUpdateSchema } from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/property-validations/2026-09/:objectTypeId',
    sValidator('param', type({ objectTypeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/property-validations/2026-09/:objectTypeId/:propertyName',
    sValidator('param', type({ objectTypeId: 'string', propertyName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/property-validations/2026-09/:objectTypeId/:propertyName/rule-type/:ruleType',
    sValidator(
      'param',
      type({
        objectTypeId: 'string',
        propertyName: 'string',
        ruleType: type.enumerated(
          'AFTER_DATETIME_DURATION',
          'AFTER_DURATION',
          'ALPHANUMERIC',
          'BEFORE_DATETIME_DURATION',
          'BEFORE_DURATION',
          'DAYS_OF_WEEK',
          'DECIMAL',
          'DOMAIN',
          'EMAIL',
          'EMAIL_ALLOWED_DOMAINS',
          'EMAIL_BLOCKED_DOMAINS',
          'END_DATE',
          'END_DATETIME',
          'FORMAT',
          'MAX_LENGTH',
          'MAX_NUMBER',
          'MIN_LENGTH',
          'MIN_NUMBER',
          'PHONE_NUMBER_WITH_EXPLICIT_COUNTRY_CODE',
          'REGEX',
          'SPECIAL_CHARACTERS',
          'START_DATE',
          'START_DATETIME',
          'URL',
          'URL_ALLOWED_DOMAINS',
          'URL_BLOCKED_DOMAINS',
          'WHITESPACE',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/property-validations/2026-09/:objectTypeId/:propertyName/rule-type/:ruleType',
    sValidator(
      'param',
      type({
        objectTypeId: 'string',
        propertyName: 'string',
        ruleType: type.enumerated(
          'AFTER_DATETIME_DURATION',
          'AFTER_DURATION',
          'ALPHANUMERIC',
          'BEFORE_DATETIME_DURATION',
          'BEFORE_DURATION',
          'DAYS_OF_WEEK',
          'DECIMAL',
          'DOMAIN',
          'EMAIL',
          'EMAIL_ALLOWED_DOMAINS',
          'EMAIL_BLOCKED_DOMAINS',
          'END_DATE',
          'END_DATETIME',
          'FORMAT',
          'MAX_LENGTH',
          'MAX_NUMBER',
          'MIN_LENGTH',
          'MIN_NUMBER',
          'PHONE_NUMBER_WITH_EXPLICIT_COUNTRY_CODE',
          'REGEX',
          'SPECIAL_CHARACTERS',
          'START_DATE',
          'START_DATETIME',
          'URL',
          'URL_ALLOWED_DOMAINS',
          'URL_BLOCKED_DOMAINS',
          'WHITESPACE',
        ),
      }),
    ),
    sValidator('json', PublicPropertyValidationRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
