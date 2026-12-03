import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  SuiteDefinitionNameSchema,
  DeviceUnderTestListSchema,
  IntendedForQualificationBooleanSchema,
  IsLongDurationTestBooleanSchema,
  RootGroupSchema,
  AmazonResourceNameSchema,
  ProtocolSchema,
  String256Schema,
  DeviceUnderTestSchema,
  SelectedTestListSchema,
  ParallelRunSchema,
} from '../components'

export const suiteDefinitionsHandler = new Hono()
  .get(
    '/suiteDefinitions',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      }),
    ),
    sValidator(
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
    '/suiteDefinitions',
    sValidator(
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
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suiteDefinitions/:suiteDefinitionId',
    sValidator(
      'param',
      type({
        suiteDefinitionId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'suiteDefinitionVersion?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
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
  .delete(
    '/suiteDefinitions/:suiteDefinitionId',
    sValidator(
      'param',
      type({
        suiteDefinitionId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    sValidator(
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
  .patch(
    '/suiteDefinitions/:suiteDefinitionId',
    sValidator(
      'param',
      type({
        suiteDefinitionId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId',
    sValidator(
      'param',
      type({
        suiteDefinitionId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        suiteRunId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    sValidator(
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
  .get(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId/report',
    sValidator(
      'param',
      type({
        suiteDefinitionId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        suiteRunId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    sValidator(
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
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns',
    sValidator(
      'param',
      type({
        suiteDefinitionId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId/stop',
    sValidator(
      'param',
      type({
        suiteDefinitionId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        suiteRunId: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    sValidator(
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
