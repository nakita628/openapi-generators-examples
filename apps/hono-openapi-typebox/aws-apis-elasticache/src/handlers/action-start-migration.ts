import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidReplicationGroupStateFaultSchema,
  ReplicationGroupNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  StringSchema,
  StartMigrationResponseSchema,
  ReplicationGroupAlreadyUnderMigrationFaultSchema,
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

export const actionStartMigrationHandler = new Hono()
  .get(
    '/#Action=StartMigration',
    describeRoute({
      operationId: 'GET_StartMigration',
      description: 'Start the migration of data.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StartMigrationResponseSchema)) },
          },
        },
        '480': {
          description: 'ReplicationGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReplicationGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidReplicationGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidReplicationGroupStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ReplicationGroupAlreadyUnderMigrationFault',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(ReplicationGroupAlreadyUnderMigrationFaultSchema),
              ),
            },
          },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ReplicationGroupId: Type.String(),
          CustomerNodeEndpointList: Type.Array(
            Type.Object(
              {
                Address: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({ description: 'The address of the node endpoint' }),
                  ]),
                ),
                Port: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({ description: 'The port of the node endpoint' }),
                  ]),
                ),
              },
              { description: 'The endpoint from which data should be migrated.' },
            ),
          ),
          Action: Type.Literal('StartMigration'),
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
    '/#Action=StartMigration',
    describeRoute({
      operationId: 'POST_StartMigration',
      description: 'Start the migration of data.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StartMigrationResponseSchema)) },
          },
        },
        '480': {
          description: 'ReplicationGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReplicationGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidReplicationGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidReplicationGroupStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ReplicationGroupAlreadyUnderMigrationFault',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(ReplicationGroupAlreadyUnderMigrationFaultSchema),
              ),
            },
          },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('StartMigration'),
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
