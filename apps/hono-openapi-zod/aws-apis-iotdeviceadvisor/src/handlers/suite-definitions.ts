import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator(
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
    validator(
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
    validator('param', z.object({ suiteDefinitionId: z.string().min(12).max(36) })),
    validator(
      'query',
      z.object({ suiteDefinitionVersion: z.string().min(2).max(255).exactOptional() }),
    ),
    validator(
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
    validator('param', z.object({ suiteDefinitionId: z.string().min(12).max(36) })),
    validator(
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
    validator('param', z.object({ suiteDefinitionId: z.string().min(12).max(36) })),
    validator(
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
    validator(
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
      z.object({
        suiteDefinitionId: z.string().min(12).max(36),
        suiteRunId: z.string().min(12).max(36),
      }),
    ),
    validator(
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
      z.object({
        suiteDefinitionId: z.string().min(12).max(36),
        suiteRunId: z.string().min(12).max(36),
      }),
    ),
    validator(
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
    validator('param', z.object({ suiteDefinitionId: z.string().min(12).max(36) })),
    validator(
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
    validator(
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
      z.object({
        suiteDefinitionId: z.string().min(12).max(36),
        suiteRunId: z.string().min(12).max(36),
      }),
    ),
    validator(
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
