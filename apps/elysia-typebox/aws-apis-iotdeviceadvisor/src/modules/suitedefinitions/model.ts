import { t, type UnwrapSchema } from 'elysia'
import {
  AmazonResourceNameSchema,
  DeviceUnderTestSchema,
  DeviceUnderTestListSchema,
  IntendedForQualificationBooleanSchema,
  IsLongDurationTestBooleanSchema,
  ParallelRunSchema,
  ProtocolSchema,
  RootGroupSchema,
  SelectedTestListSchema,
  String256Schema,
  SuiteDefinitionNameSchema,
} from '../../components/schemas'

export const SuitedefinitionsModel = {
  ListSuiteDefinitionsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    nextToken: t.Optional(t.String({ maxLength: 2000 })),
  }),
  ListSuiteDefinitionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSuiteDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSuiteDefinitionBody: t.Object({
    suiteDefinitionConfiguration: t.Object(
      {
        suiteDefinitionName: t.Optional(t.Intersect([SuiteDefinitionNameSchema, t.Unknown()])),
        devices: t.Optional(t.Intersect([DeviceUnderTestListSchema, t.Unknown()])),
        intendedForQualification: t.Optional(
          t.Intersect([IntendedForQualificationBooleanSchema, t.Unknown()]),
        ),
        isLongDurationTest: t.Optional(t.Intersect([IsLongDurationTestBooleanSchema, t.Unknown()])),
        rootGroup: t.Optional(t.Intersect([RootGroupSchema, t.Unknown()])),
        devicePermissionRoleArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
        protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
      },
      { description: 'Gets the suite definition configuration.' },
    ),
    tags: t.Optional(
      t.Record(t.String(), String256Schema, {
        minProperties: 0,
        maxProperties: 50,
        description: 'The tags to be attached to the suite definition.',
      }),
    ),
  }),
  GetSuiteDefinitionParams: t.Object({
    suiteDefinitionId: t.String({ minLength: 12, maxLength: 36 }),
  }),
  GetSuiteDefinitionQuery: t.Object({
    suiteDefinitionVersion: t.Optional(t.String({ minLength: 2, maxLength: 255 })),
  }),
  GetSuiteDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteSuiteDefinitionParams: t.Object({
    suiteDefinitionId: t.String({ minLength: 12, maxLength: 36 }),
  }),
  DeleteSuiteDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSuiteDefinitionParams: t.Object({
    suiteDefinitionId: t.String({ minLength: 12, maxLength: 36 }),
  }),
  UpdateSuiteDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSuiteDefinitionBody: t.Object({
    suiteDefinitionConfiguration: t.Object(
      {
        suiteDefinitionName: t.Optional(t.Intersect([SuiteDefinitionNameSchema, t.Unknown()])),
        devices: t.Optional(t.Intersect([DeviceUnderTestListSchema, t.Unknown()])),
        intendedForQualification: t.Optional(
          t.Intersect([IntendedForQualificationBooleanSchema, t.Unknown()]),
        ),
        isLongDurationTest: t.Optional(t.Intersect([IsLongDurationTestBooleanSchema, t.Unknown()])),
        rootGroup: t.Optional(t.Intersect([RootGroupSchema, t.Unknown()])),
        devicePermissionRoleArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
        protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
      },
      { description: 'Gets the suite definition configuration.' },
    ),
  }),
  GetSuiteRunParams: t.Object({
    suiteDefinitionId: t.String({ minLength: 12, maxLength: 36 }),
    suiteRunId: t.String({ minLength: 12, maxLength: 36 }),
  }),
  GetSuiteRunHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetSuiteRunReportParams: t.Object({
    suiteDefinitionId: t.String({ minLength: 12, maxLength: 36 }),
    suiteRunId: t.String({ minLength: 12, maxLength: 36 }),
  }),
  GetSuiteRunReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartSuiteRunParams: t.Object({ suiteDefinitionId: t.String({ minLength: 12, maxLength: 36 }) }),
  StartSuiteRunHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartSuiteRunBody: t.Object({
    suiteDefinitionVersion: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 255,
        description: 'Suite definition version of the test suite.',
      }),
    ),
    suiteRunConfiguration: t.Object(
      {
        primaryDevice: t.Optional(t.Intersect([DeviceUnderTestSchema, t.Unknown()])),
        selectedTestList: t.Optional(t.Intersect([SelectedTestListSchema, t.Unknown()])),
        parallelRun: t.Optional(t.Intersect([ParallelRunSchema, t.Unknown()])),
      },
      { description: 'Gets suite run configuration.' },
    ),
    tags: t.Optional(
      t.Record(t.String(), String256Schema, {
        minProperties: 0,
        maxProperties: 50,
        description: 'The tags to be attached to the suite run.',
      }),
    ),
  }),
  StopSuiteRunParams: t.Object({
    suiteDefinitionId: t.String({ minLength: 12, maxLength: 36 }),
    suiteRunId: t.String({ minLength: 12, maxLength: 36 }),
  }),
  StopSuiteRunHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type SuitedefinitionsModel = {
  [k in keyof typeof SuitedefinitionsModel]: UnwrapSchema<(typeof SuitedefinitionsModel)[k]>
}
