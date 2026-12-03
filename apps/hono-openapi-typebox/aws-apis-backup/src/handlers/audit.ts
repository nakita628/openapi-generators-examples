import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterValueExceptionSchema,
  MissingParameterValueExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ResourceNotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  AlreadyExistsExceptionSchema,
  CreateFrameworkOutputSchema,
  FrameworkControlSchema,
  StringSchema,
  CreateReportPlanOutputSchema,
  FormatListSchema,
  StringListSchema,
  IntegerSchema,
  ConflictExceptionSchema,
  DescribeFrameworkOutputSchema,
  DescribeReportJobOutputSchema,
  DescribeReportPlanOutputSchema,
  ListFrameworksOutputSchema,
  ListReportJobsOutputSchema,
  ListReportPlansOutputSchema,
  StartReportJobOutputSchema,
  UpdateFrameworkOutputSchema,
  UpdateReportPlanOutputSchema,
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

export const auditHandler = new Hono()
  .get(
    '/audit/frameworks',
    describeRoute({
      operationId: 'ListFrameworks',
      description:
        'Returns a list of all frameworks for an Amazon Web Services account and Amazon Web Services Region.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListFrameworksOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          NextToken: Type.Optional(Type.String()),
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
    '/audit/frameworks',
    describeRoute({
      operationId: 'CreateFramework',
      description:
        'Creates a framework with one or more controls. A framework is a collection of controls that you can use to evaluate your backup practices. By using pre-built customizable controls to define your policies, you can evaluate whether your backup practices comply with your policies and which resources are not yet in compliance.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateFrameworkOutputSchema)),
            },
          },
        },
        '480': {
          description: 'AlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AlreadyExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MissingParameterValueExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          FrameworkName: Type.String({
            pattern: '[a-zA-Z][_a-zA-Z0-9]*',
            minLength: 1,
            maxLength: 256,
            description:
              'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
          }),
          FrameworkDescription: Type.Optional(
            Type.String({
              pattern: '.*\\S.*',
              minLength: 0,
              maxLength: 1024,
              description:
                'An optional description of the framework with a maximum of 1,024 characters.',
            }),
          ),
          FrameworkControls: Type.Array(FrameworkControlSchema, {
            description:
              'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
          }),
          IdempotencyToken: Type.Optional(
            Type.String({
              description:
                'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
            }),
          ),
          FrameworkTags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description:
                'Metadata that you can assign to help organize the frameworks that you create. Each tag is a key-value pair.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/report-plans',
    describeRoute({
      operationId: 'ListReportPlans',
      description:
        'Returns a list of your report plans. For detailed information about a single report plan, use <code>DescribeReportPlan</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListReportPlansOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          NextToken: Type.Optional(Type.String()),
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
    '/audit/report-plans',
    describeRoute({
      operationId: 'CreateReportPlan',
      description:
        '<p>Creates a report plan. A report plan is a document that contains information about the contents of the report and where Backup will deliver it.</p> <p>If you call <code>CreateReportPlan</code> with a plan that already exists, you receive an <code>AlreadyExistsException</code> exception.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateReportPlanOutputSchema)),
            },
          },
        },
        '480': {
          description: 'AlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AlreadyExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MissingParameterValueExceptionSchema)),
            },
          },
        },
      },
    }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ReportPlanName: Type.String({
            pattern: '[a-zA-Z][_a-zA-Z0-9]*',
            minLength: 1,
            maxLength: 256,
            description:
              'The unique name of the report plan. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
          }),
          ReportPlanDescription: Type.Optional(
            Type.String({
              pattern: '.*\\S.*',
              minLength: 0,
              maxLength: 1024,
              description:
                'An optional description of the report plan with a maximum of 1,024 characters.',
            }),
          ),
          ReportDeliveryChannel: Type.Object(
            {
              S3BucketName: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: 'The unique name of the S3 bucket that receives your reports.',
                  }),
                ]),
              ),
              S3KeyPrefix: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
                  }),
                ]),
              ),
              Formats: Type.Optional(
                Type.Intersect([
                  FormatListSchema,
                  Type.Any({
                    description:
                      'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
            },
          ),
          ReportSetting: Type.Object(
            {
              ReportTemplate: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
                  }),
                ]),
              ),
              FrameworkArns: Type.Optional(
                Type.Intersect([
                  StringListSchema,
                  Type.Any({
                    description:
                      'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
                  }),
                ]),
              ),
              NumberOfFrameworks: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'The number of frameworks a report covers.' }),
                ]),
              ),
              Accounts: Type.Optional(
                Type.Intersect([
                  StringListSchema,
                  Type.Any({ description: 'These are the accounts to be included in the report.' }),
                ]),
              ),
              OrganizationUnits: Type.Optional(
                Type.Intersect([
                  StringListSchema,
                  Type.Any({
                    description: 'These are the Organizational Units to be included in the report.',
                  }),
                ]),
              ),
              Regions: Type.Optional(
                Type.Intersect([
                  StringListSchema,
                  Type.Any({ description: 'These are the Regions to be included in the report.' }),
                ]),
              ),
            },
            { description: 'Contains detailed information about a report setting.' },
          ),
          ReportPlanTags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description:
                'Metadata that you can assign to help organize the report plans that you create. Each tag is a key-value pair.',
            }),
          ),
          IdempotencyToken: Type.Optional(
            Type.String({
              description:
                'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/frameworks/:frameworkName',
    describeRoute({
      operationId: 'DescribeFramework',
      description: 'Returns the framework details for the specified <code>FrameworkName</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeFrameworkOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MissingParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          frameworkName: Type.String({
            pattern: '[a-zA-Z][_a-zA-Z0-9]*',
            minLength: 1,
            maxLength: 256,
          }),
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
  .put(
    '/audit/frameworks/:frameworkName',
    describeRoute({
      operationId: 'UpdateFramework',
      description:
        'Updates an existing framework identified by its <code>FrameworkName</code> with the input document in JSON format.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateFrameworkOutputSchema)),
            },
          },
        },
        '480': {
          description: 'AlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AlreadyExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MissingParameterValueExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          frameworkName: Type.String({
            pattern: '[a-zA-Z][_a-zA-Z0-9]*',
            minLength: 1,
            maxLength: 256,
          }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          FrameworkDescription: Type.Optional(
            Type.String({
              pattern: '.*\\S.*',
              minLength: 0,
              maxLength: 1024,
              description:
                'An optional description of the framework with a maximum 1,024 characters.',
            }),
          ),
          FrameworkControls: Type.Optional(
            Type.Array(FrameworkControlSchema, {
              description:
                'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
            }),
          ),
          IdempotencyToken: Type.Optional(
            Type.String({
              description:
                'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audit/frameworks/:frameworkName',
    describeRoute({
      operationId: 'DeleteFramework',
      description: 'Deletes the framework specified by a framework name.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MissingParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          frameworkName: Type.String({
            pattern: '[a-zA-Z][_a-zA-Z0-9]*',
            minLength: 1,
            maxLength: 256,
          }),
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
  .get(
    '/audit/report-plans/:reportPlanName',
    describeRoute({
      operationId: 'DescribeReportPlan',
      description:
        'Returns a list of all report plans for an Amazon Web Services account and Amazon Web Services Region.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeReportPlanOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MissingParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          reportPlanName: Type.String({
            pattern: '[a-zA-Z][_a-zA-Z0-9]*',
            minLength: 1,
            maxLength: 256,
          }),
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
  .put(
    '/audit/report-plans/:reportPlanName',
    describeRoute({
      operationId: 'UpdateReportPlan',
      description:
        'Updates an existing report plan identified by its <code>ReportPlanName</code> with the input document in JSON format.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateReportPlanOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MissingParameterValueExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          reportPlanName: Type.String({
            pattern: '[a-zA-Z][_a-zA-Z0-9]*',
            minLength: 1,
            maxLength: 256,
          }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ReportPlanDescription: Type.Optional(
            Type.String({
              pattern: '.*\\S.*',
              minLength: 0,
              maxLength: 1024,
              description:
                'An optional description of the report plan with a maximum 1,024 characters.',
            }),
          ),
          ReportDeliveryChannel: Type.Optional(
            Type.Object(
              {
                S3BucketName: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description: 'The unique name of the S3 bucket that receives your reports.',
                    }),
                  ]),
                ),
                S3KeyPrefix: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
                    }),
                  ]),
                ),
                Formats: Type.Optional(
                  Type.Intersect([
                    FormatListSchema,
                    Type.Any({
                      description:
                        'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
              },
            ),
          ),
          ReportSetting: Type.Optional(
            Type.Object(
              {
                ReportTemplate: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
                    }),
                  ]),
                ),
                FrameworkArns: Type.Optional(
                  Type.Intersect([
                    StringListSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
                    }),
                  ]),
                ),
                NumberOfFrameworks: Type.Optional(
                  Type.Intersect([
                    IntegerSchema,
                    Type.Any({ description: 'The number of frameworks a report covers.' }),
                  ]),
                ),
                Accounts: Type.Optional(
                  Type.Intersect([
                    StringListSchema,
                    Type.Any({
                      description: 'These are the accounts to be included in the report.',
                    }),
                  ]),
                ),
                OrganizationUnits: Type.Optional(
                  Type.Intersect([
                    StringListSchema,
                    Type.Any({
                      description:
                        'These are the Organizational Units to be included in the report.',
                    }),
                  ]),
                ),
                Regions: Type.Optional(
                  Type.Intersect([
                    StringListSchema,
                    Type.Any({
                      description: 'These are the Regions to be included in the report.',
                    }),
                  ]),
                ),
              },
              { description: 'Contains detailed information about a report setting.' },
            ),
          ),
          IdempotencyToken: Type.Optional(
            Type.String({
              description:
                'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audit/report-plans/:reportPlanName',
    describeRoute({
      operationId: 'DeleteReportPlan',
      description: 'Deletes the report plan specified by a report plan name.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MissingParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          reportPlanName: Type.String({
            pattern: '[a-zA-Z][_a-zA-Z0-9]*',
            minLength: 1,
            maxLength: 256,
          }),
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
  .get(
    '/audit/report-jobs/:reportJobId',
    describeRoute({
      operationId: 'DescribeReportJob',
      description:
        'Returns the details associated with creating a report as specified by its <code>ReportJobId</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeReportJobOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MissingParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ reportJobId: Type.String() }))),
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
  .get(
    '/audit/report-jobs',
    describeRoute({
      operationId: 'ListReportJobs',
      description: 'Returns details about your report jobs.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListReportJobsOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ReportPlanName: Type.Optional(
            Type.String({ pattern: '[a-zA-Z][_a-zA-Z0-9]*', minLength: 1, maxLength: 256 }),
          ),
          CreationBefore: Type.Optional(Type.String({ format: 'date-time' })),
          CreationAfter: Type.Optional(Type.String({ format: 'date-time' })),
          Status: Type.Optional(Type.String()),
          MaxResults: Type.Optional(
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          NextToken: Type.Optional(Type.String()),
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
    '/audit/report-jobs/:reportPlanName',
    describeRoute({
      operationId: 'StartReportJob',
      description: 'Starts an on-demand report job for the specified report plan.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartReportJobOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MissingParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          reportPlanName: Type.String({
            pattern: '[a-zA-Z][_a-zA-Z0-9]*',
            minLength: 1,
            maxLength: 256,
          }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          IdempotencyToken: Type.Optional(
            Type.String({
              description:
                'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartReportJobInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
