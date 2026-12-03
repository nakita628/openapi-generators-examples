import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInputSchema,
  OperationLimitExceededSchema,
  UnsupportedTLDSchema,
  GetContactReachabilityStatusResponseSchema,
  GetContactReachabilityStatusRequestSchema,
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

export const xAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus',
  describeRoute({
    operationId: 'GetContactReachabilityStatus',
    description:
      '<p>For operations that require confirmation that the email address for the registrant contact is valid, such as registering a new domain, this operation returns information about whether the registrant contact has responded.</p> <p>If you want us to resend the email, use the <code>ResendContactReachabilityEmail</code> operation.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetContactReachabilityStatusResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidInput',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputSchema)) },
        },
      },
      '481': {
        description: 'OperationLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationLimitExceededSchema)),
          },
        },
      },
      '482': {
        description: 'UnsupportedTLD',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UnsupportedTLDSchema)) },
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
        'x-amz-target': Type.Literal('Route53Domains_v20140515.GetContactReachabilityStatus'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetContactReachabilityStatusRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
