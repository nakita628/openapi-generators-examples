import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmPropertyValidations202609ObjectTypeIdCrmV3PropertyValidationsObjectTypeIdParams: t.Object({
    objectTypeId: t.String({ example: null }),
  }),
  getCrmPropertyValidations202609ObjectTypeIdPropertyNameCrmV3PropertyValidationsObjectTypeIdPropertyNameParams:
    t.Object({
      objectTypeId: t.String({ example: null }),
      propertyName: t.String({ example: null }),
    }),
  getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeCrmV3PropertyValidationsObjectTypeIdPropertyNameRuleTypeRuleTypeParams:
    t.Object({
      objectTypeId: t.String({ example: null }),
      propertyName: t.String({ example: null }),
      ruleType: t.UnionEnum(
        [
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
        ],
        { example: null, default: undefined },
      ),
    }),
  putCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeCrmV3PropertyValidationsObjectTypeIdPropertyNameRuleTypeRuleTypeParams:
    t.Object({
      objectTypeId: t.String({ example: null }),
      propertyName: t.String({ example: null }),
      ruleType: t.UnionEnum(
        [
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
        ],
        { example: null, default: undefined },
      ),
    }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
