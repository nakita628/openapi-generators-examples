import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PartnerIntegrationOutputMessageSchema,
  PartnerNotFoundFaultSchema,
  ClusterNotFoundFaultSchema,
  UnauthorizedPartnerIntegrationFaultSchema,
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

export const actionUpdatePartnerStatusHandler = new Hono()
  .get(
    '/#Action=UpdatePartnerStatus',
    describeRoute({
      operationId: 'GET_UpdatePartnerStatus',
      description: 'Updates the status of a partner integration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PartnerIntegrationOutputMessageSchema)),
            },
          },
        },
        '480': {
          description: 'PartnerNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(PartnerNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'UnauthorizedPartnerIntegrationFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UnauthorizedPartnerIntegrationFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          AccountId: Type.String({ pattern: '^[0-9]+$', minLength: 12, maxLength: 12 }),
          ClusterIdentifier: Type.String({ pattern: '^[a-zA-Z0-9\\-]+$', maxLength: 63 }),
          DatabaseName: Type.String({ pattern: '^[\\p{L}_][\\p{L}\\p{N}@$#_]+$', maxLength: 127 }),
          PartnerName: Type.String({ pattern: '^[a-zA-Z0-9\\-_]+$', maxLength: 255 }),
          Status: Type.Union([
            Type.Literal('Active'),
            Type.Literal('Inactive'),
            Type.Literal('RuntimeFailure'),
            Type.Literal('ConnectionFailure'),
          ]),
          StatusMessage: Type.Optional(
            Type.String({ pattern: '^[\\x20-\\x7E]+$', maxLength: 262144 }),
          ),
          Action: Type.Literal('UpdatePartnerStatus'),
          Version: Type.Literal('2012-12-01'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=UpdatePartnerStatus',
    describeRoute({
      operationId: 'POST_UpdatePartnerStatus',
      description: 'Updates the status of a partner integration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PartnerIntegrationOutputMessageSchema)),
            },
          },
        },
        '480': {
          description: 'PartnerNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(PartnerNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'UnauthorizedPartnerIntegrationFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UnauthorizedPartnerIntegrationFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('UpdatePartnerStatus'),
          Version: Type.Literal('2012-12-01'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
