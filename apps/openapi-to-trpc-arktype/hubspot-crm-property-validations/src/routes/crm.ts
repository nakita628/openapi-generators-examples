import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema,
  CollectionResponsePublicPropertyValidationRuleNoPagingSchema,
  PublicPropertyValidationRuleSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmPropertyValidations202609ObjectTypeId: t.procedure
    .input(type({ objectTypeId: 'string' }))
    .output(CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPropertyValidations202609ObjectTypeIdPropertyName: t.procedure
    .input(type({ objectTypeId: 'string', propertyName: 'string' }))
    .output(CollectionResponsePublicPropertyValidationRuleNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType: t.procedure
    .input(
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
    )
    .output(PublicPropertyValidationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType: t.procedure
    .input(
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
        ruleArguments: type('string[]').describe(
          'A list of arguments that define the constraints for the validation rule.',
        ),
        'shouldApplyNormalization?': type('boolean').describe(
          'A boolean indicating whether normalization should be applied to the property value as part of the validation process.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
