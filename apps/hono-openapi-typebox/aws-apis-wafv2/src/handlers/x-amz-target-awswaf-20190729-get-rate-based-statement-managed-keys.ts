import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  GetRateBasedStatementManagedKeysResponseSchema,
  GetRateBasedStatementManagedKeysRequestSchema,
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

export const xAmzTargetAwswaf20190729GetRateBasedStatementManagedKeysHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys',
  describeRoute({
    operationId: 'GetRateBasedStatementManagedKeys',
    description:
      "<p>Retrieves the keys that are currently blocked by a rate-based rule instance. The maximum number of managed keys that can be blocked for a single rate-based rule instance is 10,000. If more than 10,000 addresses exceed the rate limit, those with the highest rates are blocked.</p> <p>For a rate-based rule that you've defined inside a rule group, provide the name of the rule group reference statement in your request, in addition to the rate-based rule name and the web ACL name. </p> <p>WAF monitors web requests and manages keys independently for each unique combination of web ACL, optional rule group, and rate-based rule. For example, if you define a rate-based rule inside a rule group, and then use the rule group in a web ACL, WAF monitors web requests and manages keys for that web ACL, rule group reference statement, and rate-based rule instance. If you use the same rule group in a second web ACL, WAF monitors web requests and manages keys for this second usage completely independent of your first. </p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetRateBasedStatementManagedKeysResponseSchema)),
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
        description: 'WAFNonexistentItemException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFNonexistentItemExceptionSchema)),
          },
        },
      },
      '483': {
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
        'x-amz-target': Type.Literal('AWSWAF_20190729.GetRateBasedStatementManagedKeys'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetRateBasedStatementManagedKeysRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
