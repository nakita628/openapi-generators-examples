import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String({ maxLength: 2000 })),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suiteDefinitions',
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        suiteDefinitionConfiguration: Type.Object(
          {
            suiteDefinitionName: Type.Optional(
              Type.Intersect([
                SuiteDefinitionNameSchema,
                Type.Any({
                  description: 'Gets the suite definition name. This is a required parameter.',
                }),
              ]),
            ),
            devices: Type.Optional(
              Type.Intersect([
                DeviceUnderTestListSchema,
                Type.Any({ description: 'Gets the devices configured.' }),
              ]),
            ),
            intendedForQualification: Type.Optional(
              Type.Intersect([
                IntendedForQualificationBooleanSchema,
                Type.Any({ description: 'Gets the tests intended for qualification in a suite.' }),
              ]),
            ),
            isLongDurationTest: Type.Optional(
              Type.Intersect([
                IsLongDurationTestBooleanSchema,
                Type.Any({ description: 'Verifies if the test suite is a long duration test.' }),
              ]),
            ),
            rootGroup: Type.Optional(
              Type.Intersect([
                RootGroupSchema,
                Type.Any({
                  description: 'Gets the test suite root group. This is a required parameter.',
                }),
              ]),
            ),
            devicePermissionRoleArn: Type.Optional(
              Type.Intersect([
                AmazonResourceNameSchema,
                Type.Any({
                  description: 'Gets the device permission ARN. This is a required parameter.',
                }),
              ]),
            ),
            protocol: Type.Optional(
              Type.Intersect([
                ProtocolSchema,
                Type.Any({
                  description: 'Sets the MQTT protocol that is configured in the suite definition.',
                }),
              ]),
            ),
          },
          { description: 'Gets the suite definition configuration.' },
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), String256Schema, {
            minProperties: 0,
            maxProperties: 50,
            description: 'The tags to be attached to the suite definition.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suiteDefinitions/:suiteDefinitionId',
    tbValidator(
      'param',
      Type.Object({ suiteDefinitionId: Type.String({ minLength: 12, maxLength: 36 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        suiteDefinitionVersion: Type.Optional(Type.String({ minLength: 2, maxLength: 255 })),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suiteDefinitions/:suiteDefinitionId',
    tbValidator(
      'param',
      Type.Object({ suiteDefinitionId: Type.String({ minLength: 12, maxLength: 36 }) }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/suiteDefinitions/:suiteDefinitionId',
    tbValidator(
      'param',
      Type.Object({ suiteDefinitionId: Type.String({ minLength: 12, maxLength: 36 }) }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        suiteDefinitionConfiguration: Type.Object(
          {
            suiteDefinitionName: Type.Optional(
              Type.Intersect([
                SuiteDefinitionNameSchema,
                Type.Any({
                  description: 'Gets the suite definition name. This is a required parameter.',
                }),
              ]),
            ),
            devices: Type.Optional(
              Type.Intersect([
                DeviceUnderTestListSchema,
                Type.Any({ description: 'Gets the devices configured.' }),
              ]),
            ),
            intendedForQualification: Type.Optional(
              Type.Intersect([
                IntendedForQualificationBooleanSchema,
                Type.Any({ description: 'Gets the tests intended for qualification in a suite.' }),
              ]),
            ),
            isLongDurationTest: Type.Optional(
              Type.Intersect([
                IsLongDurationTestBooleanSchema,
                Type.Any({ description: 'Verifies if the test suite is a long duration test.' }),
              ]),
            ),
            rootGroup: Type.Optional(
              Type.Intersect([
                RootGroupSchema,
                Type.Any({
                  description: 'Gets the test suite root group. This is a required parameter.',
                }),
              ]),
            ),
            devicePermissionRoleArn: Type.Optional(
              Type.Intersect([
                AmazonResourceNameSchema,
                Type.Any({
                  description: 'Gets the device permission ARN. This is a required parameter.',
                }),
              ]),
            ),
            protocol: Type.Optional(
              Type.Intersect([
                ProtocolSchema,
                Type.Any({
                  description: 'Sets the MQTT protocol that is configured in the suite definition.',
                }),
              ]),
            ),
          },
          { description: 'Gets the suite definition configuration.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId',
    tbValidator(
      'param',
      Type.Object({
        suiteDefinitionId: Type.String({ minLength: 12, maxLength: 36 }),
        suiteRunId: Type.String({ minLength: 12, maxLength: 36 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId/report',
    tbValidator(
      'param',
      Type.Object({
        suiteDefinitionId: Type.String({ minLength: 12, maxLength: 36 }),
        suiteRunId: Type.String({ minLength: 12, maxLength: 36 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns',
    tbValidator(
      'param',
      Type.Object({ suiteDefinitionId: Type.String({ minLength: 12, maxLength: 36 }) }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        suiteDefinitionVersion: Type.Optional(
          Type.String({
            minLength: 2,
            maxLength: 255,
            description: 'Suite definition version of the test suite.',
          }),
        ),
        suiteRunConfiguration: Type.Object(
          {
            primaryDevice: Type.Optional(
              Type.Intersect([
                DeviceUnderTestSchema,
                Type.Any({
                  description:
                    'Sets the primary device for the test suite run. This requires a thing ARN or a certificate ARN.',
                }),
              ]),
            ),
            selectedTestList: Type.Optional(
              Type.Intersect([
                SelectedTestListSchema,
                Type.Any({ description: 'Sets test case list.' }),
              ]),
            ),
            parallelRun: Type.Optional(
              Type.Intersect([
                ParallelRunSchema,
                Type.Any({ description: 'TRUE if multiple test suites run in parallel.' }),
              ]),
            ),
          },
          { description: 'Gets suite run configuration.' },
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), String256Schema, {
            minProperties: 0,
            maxProperties: 50,
            description: 'The tags to be attached to the suite run.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId/stop',
    tbValidator(
      'param',
      Type.Object({
        suiteDefinitionId: Type.String({ minLength: 12, maxLength: 36 }),
        suiteRunId: Type.String({ minLength: 12, maxLength: 36 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
