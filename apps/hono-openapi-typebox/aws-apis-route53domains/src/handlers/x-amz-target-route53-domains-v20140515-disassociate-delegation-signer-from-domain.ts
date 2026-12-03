import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInputSchema,
  OperationLimitExceededSchema,
  UnsupportedTLDSchema,
  DuplicateRequestSchema,
  TLDRulesViolationSchema,
  DisassociateDelegationSignerFromDomainResponseSchema,
  DisassociateDelegationSignerFromDomainRequestSchema,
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

export const xAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain',
    describeRoute({
      operationId: 'DisassociateDelegationSignerFromDomain',
      description:
        'Deletes a delegation signer (DS) record in the registry zone for this domain name.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DisassociateDelegationSignerFromDomainResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'DuplicateRequest',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DuplicateRequestSchema)) },
          },
        },
        '481': {
          description: 'InvalidInput',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputSchema)) },
          },
        },
        '482': {
          description: 'OperationLimitExceeded',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OperationLimitExceededSchema)),
            },
          },
        },
        '483': {
          description: 'TLDRulesViolation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TLDRulesViolationSchema)) },
          },
        },
        '484': {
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
          'x-amz-target': Type.Literal(
            'Route53Domains_v20140515.DisassociateDelegationSignerFromDomain',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DisassociateDelegationSignerFromDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
