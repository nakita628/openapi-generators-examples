import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'text/xml': { schema: resolver(AcceptReservedNodeExchangeOutputMessageSchema) },
          },
        },
        '480': {
          description: 'ReservedNodeNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidReservedNodeStateFault',
          content: { 'text/xml': { schema: resolver(InvalidReservedNodeStateFaultSchema) } },
        },
        '482': {
          description: 'ReservedNodeAlreadyMigratedFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeAlreadyMigratedFaultSchema) } },
        },
        '483': {
          description: 'ReservedNodeOfferingNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeOfferingNotFoundFaultSchema) } },
        },
        '484': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
        '485': {
          description: 'DependentServiceUnavailableFault',
          content: { 'text/xml': { schema: resolver(DependentServiceUnavailableFaultSchema) } },
        },
        '486': {
          description: 'ReservedNodeAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeAlreadyExistsFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ReservedNodeId: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        TargetReservedNodeOfferingId: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('AcceptReservedNodeExchange'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
            'text/xml': { schema: resolver(AcceptReservedNodeExchangeOutputMessageSchema) },
          },
        },
        '480': {
          description: 'ReservedNodeNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidReservedNodeStateFault',
          content: { 'text/xml': { schema: resolver(InvalidReservedNodeStateFaultSchema) } },
        },
        '482': {
          description: 'ReservedNodeAlreadyMigratedFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeAlreadyMigratedFaultSchema) } },
        },
        '483': {
          description: 'ReservedNodeOfferingNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeOfferingNotFoundFaultSchema) } },
        },
        '484': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
        '485': {
          description: 'DependentServiceUnavailableFault',
          content: { 'text/xml': { schema: resolver(DependentServiceUnavailableFaultSchema) } },
        },
        '486': {
          description: 'ReservedNodeAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeAlreadyExistsFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('AcceptReservedNodeExchange'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
