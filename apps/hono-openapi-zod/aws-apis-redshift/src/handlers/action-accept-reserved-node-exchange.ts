import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ReservedNodeId: z.string().max(2147483647),
        TargetReservedNodeOfferingId: z.string().max(2147483647),
        Action: z.literal('AcceptReservedNodeExchange'),
        Version: z.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
      z.object({
        Action: z.literal('AcceptReservedNodeExchange'),
        Version: z.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
