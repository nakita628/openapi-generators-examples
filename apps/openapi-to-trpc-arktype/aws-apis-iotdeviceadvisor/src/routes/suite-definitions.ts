import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AmazonResourceNameSchema,
  CreateSuiteDefinitionResponseSchema,
  DeleteSuiteDefinitionResponseSchema,
  DeviceUnderTestListSchema,
  DeviceUnderTestSchema,
  GetSuiteDefinitionResponseSchema,
  GetSuiteRunReportResponseSchema,
  GetSuiteRunResponseSchema,
  IntendedForQualificationBooleanSchema,
  IsLongDurationTestBooleanSchema,
  ListSuiteDefinitionsResponseSchema,
  ParallelRunSchema,
  ProtocolSchema,
  RootGroupSchema,
  SelectedTestListSchema,
  StartSuiteRunResponseSchema,
  StopSuiteRunResponseSchema,
  String256Schema,
  SuiteDefinitionNameSchema,
  UpdateSuiteDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const suiteDefinitionsRouter = t.router({
  getSuiteDefinitions: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      }),
    )
    .output(ListSuiteDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuiteDefinitions: t.procedure
    .input(
      type({
        suiteDefinitionConfiguration: type({
          'suiteDefinitionName?': type(SuiteDefinitionNameSchema).and(
            type('unknown').describe(
              'Gets the suite definition name. This is a required parameter.',
            ),
          ),
          'devices?': type(DeviceUnderTestListSchema).and(
            type('unknown').describe('Gets the devices configured.'),
          ),
          'intendedForQualification?': type(IntendedForQualificationBooleanSchema).and(
            type('unknown').describe('Gets the tests intended for qualification in a suite.'),
          ),
          'isLongDurationTest?': type(IsLongDurationTestBooleanSchema).and(
            type('unknown').describe('Verifies if the test suite is a long duration test.'),
          ),
          'rootGroup?': type(RootGroupSchema).and(
            type('unknown').describe(
              'Gets the test suite root group. This is a required parameter.',
            ),
          ),
          'devicePermissionRoleArn?': type(AmazonResourceNameSchema).and(
            type('unknown').describe(
              'Gets the device permission ARN. This is a required parameter.',
            ),
          ),
          'protocol?': type(ProtocolSchema).and(
            type('unknown').describe(
              'Sets the MQTT protocol that is configured in the suite definition.',
            ),
          ),
        }).describe('Gets the suite definition configuration.'),
        'tags?': type({ '[string]': String256Schema }).describe(
          'The tags to be attached to the suite definition.',
        ),
      }),
    )
    .output(CreateSuiteDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuiteDefinitionsSuiteDefinitionId: t.procedure
    .input(
      type({
        suiteDefinitionId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'suiteDefinitionVersion?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(GetSuiteDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuiteDefinitionsSuiteDefinitionId: t.procedure
    .input(
      type({
        suiteDefinitionId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .output(DeleteSuiteDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSuiteDefinitionsSuiteDefinitionId: t.procedure
    .input(
      type({
        suiteDefinitionId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        suiteDefinitionConfiguration: type({
          'suiteDefinitionName?': type(SuiteDefinitionNameSchema).and(
            type('unknown').describe(
              'Gets the suite definition name. This is a required parameter.',
            ),
          ),
          'devices?': type(DeviceUnderTestListSchema).and(
            type('unknown').describe('Gets the devices configured.'),
          ),
          'intendedForQualification?': type(IntendedForQualificationBooleanSchema).and(
            type('unknown').describe('Gets the tests intended for qualification in a suite.'),
          ),
          'isLongDurationTest?': type(IsLongDurationTestBooleanSchema).and(
            type('unknown').describe('Verifies if the test suite is a long duration test.'),
          ),
          'rootGroup?': type(RootGroupSchema).and(
            type('unknown').describe(
              'Gets the test suite root group. This is a required parameter.',
            ),
          ),
          'devicePermissionRoleArn?': type(AmazonResourceNameSchema).and(
            type('unknown').describe(
              'Gets the device permission ARN. This is a required parameter.',
            ),
          ),
          'protocol?': type(ProtocolSchema).and(
            type('unknown').describe(
              'Sets the MQTT protocol that is configured in the suite definition.',
            ),
          ),
        }).describe('Gets the suite definition configuration.'),
      }),
    )
    .output(UpdateSuiteDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunId: t.procedure
    .input(
      type({
        suiteDefinitionId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        suiteRunId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .output(GetSuiteRunResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReport: t.procedure
    .input(
      type({
        suiteDefinitionId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        suiteRunId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .output(GetSuiteRunReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuiteDefinitionsSuiteDefinitionIdSuiteRuns: t.procedure
    .input(
      type({
        suiteDefinitionId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'suiteDefinitionVersion?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Suite definition version of the test suite.'),
        suiteRunConfiguration: type({
          'primaryDevice?': type(DeviceUnderTestSchema).and(
            type('unknown').describe(
              'Sets the primary device for the test suite run. This requires a thing ARN or a certificate ARN.',
            ),
          ),
          'selectedTestList?': type(SelectedTestListSchema).and(
            type('unknown').describe('Sets test case list.'),
          ),
          'parallelRun?': type(ParallelRunSchema).and(
            type('unknown').describe('TRUE if multiple test suites run in parallel.'),
          ),
        }).describe('Gets suite run configuration.'),
        'tags?': type({ '[string]': String256Schema }).describe(
          'The tags to be attached to the suite run.',
        ),
      }),
    )
    .output(StartSuiteRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStop: t.procedure
    .input(
      type({
        suiteDefinitionId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        suiteRunId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .output(StopSuiteRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
