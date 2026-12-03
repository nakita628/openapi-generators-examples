import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        nextToken: z.string().max(2000).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suiteDefinitions',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        suiteDefinitionConfiguration: z
          .object({
            suiteDefinitionName: z
              .intersection(
                SuiteDefinitionNameSchema,
                z
                  .any()
                  .meta({
                    description: 'Gets the suite definition name. This is a required parameter.',
                  }),
              )
              .exactOptional(),
            devices: z
              .intersection(
                DeviceUnderTestListSchema,
                z.any().meta({ description: 'Gets the devices configured.' }),
              )
              .exactOptional(),
            intendedForQualification: z
              .intersection(
                IntendedForQualificationBooleanSchema,
                z
                  .any()
                  .meta({ description: 'Gets the tests intended for qualification in a suite.' }),
              )
              .exactOptional(),
            isLongDurationTest: z
              .intersection(
                IsLongDurationTestBooleanSchema,
                z
                  .any()
                  .meta({ description: 'Verifies if the test suite is a long duration test.' }),
              )
              .exactOptional(),
            rootGroup: z
              .intersection(
                RootGroupSchema,
                z
                  .any()
                  .meta({
                    description: 'Gets the test suite root group. This is a required parameter.',
                  }),
              )
              .exactOptional(),
            devicePermissionRoleArn: z
              .intersection(
                AmazonResourceNameSchema,
                z
                  .any()
                  .meta({
                    description: 'Gets the device permission ARN. This is a required parameter.',
                  }),
              )
              .exactOptional(),
            protocol: z
              .intersection(
                ProtocolSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Sets the MQTT protocol that is configured in the suite definition.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Gets the suite definition configuration.' }),
        tags: z
          .record(z.string(), String256Schema)
          .meta({ description: 'The tags to be attached to the suite definition.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suiteDefinitions/:suiteDefinitionId',
    sValidator('param', z.object({ suiteDefinitionId: z.string().min(12).max(36) })),
    sValidator(
      'query',
      z.object({ suiteDefinitionVersion: z.string().min(2).max(255).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suiteDefinitions/:suiteDefinitionId',
    sValidator('param', z.object({ suiteDefinitionId: z.string().min(12).max(36) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/suiteDefinitions/:suiteDefinitionId',
    sValidator('param', z.object({ suiteDefinitionId: z.string().min(12).max(36) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        suiteDefinitionConfiguration: z
          .object({
            suiteDefinitionName: z
              .intersection(
                SuiteDefinitionNameSchema,
                z
                  .any()
                  .meta({
                    description: 'Gets the suite definition name. This is a required parameter.',
                  }),
              )
              .exactOptional(),
            devices: z
              .intersection(
                DeviceUnderTestListSchema,
                z.any().meta({ description: 'Gets the devices configured.' }),
              )
              .exactOptional(),
            intendedForQualification: z
              .intersection(
                IntendedForQualificationBooleanSchema,
                z
                  .any()
                  .meta({ description: 'Gets the tests intended for qualification in a suite.' }),
              )
              .exactOptional(),
            isLongDurationTest: z
              .intersection(
                IsLongDurationTestBooleanSchema,
                z
                  .any()
                  .meta({ description: 'Verifies if the test suite is a long duration test.' }),
              )
              .exactOptional(),
            rootGroup: z
              .intersection(
                RootGroupSchema,
                z
                  .any()
                  .meta({
                    description: 'Gets the test suite root group. This is a required parameter.',
                  }),
              )
              .exactOptional(),
            devicePermissionRoleArn: z
              .intersection(
                AmazonResourceNameSchema,
                z
                  .any()
                  .meta({
                    description: 'Gets the device permission ARN. This is a required parameter.',
                  }),
              )
              .exactOptional(),
            protocol: z
              .intersection(
                ProtocolSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Sets the MQTT protocol that is configured in the suite definition.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Gets the suite definition configuration.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId',
    sValidator(
      'param',
      z.object({
        suiteDefinitionId: z.string().min(12).max(36),
        suiteRunId: z.string().min(12).max(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId/report',
    sValidator(
      'param',
      z.object({
        suiteDefinitionId: z.string().min(12).max(36),
        suiteRunId: z.string().min(12).max(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns',
    sValidator('param', z.object({ suiteDefinitionId: z.string().min(12).max(36) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        suiteDefinitionVersion: z
          .string()
          .min(2)
          .max(255)
          .meta({ description: 'Suite definition version of the test suite.' })
          .exactOptional(),
        suiteRunConfiguration: z
          .object({
            primaryDevice: z
              .intersection(
                DeviceUnderTestSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Sets the primary device for the test suite run. This requires a thing ARN or a certificate ARN.',
                  }),
              )
              .exactOptional(),
            selectedTestList: z
              .intersection(
                SelectedTestListSchema,
                z.any().meta({ description: 'Sets test case list.' }),
              )
              .exactOptional(),
            parallelRun: z
              .intersection(
                ParallelRunSchema,
                z.any().meta({ description: 'TRUE if multiple test suites run in parallel.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Gets suite run configuration.' }),
        tags: z
          .record(z.string(), String256Schema)
          .meta({ description: 'The tags to be attached to the suite run.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId/stop',
    sValidator(
      'param',
      z.object({
        suiteDefinitionId: z.string().min(12).max(36),
        suiteRunId: z.string().min(12).max(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
