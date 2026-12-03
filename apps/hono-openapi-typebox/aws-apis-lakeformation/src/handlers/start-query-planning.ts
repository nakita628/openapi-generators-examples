import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  AccessDeniedExceptionSchema,
  CatalogIdStringSchema,
  ThrottledExceptionSchema,
  StartQueryPlanningResponseSchema,
  QueryPlanningContextDatabaseNameStringSchema,
  TimestampSchema,
  QueryParameterMapSchema,
  TransactionIdStringSchema,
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

export const startQueryPlanningHandler = new Hono().post(
  '/StartQueryPlanning',
  describeRoute({
    operationId: 'StartQueryPlanning',
    description:
      '<p>Submits a request to process a query statement.</p> <p>This operation generates work units that can be retrieved with the <code>GetWorkUnits</code> operation as soon as the query state is WORKUNITS_AVAILABLE or FINISHED.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StartQueryPlanningResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
      '482': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '483': {
        description: 'ThrottledException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottledExceptionSchema)) },
        },
      },
    },
  }),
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
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        QueryPlanningContext: Type.Object(
          {
            CatalogId: Type.Optional(
              Type.Intersect([
                CatalogIdStringSchema,
                Type.Any({
                  description:
                    'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
                }),
              ]),
            ),
            DatabaseName: Type.Optional(
              Type.Intersect([
                QueryPlanningContextDatabaseNameStringSchema,
                Type.Any({ description: 'The database containing the table.' }),
              ]),
            ),
            QueryAsOfTime: Type.Optional(
              Type.Intersect([
                TimestampSchema,
                Type.Any({
                  description:
                    'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
                }),
              ]),
            ),
            QueryParameters: Type.Optional(
              Type.Intersect([
                QueryParameterMapSchema,
                Type.Any({ description: 'A map consisting of key-value pairs.' }),
              ]),
            ),
            TransactionId: Type.Optional(
              Type.Intersect([
                TransactionIdStringSchema,
                Type.Any({
                  description:
                    'The transaction ID at which to read the table contents. If this transaction is not committed, the read will be treated as part of that transaction and will see its writes. If this transaction has aborted, an error will be returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
                }),
              ]),
            ),
          },
          { description: 'A structure containing information about the query plan.' },
        ),
        QueryString: Type.String({
          minLength: 1,
          description: 'A PartiQL query statement used as an input to the planner service.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
