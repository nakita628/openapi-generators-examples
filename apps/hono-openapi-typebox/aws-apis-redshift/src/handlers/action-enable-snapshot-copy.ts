import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClusterNotFoundFaultSchema,
  InvalidClusterStateFaultSchema,
  DependentServiceRequestThrottlingFaultSchema,
  LimitExceededFaultSchema,
  InvalidRetentionPeriodFaultSchema,
  UnauthorizedOperationSchema,
  SnapshotCopyGrantNotFoundFaultSchema,
  EnableSnapshotCopyResultSchema,
  IncompatibleOrderableOptionsSchema,
  CopyToRegionDisabledFaultSchema,
  SnapshotCopyAlreadyEnabledFaultSchema,
  UnknownSnapshotCopyRegionFaultSchema,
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

export const actionEnableSnapshotCopyHandler = new Hono()
  .get(
    '/#Action=EnableSnapshotCopy',
    describeRoute({
      operationId: 'GET_EnableSnapshotCopy',
      description:
        'Enables the automatic copy of snapshots from one region to another region for a specified cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(EnableSnapshotCopyResultSchema)) },
          },
        },
        '480': {
          description: 'IncompatibleOrderableOptions',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(IncompatibleOrderableOptionsSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidClusterStateFaultSchema)) },
          },
        },
        '482': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '483': {
          description: 'CopyToRegionDisabledFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CopyToRegionDisabledFaultSchema)) },
          },
        },
        '484': {
          description: 'SnapshotCopyAlreadyEnabledFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SnapshotCopyAlreadyEnabledFaultSchema)),
            },
          },
        },
        '485': {
          description: 'UnknownSnapshotCopyRegionFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UnknownSnapshotCopyRegionFaultSchema)),
            },
          },
        },
        '486': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnauthorizedOperationSchema)) },
          },
        },
        '487': {
          description: 'SnapshotCopyGrantNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SnapshotCopyGrantNotFoundFaultSchema)),
            },
          },
        },
        '488': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '489': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DependentServiceRequestThrottlingFaultSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidRetentionPeriodFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidRetentionPeriodFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ClusterIdentifier: Type.String({ maxLength: 2147483647 }),
          DestinationRegion: Type.String({ maxLength: 2147483647 }),
          RetentionPeriod: Type.Optional(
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
          SnapshotCopyGrantName: Type.Optional(Type.String({ maxLength: 2147483647 })),
          ManualSnapshotRetentionPeriod: Type.Optional(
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
          Action: Type.Literal('EnableSnapshotCopy'),
          Version: Type.Literal('2012-12-01'),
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
    '/#Action=EnableSnapshotCopy',
    describeRoute({
      operationId: 'POST_EnableSnapshotCopy',
      description:
        'Enables the automatic copy of snapshots from one region to another region for a specified cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(EnableSnapshotCopyResultSchema)) },
          },
        },
        '480': {
          description: 'IncompatibleOrderableOptions',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(IncompatibleOrderableOptionsSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidClusterStateFaultSchema)) },
          },
        },
        '482': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '483': {
          description: 'CopyToRegionDisabledFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CopyToRegionDisabledFaultSchema)) },
          },
        },
        '484': {
          description: 'SnapshotCopyAlreadyEnabledFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SnapshotCopyAlreadyEnabledFaultSchema)),
            },
          },
        },
        '485': {
          description: 'UnknownSnapshotCopyRegionFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UnknownSnapshotCopyRegionFaultSchema)),
            },
          },
        },
        '486': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnauthorizedOperationSchema)) },
          },
        },
        '487': {
          description: 'SnapshotCopyGrantNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SnapshotCopyGrantNotFoundFaultSchema)),
            },
          },
        },
        '488': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '489': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DependentServiceRequestThrottlingFaultSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidRetentionPeriodFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidRetentionPeriodFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('EnableSnapshotCopy'),
          Version: Type.Literal('2012-12-01'),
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
