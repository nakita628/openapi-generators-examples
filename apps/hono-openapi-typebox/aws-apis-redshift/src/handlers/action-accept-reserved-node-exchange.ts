import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AcceptReservedNodeExchangeOutputMessageSchema,
  ReservedNodeNotFoundFaultSchema,
  InvalidReservedNodeStateFaultSchema,
  ReservedNodeAlreadyMigratedFaultSchema,
  ReservedNodeOfferingNotFoundFaultSchema,
  UnsupportedOperationFaultSchema,
  DependentServiceUnavailableFaultSchema,
  ReservedNodeAlreadyExistsFaultSchema,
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

export const actionAcceptReservedNodeExchangeHandler = new Hono()
  .get(
    '/#Action=AcceptReservedNodeExchange',
    describeRoute({
      operationId: 'GET_AcceptReservedNodeExchange',
      description:
        'Exchanges a DC1 Reserved Node for a DC2 Reserved Node with no changes to the configuration (term, payment type, or number of nodes) and no additional costs. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AcceptReservedNodeExchangeOutputMessageSchema)),
            },
          },
        },
        '480': {
          description: 'ReservedNodeNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ReservedNodeNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidReservedNodeStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidReservedNodeStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ReservedNodeAlreadyMigratedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeAlreadyMigratedFaultSchema)),
            },
          },
        },
        '483': {
          description: 'ReservedNodeOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeOfferingNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnsupportedOperationFaultSchema)) },
          },
        },
        '485': {
          description: 'DependentServiceUnavailableFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DependentServiceUnavailableFaultSchema)),
            },
          },
        },
        '486': {
          description: 'ReservedNodeAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeAlreadyExistsFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ReservedNodeId: Type.String({ maxLength: 2147483647 }),
          TargetReservedNodeOfferingId: Type.String({ maxLength: 2147483647 }),
          Action: Type.Literal('AcceptReservedNodeExchange'),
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
    '/#Action=AcceptReservedNodeExchange',
    describeRoute({
      operationId: 'POST_AcceptReservedNodeExchange',
      description:
        'Exchanges a DC1 Reserved Node for a DC2 Reserved Node with no changes to the configuration (term, payment type, or number of nodes) and no additional costs. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AcceptReservedNodeExchangeOutputMessageSchema)),
            },
          },
        },
        '480': {
          description: 'ReservedNodeNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ReservedNodeNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidReservedNodeStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidReservedNodeStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ReservedNodeAlreadyMigratedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeAlreadyMigratedFaultSchema)),
            },
          },
        },
        '483': {
          description: 'ReservedNodeOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeOfferingNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnsupportedOperationFaultSchema)) },
          },
        },
        '485': {
          description: 'DependentServiceUnavailableFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DependentServiceUnavailableFaultSchema)),
            },
          },
        },
        '486': {
          description: 'ReservedNodeAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeAlreadyExistsFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('AcceptReservedNodeExchange'),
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
