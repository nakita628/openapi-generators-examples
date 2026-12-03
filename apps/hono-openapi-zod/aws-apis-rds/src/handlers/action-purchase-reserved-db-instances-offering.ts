import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagSchema,
  ReservedDBInstancesOfferingNotFoundFaultSchema,
  PurchaseReservedDBInstancesOfferingResultSchema,
  ReservedDBInstanceAlreadyExistsFaultSchema,
  ReservedDBInstanceQuotaExceededFaultSchema,
} from '../components'

export const actionPurchaseReservedDbInstancesOfferingHandler = new Hono()
  .get(
    '/#Action=PurchaseReservedDBInstancesOffering',
    describeRoute({
      operationId: 'GET_PurchaseReservedDBInstancesOffering',
      description: 'Purchases a reserved DB instance offering.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(PurchaseReservedDBInstancesOfferingResultSchema) },
          },
        },
        '480': {
          description: 'ReservedDBInstancesOfferingNotFoundFault',
          content: {
            'text/xml': { schema: resolver(ReservedDBInstancesOfferingNotFoundFaultSchema) },
          },
        },
        '481': {
          description: 'ReservedDBInstanceAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ReservedDBInstanceAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'ReservedDBInstanceQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(ReservedDBInstanceQuotaExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ReservedDBInstancesOfferingId: z.string(),
        ReservedDBInstanceId: z.string().exactOptional(),
        DBInstanceCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('PurchaseReservedDBInstancesOffering'),
        Version: z.literal('2014-10-31'),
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
    '/#Action=PurchaseReservedDBInstancesOffering',
    describeRoute({
      operationId: 'POST_PurchaseReservedDBInstancesOffering',
      description: 'Purchases a reserved DB instance offering.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(PurchaseReservedDBInstancesOfferingResultSchema) },
          },
        },
        '480': {
          description: 'ReservedDBInstancesOfferingNotFoundFault',
          content: {
            'text/xml': { schema: resolver(ReservedDBInstancesOfferingNotFoundFaultSchema) },
          },
        },
        '481': {
          description: 'ReservedDBInstanceAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ReservedDBInstanceAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'ReservedDBInstanceQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(ReservedDBInstanceQuotaExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('PurchaseReservedDBInstancesOffering'),
        Version: z.literal('2014-10-31'),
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
