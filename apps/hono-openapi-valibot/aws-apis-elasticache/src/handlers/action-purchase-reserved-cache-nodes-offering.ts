import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagSchema,
  TagQuotaPerResourceExceededSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ReservedCacheNodesOfferingNotFoundFaultSchema,
  PurchaseReservedCacheNodesOfferingResultSchema,
  ReservedCacheNodeAlreadyExistsFaultSchema,
  ReservedCacheNodeQuotaExceededFaultSchema,
} from '../components'

export const actionPurchaseReservedCacheNodesOfferingHandler = new Hono()
  .get(
    '/#Action=PurchaseReservedCacheNodesOffering',
    describeRoute({
      operationId: 'GET_PurchaseReservedCacheNodesOffering',
      description:
        'Allows you to purchase a reserved cache node offering. Reserved nodes are not eligible for cancellation and are non-refundable. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Redis or <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/mem-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Memcached.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(PurchaseReservedCacheNodesOfferingResultSchema) },
          },
        },
        '480': {
          description: 'ReservedCacheNodesOfferingNotFoundFault',
          content: {
            'text/xml': { schema: resolver(ReservedCacheNodesOfferingNotFoundFaultSchema) },
          },
        },
        '481': {
          description: 'ReservedCacheNodeAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ReservedCacheNodeAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'ReservedCacheNodeQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(ReservedCacheNodeQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '485': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ReservedCacheNodesOfferingId: v.string(),
        ReservedCacheNodeId: v.optional(v.string()),
        CacheNodeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('PurchaseReservedCacheNodesOffering'),
        Version: v.literal('2015-02-02'),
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
    '/#Action=PurchaseReservedCacheNodesOffering',
    describeRoute({
      operationId: 'POST_PurchaseReservedCacheNodesOffering',
      description:
        'Allows you to purchase a reserved cache node offering. Reserved nodes are not eligible for cancellation and are non-refundable. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Redis or <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/mem-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Memcached.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(PurchaseReservedCacheNodesOfferingResultSchema) },
          },
        },
        '480': {
          description: 'ReservedCacheNodesOfferingNotFoundFault',
          content: {
            'text/xml': { schema: resolver(ReservedCacheNodesOfferingNotFoundFaultSchema) },
          },
        },
        '481': {
          description: 'ReservedCacheNodeAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ReservedCacheNodeAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'ReservedCacheNodeQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(ReservedCacheNodeQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '485': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('PurchaseReservedCacheNodesOffering'),
        Version: v.literal('2015-02-02'),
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
