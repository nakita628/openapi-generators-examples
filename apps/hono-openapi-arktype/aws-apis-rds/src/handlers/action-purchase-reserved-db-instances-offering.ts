import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        ReservedDBInstancesOfferingId: 'string',
        'ReservedDBInstanceId?': 'string',
        'DBInstanceCount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Tags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TagSchema).and('unknown')).array(),
          )
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        Action: "'PurchaseReservedDBInstancesOffering'",
        Version: "'2014-10-31'",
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
      type({ Action: "'PurchaseReservedDBInstancesOffering'", Version: "'2014-10-31'" }),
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
