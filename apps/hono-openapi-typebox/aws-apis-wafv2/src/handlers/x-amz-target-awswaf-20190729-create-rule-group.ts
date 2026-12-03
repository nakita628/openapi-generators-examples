import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFUnavailableEntityExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFLimitsExceededExceptionSchema,
  WAFSubscriptionNotFoundExceptionSchema,
  WAFDuplicateItemExceptionSchema,
  WAFOptimisticLockExceptionSchema,
  WAFTagOperationExceptionSchema,
  WAFTagOperationInternalErrorExceptionSchema,
  CreateRuleGroupResponseSchema,
  CreateRuleGroupRequestSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const xAmzTargetAwswaf20190729CreateRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup',
  describeRoute({
    operationId: 'CreateRuleGroup',
    description:
      '<p>Creates a <a>RuleGroup</a> per the specifications provided. </p> <p> A rule group defines a collection of rules to inspect and control web requests that you can use in a <a>WebACL</a>. When you create a rule group, you define an immutable capacity limit. If you update a rule group, you must stay within the capacity. This allows others to reuse the rule group with confidence in its capacity requirements. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateRuleGroupResponseSchema)),
          },
        },
      },
      '480': {
        description: 'WAFInternalErrorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFInternalErrorExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'WAFInvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFInvalidParameterExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'WAFDuplicateItemException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFDuplicateItemExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'WAFOptimisticLockException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFOptimisticLockExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'WAFLimitsExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFLimitsExceededExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'WAFUnavailableEntityException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFUnavailableEntityExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'WAFTagOperationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFTagOperationExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'WAFTagOperationInternalErrorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFTagOperationInternalErrorExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'WAFSubscriptionNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFSubscriptionNotFoundExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'WAFNonexistentItemException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFNonexistentItemExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'WAFInvalidOperationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFInvalidOperationExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('AWSWAF_20190729.CreateRuleGroup'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateRuleGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
