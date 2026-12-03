import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateSuiteDefinitionResponseSchema,
  SuiteDefinitionNameSchema,
  DeviceUnderTestListSchema,
  IntendedForQualificationBooleanSchema,
  IsLongDurationTestBooleanSchema,
  RootGroupSchema,
  AmazonResourceNameSchema,
  ProtocolSchema,
  String256Schema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  DeleteSuiteDefinitionResponseSchema,
  ResourceNotFoundExceptionSchema,
  GetSuiteDefinitionResponseSchema,
  GetSuiteRunResponseSchema,
  GetSuiteRunReportResponseSchema,
  ListSuiteDefinitionsResponseSchema,
  StartSuiteRunResponseSchema,
  DeviceUnderTestSchema,
  SelectedTestListSchema,
  ParallelRunSchema,
  ConflictExceptionSchema,
  StopSuiteRunResponseSchema,
  UpdateSuiteDefinitionResponseSchema,
} from '../components'

export const suiteDefinitionsHandler = new Hono()
  .get(
    '/suiteDefinitions',
    describeRoute({
      operationId: 'ListSuiteDefinitions',
      description:
        '<p>Lists the Device Advisor test suites you have created.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListSuiteDefinitions</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListSuiteDefinitionsResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'CreateSuiteDefinition',
      description:
        '<p>Creates a Device Advisor test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateSuiteDefinition</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateSuiteDefinitionResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'GetSuiteDefinition',
      description:
        '<p>Gets information about a Device Advisor test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetSuiteDefinition</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetSuiteDefinitionResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          suiteDefinitionVersion: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255)),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      operationId: 'DeleteSuiteDefinition',
      description:
        '<p>Deletes a Device Advisor test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteSuiteDefinition</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteSuiteDefinitionResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'UpdateSuiteDefinition',
      description:
        '<p>Updates a Device Advisor test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateSuiteDefinition</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateSuiteDefinitionResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)) }),
    ),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'GetSuiteRun',
      description:
        '<p>Gets information about a Device Advisor test suite run.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetSuiteRun</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetSuiteRunResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
        suiteRunId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
      }),
    ),
    validator(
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
    describeRoute({
      operationId: 'GetSuiteRunReport',
      description:
        '<p>Gets a report download link for a successful Device Advisor qualifying test suite run.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetSuiteRunReport</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetSuiteRunReportResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
        suiteRunId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
      }),
    ),
    validator(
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
    describeRoute({
      operationId: 'StartSuiteRun',
      description:
        '<p>Starts a Device Advisor test suite run.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StartSuiteRun</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(StartSuiteRunResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)) }),
    ),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'StopSuiteRun',
      description:
        '<p>Stops a Device Advisor test suite run that is currently running.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StopSuiteRun</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(StopSuiteRunResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
        suiteRunId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
      }),
    ),
    validator(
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
