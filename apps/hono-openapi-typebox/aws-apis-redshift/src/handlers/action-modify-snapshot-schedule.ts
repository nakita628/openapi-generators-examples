import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StringSchema,
  SnapshotScheduleNotFoundFaultSchema,
  InvalidScheduleFaultSchema,
  SnapshotScheduleSchema,
  SnapshotScheduleUpdateInProgressFaultSchema,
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

export const actionModifySnapshotScheduleHandler = new Hono()
  .get(
    '/#Action=ModifySnapshotSchedule',
    describeRoute({
      operationId: 'GET_ModifySnapshotSchedule',
      description:
        'Modifies a snapshot schedule. Any schedule associated with a cluster is modified asynchronously.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(SnapshotScheduleSchema)) } },
        },
        '480': {
          description: 'InvalidScheduleFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidScheduleFaultSchema)) },
          },
        },
        '481': {
          description: 'SnapshotScheduleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SnapshotScheduleNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'SnapshotScheduleUpdateInProgressFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SnapshotScheduleUpdateInProgressFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ScheduleIdentifier: Type.String({ maxLength: 2147483647 }),
          ScheduleDefinitions: Type.Array(Type.Intersect([StringSchema, Type.Any()])),
          Action: Type.Literal('ModifySnapshotSchedule'),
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
    '/#Action=ModifySnapshotSchedule',
    describeRoute({
      operationId: 'POST_ModifySnapshotSchedule',
      description:
        'Modifies a snapshot schedule. Any schedule associated with a cluster is modified asynchronously.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(SnapshotScheduleSchema)) } },
        },
        '480': {
          description: 'InvalidScheduleFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidScheduleFaultSchema)) },
          },
        },
        '481': {
          description: 'SnapshotScheduleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SnapshotScheduleNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'SnapshotScheduleUpdateInProgressFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SnapshotScheduleUpdateInProgressFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifySnapshotSchedule'),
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
