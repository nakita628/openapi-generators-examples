import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PurchaseReservedCacheNodesOfferingResultSchema)),
            },
          },
        },
        '480': {
          description: 'ReservedCacheNodesOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedCacheNodesOfferingNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'ReservedCacheNodeAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedCacheNodeAlreadyExistsFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ReservedCacheNodeQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedCacheNodeQuotaExceededFaultSchema)),
            },
          },
        },
        '483': {
          description: 'TagQuotaPerResourceExceeded',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagQuotaPerResourceExceededSchema)) },
          },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ReservedCacheNodesOfferingId: Type.String(),
          ReservedCacheNodeId: Type.Optional(Type.String()),
          CacheNodeCount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Tags: Type.Optional(Type.Array(Type.Intersect([TagSchema, Type.Any()]))),
          Action: Type.Literal('PurchaseReservedCacheNodesOffering'),
          Version: Type.Literal('2015-02-02'),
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
    '/#Action=PurchaseReservedCacheNodesOffering',
    describeRoute({
      operationId: 'POST_PurchaseReservedCacheNodesOffering',
      description:
        'Allows you to purchase a reserved cache node offering. Reserved nodes are not eligible for cancellation and are non-refundable. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Redis or <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/mem-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Memcached.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PurchaseReservedCacheNodesOfferingResultSchema)),
            },
          },
        },
        '480': {
          description: 'ReservedCacheNodesOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedCacheNodesOfferingNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'ReservedCacheNodeAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedCacheNodeAlreadyExistsFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ReservedCacheNodeQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedCacheNodeQuotaExceededFaultSchema)),
            },
          },
        },
        '483': {
          description: 'TagQuotaPerResourceExceeded',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagQuotaPerResourceExceededSchema)) },
          },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('PurchaseReservedCacheNodesOffering'),
          Version: Type.Literal('2015-02-02'),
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
