import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ReservedNodeNotFoundFaultSchema,
  InvalidReservedNodeStateFaultSchema,
  ReservedNodeAlreadyMigratedFaultSchema,
  ReservedNodeOfferingNotFoundFaultSchema,
  UnsupportedOperationFaultSchema,
  DependentServiceUnavailableFaultSchema,
  ClusterNotFoundFaultSchema,
  ClusterSnapshotNotFoundFaultSchema,
  GetReservedNodeExchangeConfigurationOptionsOutputMessageSchema,
} from '../components'

export const actionGetReservedNodeExchangeConfigurationOptionsHandler = new Hono()
  .get(
    '/#Action=GetReservedNodeExchangeConfigurationOptions',
    describeRoute({
      operationId: 'GET_GetReservedNodeExchangeConfigurationOptions',
      description:
        'Gets the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node offering. Details include the node type, the price, the node count, and the offering type.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(GetReservedNodeExchangeConfigurationOptionsOutputMessageSchema),
            },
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
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '487': {
          description: 'ClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSnapshotNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        ActionType: "'restore-cluster' | 'resize-cluster'",
        'ClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'GetReservedNodeExchangeConfigurationOptions'",
        Version: "'2012-12-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=GetReservedNodeExchangeConfigurationOptions',
    describeRoute({
      operationId: 'POST_GetReservedNodeExchangeConfigurationOptions',
      description:
        'Gets the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node offering. Details include the node type, the price, the node count, and the offering type.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(GetReservedNodeExchangeConfigurationOptionsOutputMessageSchema),
            },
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
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '487': {
          description: 'ClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSnapshotNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'GetReservedNodeExchangeConfigurationOptions'",
        Version: "'2012-12-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
