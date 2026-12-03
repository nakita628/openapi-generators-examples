import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInputSchema,
  UnsupportedTLDSchema,
  GetDomainDetailResponseSchema,
  GetDomainDetailRequestSchema,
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

export const xAmzTargetRoute53DomainsV20140515GetDomainDetailHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail',
  describeRoute({
    operationId: 'GetDomainDetail',
    description:
      'This operation returns detailed information about a specified domain that is associated with the current Amazon Web Services account. Contact information for the domain is also returned as part of the output.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetDomainDetailResponseSchema)),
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
        'x-amz-target': Type.Literal('Route53Domains_v20140515.GetDomainDetail'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetDomainDetailRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
