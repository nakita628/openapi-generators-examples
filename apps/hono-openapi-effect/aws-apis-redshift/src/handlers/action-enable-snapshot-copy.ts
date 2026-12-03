import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EnableSnapshotCopyResultSchema)),
            },
          },
        },
        '480': {
          description: 'IncompatibleOrderableOptions',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(IncompatibleOrderableOptionsSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidClusterStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '483': {
          description: 'CopyToRegionDisabledFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CopyToRegionDisabledFaultSchema)),
            },
          },
        },
        '484': {
          description: 'SnapshotCopyAlreadyEnabledFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SnapshotCopyAlreadyEnabledFaultSchema)),
            },
          },
        },
        '485': {
          description: 'UnknownSnapshotCopyRegionFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnknownSnapshotCopyRegionFaultSchema)),
            },
          },
        },
        '486': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationSchema)),
            },
          },
        },
        '487': {
          description: 'SnapshotCopyGrantNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SnapshotCopyGrantNotFoundFaultSchema)),
            },
          },
        },
        '488': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '489': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DependentServiceRequestThrottlingFaultSchema),
              ),
            },
          },
        },
        '490': {
          description: 'InvalidRetentionPeriodFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidRetentionPeriodFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClusterIdentifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          DestinationRegion: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          RetentionPeriod: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          SnapshotCopyGrantName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          ManualSnapshotRetentionPeriod: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          Action: Schema.Literal('EnableSnapshotCopy'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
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
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EnableSnapshotCopyResultSchema)),
            },
          },
        },
        '480': {
          description: 'IncompatibleOrderableOptions',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(IncompatibleOrderableOptionsSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidClusterStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '483': {
          description: 'CopyToRegionDisabledFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CopyToRegionDisabledFaultSchema)),
            },
          },
        },
        '484': {
          description: 'SnapshotCopyAlreadyEnabledFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SnapshotCopyAlreadyEnabledFaultSchema)),
            },
          },
        },
        '485': {
          description: 'UnknownSnapshotCopyRegionFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnknownSnapshotCopyRegionFaultSchema)),
            },
          },
        },
        '486': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationSchema)),
            },
          },
        },
        '487': {
          description: 'SnapshotCopyGrantNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SnapshotCopyGrantNotFoundFaultSchema)),
            },
          },
        },
        '488': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '489': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DependentServiceRequestThrottlingFaultSchema),
              ),
            },
          },
        },
        '490': {
          description: 'InvalidRetentionPeriodFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidRetentionPeriodFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('EnableSnapshotCopy'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
