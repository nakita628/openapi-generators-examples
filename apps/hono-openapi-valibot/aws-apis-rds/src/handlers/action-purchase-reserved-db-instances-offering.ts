import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ReservedDBInstancesOfferingId: v.string(),
        ReservedDBInstanceId: v.optional(v.string()),
        DBInstanceCount: v.optional(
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
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.intersect([TagSchema, v.any()])),
            ),
            v.description(
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            ),
          ),
        ),
        Action: v.literal('PurchaseReservedDBInstancesOffering'),
        Version: v.literal('2014-10-31'),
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
      v.object({
        Action: v.literal('PurchaseReservedDBInstancesOffering'),
        Version: v.literal('2014-10-31'),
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
