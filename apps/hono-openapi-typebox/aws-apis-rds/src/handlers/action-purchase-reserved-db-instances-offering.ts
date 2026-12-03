import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSchema,
  ReservedDBInstancesOfferingNotFoundFaultSchema,
  PurchaseReservedDBInstancesOfferingResultSchema,
  ReservedDBInstanceAlreadyExistsFaultSchema,
  ReservedDBInstanceQuotaExceededFaultSchema,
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
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PurchaseReservedDBInstancesOfferingResultSchema)),
            },
          },
        },
        '480': {
          description: 'ReservedDBInstancesOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedDBInstancesOfferingNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'ReservedDBInstanceAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedDBInstanceAlreadyExistsFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ReservedDBInstanceQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedDBInstanceQuotaExceededFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ReservedDBInstancesOfferingId: Type.String(),
          ReservedDBInstanceId: Type.Optional(Type.String()),
          DBInstanceCount: Type.Optional(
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
          Tags: Type.Optional(
            Type.Array(Type.Intersect([TagSchema, Type.Any()]), {
              description:
                'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            }),
          ),
          Action: Type.Literal('PurchaseReservedDBInstancesOffering'),
          Version: Type.Literal('2014-10-31'),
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
    '/#Action=PurchaseReservedDBInstancesOffering',
    describeRoute({
      operationId: 'POST_PurchaseReservedDBInstancesOffering',
      description: 'Purchases a reserved DB instance offering.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PurchaseReservedDBInstancesOfferingResultSchema)),
            },
          },
        },
        '480': {
          description: 'ReservedDBInstancesOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedDBInstancesOfferingNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'ReservedDBInstanceAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedDBInstanceAlreadyExistsFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ReservedDBInstanceQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedDBInstanceQuotaExceededFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('PurchaseReservedDBInstancesOffering'),
          Version: Type.Literal('2014-10-31'),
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
