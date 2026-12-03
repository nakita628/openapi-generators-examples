import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          nextToken: v.pipe(v.string(), v.maxCodePoints(2000)),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suiteDefinitions',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        suiteDefinitionConfiguration: v.pipe(
          v.partial(
            v.object({
              suiteDefinitionName: v.intersect([
                SuiteDefinitionNameSchema,
                v.pipe(
                  v.any(),
                  v.description('Gets the suite definition name. This is a required parameter.'),
                ),
              ]),
              devices: v.intersect([
                DeviceUnderTestListSchema,
                v.pipe(v.any(), v.description('Gets the devices configured.')),
              ]),
              intendedForQualification: v.intersect([
                IntendedForQualificationBooleanSchema,
                v.pipe(
                  v.any(),
                  v.description('Gets the tests intended for qualification in a suite.'),
                ),
              ]),
              isLongDurationTest: v.intersect([
                IsLongDurationTestBooleanSchema,
                v.pipe(
                  v.any(),
                  v.description('Verifies if the test suite is a long duration test.'),
                ),
              ]),
              rootGroup: v.intersect([
                RootGroupSchema,
                v.pipe(
                  v.any(),
                  v.description('Gets the test suite root group. This is a required parameter.'),
                ),
              ]),
              devicePermissionRoleArn: v.intersect([
                AmazonResourceNameSchema,
                v.pipe(
                  v.any(),
                  v.description('Gets the device permission ARN. This is a required parameter.'),
                ),
              ]),
              protocol: v.intersect([
                ProtocolSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Sets the MQTT protocol that is configured in the suite definition.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Gets the suite definition configuration.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), String256Schema),
            v.description('The tags to be attached to the suite definition.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suiteDefinitions/:suiteDefinitionId',
    sValidator(
      'param',
      v.object({ suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          suiteDefinitionVersion: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255)),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suiteDefinitions/:suiteDefinitionId',
    sValidator(
      'param',
      v.object({ suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/suiteDefinitions/:suiteDefinitionId',
    sValidator(
      'param',
      v.object({ suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        suiteDefinitionConfiguration: v.pipe(
          v.partial(
            v.object({
              suiteDefinitionName: v.intersect([
                SuiteDefinitionNameSchema,
                v.pipe(
                  v.any(),
                  v.description('Gets the suite definition name. This is a required parameter.'),
                ),
              ]),
              devices: v.intersect([
                DeviceUnderTestListSchema,
                v.pipe(v.any(), v.description('Gets the devices configured.')),
              ]),
              intendedForQualification: v.intersect([
                IntendedForQualificationBooleanSchema,
                v.pipe(
                  v.any(),
                  v.description('Gets the tests intended for qualification in a suite.'),
                ),
              ]),
              isLongDurationTest: v.intersect([
                IsLongDurationTestBooleanSchema,
                v.pipe(
                  v.any(),
                  v.description('Verifies if the test suite is a long duration test.'),
                ),
              ]),
              rootGroup: v.intersect([
                RootGroupSchema,
                v.pipe(
                  v.any(),
                  v.description('Gets the test suite root group. This is a required parameter.'),
                ),
              ]),
              devicePermissionRoleArn: v.intersect([
                AmazonResourceNameSchema,
                v.pipe(
                  v.any(),
                  v.description('Gets the device permission ARN. This is a required parameter.'),
                ),
              ]),
              protocol: v.intersect([
                ProtocolSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Sets the MQTT protocol that is configured in the suite definition.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Gets the suite definition configuration.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId',
    sValidator(
      'param',
      v.object({
        suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
        suiteRunId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId/report',
    sValidator(
      'param',
      v.object({
        suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
        suiteRunId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns',
    sValidator(
      'param',
      v.object({ suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        suiteDefinitionVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255)),
            v.description('Suite definition version of the test suite.'),
          ),
        ),
        suiteRunConfiguration: v.pipe(
          v.partial(
            v.object({
              primaryDevice: v.intersect([
                DeviceUnderTestSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Sets the primary device for the test suite run. This requires a thing ARN or a certificate ARN.',
                  ),
                ),
              ]),
              selectedTestList: v.intersect([
                SelectedTestListSchema,
                v.pipe(v.any(), v.description('Sets test case list.')),
              ]),
              parallelRun: v.intersect([
                ParallelRunSchema,
                v.pipe(v.any(), v.description('TRUE if multiple test suites run in parallel.')),
              ]),
            }),
          ),
          v.description('Gets suite run configuration.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), String256Schema),
            v.description('The tags to be attached to the suite run.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId/stop',
    sValidator(
      'param',
      v.object({
        suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
        suiteRunId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
