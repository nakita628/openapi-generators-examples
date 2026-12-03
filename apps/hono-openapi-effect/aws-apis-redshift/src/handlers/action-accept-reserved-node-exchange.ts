import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(AcceptReservedNodeExchangeOutputMessageSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ReservedNodeNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidReservedNodeStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidReservedNodeStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ReservedNodeAlreadyMigratedFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeAlreadyMigratedFaultSchema)),
            },
          },
        },
        '483': {
          description: 'ReservedNodeOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeOfferingNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationFaultSchema)),
            },
          },
        },
        '485': {
          description: 'DependentServiceUnavailableFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DependentServiceUnavailableFaultSchema)),
            },
          },
        },
        '486': {
          description: 'ReservedNodeAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeAlreadyExistsFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReservedNodeId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          TargetReservedNodeOfferingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          Action: Schema.Literal('AcceptReservedNodeExchange'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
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
              schema: resolver(
                Schema.toStandardSchemaV1(AcceptReservedNodeExchangeOutputMessageSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ReservedNodeNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidReservedNodeStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidReservedNodeStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ReservedNodeAlreadyMigratedFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeAlreadyMigratedFaultSchema)),
            },
          },
        },
        '483': {
          description: 'ReservedNodeOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeOfferingNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationFaultSchema)),
            },
          },
        },
        '485': {
          description: 'DependentServiceUnavailableFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DependentServiceUnavailableFaultSchema)),
            },
          },
        },
        '486': {
          description: 'ReservedNodeAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeAlreadyExistsFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AcceptReservedNodeExchange'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
