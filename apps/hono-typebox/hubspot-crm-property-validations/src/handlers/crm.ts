import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PublicPropertyValidationRuleUpdateSchema } from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/property-validations/2026-09/:objectTypeId',
    tbValidator('param', Type.Object({ objectTypeId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/property-validations/2026-09/:objectTypeId/:propertyName',
    tbValidator(
      'param',
      Type.Object({
        objectTypeId: Type.String({ examples: [null] }),
        propertyName: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/property-validations/2026-09/:objectTypeId/:propertyName/rule-type/:ruleType',
    tbValidator(
      'param',
      Type.Object({
        objectTypeId: Type.String({ examples: [null] }),
        propertyName: Type.String({ examples: [null] }),
        ruleType: Type.Union(
          [
            Type.Literal('AFTER_DATETIME_DURATION'),
            Type.Literal('AFTER_DURATION'),
            Type.Literal('ALPHANUMERIC'),
            Type.Literal('BEFORE_DATETIME_DURATION'),
            Type.Literal('BEFORE_DURATION'),
            Type.Literal('DAYS_OF_WEEK'),
            Type.Literal('DECIMAL'),
            Type.Literal('DOMAIN'),
            Type.Literal('EMAIL'),
            Type.Literal('EMAIL_ALLOWED_DOMAINS'),
            Type.Literal('EMAIL_BLOCKED_DOMAINS'),
            Type.Literal('END_DATE'),
            Type.Literal('END_DATETIME'),
            Type.Literal('FORMAT'),
            Type.Literal('MAX_LENGTH'),
            Type.Literal('MAX_NUMBER'),
            Type.Literal('MIN_LENGTH'),
            Type.Literal('MIN_NUMBER'),
            Type.Literal('PHONE_NUMBER_WITH_EXPLICIT_COUNTRY_CODE'),
            Type.Literal('REGEX'),
            Type.Literal('SPECIAL_CHARACTERS'),
            Type.Literal('START_DATE'),
            Type.Literal('START_DATETIME'),
            Type.Literal('URL'),
            Type.Literal('URL_ALLOWED_DOMAINS'),
            Type.Literal('URL_BLOCKED_DOMAINS'),
            Type.Literal('WHITESPACE'),
          ],
          { examples: [null] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/property-validations/2026-09/:objectTypeId/:propertyName/rule-type/:ruleType',
    tbValidator(
      'param',
      Type.Object({
        objectTypeId: Type.String({ examples: [null] }),
        propertyName: Type.String({ examples: [null] }),
        ruleType: Type.Union(
          [
            Type.Literal('AFTER_DATETIME_DURATION'),
            Type.Literal('AFTER_DURATION'),
            Type.Literal('ALPHANUMERIC'),
            Type.Literal('BEFORE_DATETIME_DURATION'),
            Type.Literal('BEFORE_DURATION'),
            Type.Literal('DAYS_OF_WEEK'),
            Type.Literal('DECIMAL'),
            Type.Literal('DOMAIN'),
            Type.Literal('EMAIL'),
            Type.Literal('EMAIL_ALLOWED_DOMAINS'),
            Type.Literal('EMAIL_BLOCKED_DOMAINS'),
            Type.Literal('END_DATE'),
            Type.Literal('END_DATETIME'),
            Type.Literal('FORMAT'),
            Type.Literal('MAX_LENGTH'),
            Type.Literal('MAX_NUMBER'),
            Type.Literal('MIN_LENGTH'),
            Type.Literal('MIN_NUMBER'),
            Type.Literal('PHONE_NUMBER_WITH_EXPLICIT_COUNTRY_CODE'),
            Type.Literal('REGEX'),
            Type.Literal('SPECIAL_CHARACTERS'),
            Type.Literal('START_DATE'),
            Type.Literal('START_DATETIME'),
            Type.Literal('URL'),
            Type.Literal('URL_ALLOWED_DOMAINS'),
            Type.Literal('URL_BLOCKED_DOMAINS'),
            Type.Literal('WHITESPACE'),
          ],
          { examples: [null] },
        ),
      }),
    ),
    tbValidator('json', PublicPropertyValidationRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
