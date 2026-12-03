import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ConflictExceptionSchema,
  StringSchema,
  CreateClassificationJobResponseSchema,
  S3BucketCriteriaForJobSchema,
  ListOfS3BucketDefinitionForJobSchema,
  ScopingSchema,
  DailyScheduleSchema,
  MonthlyScheduleSchema,
  WeeklyScheduleSchema,
  OrderBySchema,
  DescribeClassificationJobResponseSchema,
  ListClassificationJobsResponseSchema,
  ListOfListJobsFilterTermSchema,
  ListJobsSortAttributeNameSchema,
  UpdateClassificationJobResponseSchema,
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

export const jobsHandler = new Hono()
  .post(
    '/jobs',
    describeRoute({
      operationId: 'CreateClassificationJob',
      description: 'Creates and defines the settings for a classification job.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateClassificationJobResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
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
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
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
          allowListIds: Type.Optional(
            Type.Array(StringSchema, {
              description:
                'An array of unique identifiers, one for each allow list for the job to use when it analyzes data.',
            }),
          ),
          clientToken: Type.String({
            description:
              'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
          }),
          customDataIdentifierIds: Type.Optional(
            Type.Array(StringSchema, {
              description:
                "An array of unique identifiers, one for each custom data identifier for the job to use when it analyzes data. To use only managed data identifiers, don't specify a value for this property and specify a value other than NONE for the managedDataIdentifierSelector property.",
            }),
          ),
          description: Type.Optional(
            Type.String({
              description:
                'A custom description of the job. The description can contain as many as 200 characters.',
            }),
          ),
          initialRun: Type.Optional(
            Type.Boolean({
              description:
                "<p>For a recurring job, specifies whether to analyze all existing, eligible objects immediately after the job is created (true). To analyze only those objects that are created or changed after you create the job and before the job's first scheduled run, set this value to false.</p> <p>If you configure the job to run only once, don't specify a value for this property.</p>",
            }),
          ),
          jobType: Type.Union([Type.Literal('ONE_TIME'), Type.Literal('SCHEDULED')], {
            description: 'The schedule for running a classification job. Valid values are:',
          }),
          managedDataIdentifierIds: Type.Optional(
            Type.Array(StringSchema, {
              description:
                '<p>An array of unique identifiers, one for each managed data identifier for the job to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed data identifier selection type that you specify for the job (managedDataIdentifierSelector).</p> <p>To retrieve a list of valid values for this property, use the ListManagedDataIdentifiers operation.</p>',
            }),
          ),
          managedDataIdentifierSelector: Type.Optional(
            Type.Union(
              [
                Type.Literal('ALL'),
                Type.Literal('EXCLUDE'),
                Type.Literal('INCLUDE'),
                Type.Literal('NONE'),
              ],
              {
                description:
                  'The selection type that determines which managed data identifiers a classification job uses to analyze data. Valid values are:',
              },
            ),
          ),
          name: Type.String({
            description:
              'A custom name for the job. The name can contain as many as 500 characters.',
          }),
          s3JobDefinition: Type.Object(
            {
              bucketCriteria: Type.Optional(
                Type.Intersect([
                  S3BucketCriteriaForJobSchema,
                  Type.Any({
                    description:
                      "The property- and tag-based conditions that determine which S3 buckets to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which buckets contain objects to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.",
                  }),
                ]),
              ),
              bucketDefinitions: Type.Optional(
                Type.Intersect([
                  ListOfS3BucketDefinitionForJobSchema,
                  Type.Any({
                    description:
                      "An array of objects, one for each Amazon Web Services account that owns specific S3 buckets to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.",
                  }),
                ]),
              ),
              scoping: Type.Optional(
                Type.Intersect([
                  ScopingSchema,
                  Type.Any({
                    description:
                      'The property- and tag-based conditions that determine which S3 objects to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which objects to analyze.',
                  }),
                ]),
              ),
            },
            {
              description:
                "Specifies which S3 buckets contain the objects that a classification job analyzes, and the scope of that analysis. The bucket specification can be static (bucketDefinitions) or dynamic (bucketCriteria). If it's static, the job analyzes objects in the same predefined set of buckets each time the job runs. If it's dynamic, the job analyzes objects in any buckets that match the specified criteria each time the job starts to run.",
            },
          ),
          samplingPercentage: Type.Optional(
            Type.Integer({
              description:
                'The sampling depth, as a percentage, for the job to apply when processing objects. This value determines the percentage of eligible objects that the job analyzes. If this value is less than 100, Amazon Macie selects the objects to analyze at random, up to the specified percentage, and analyzes all the data in those objects.',
            }),
          ),
          scheduleFrequency: Type.Optional(
            Type.Object(
              {
                dailySchedule: Type.Optional(
                  Type.Intersect([
                    DailyScheduleSchema,
                    Type.Any({
                      description: 'Specifies a daily recurrence pattern for running the job.',
                    }),
                  ]),
                ),
                monthlySchedule: Type.Optional(
                  Type.Intersect([
                    MonthlyScheduleSchema,
                    Type.Any({
                      description: 'Specifies a monthly recurrence pattern for running the job.',
                    }),
                  ]),
                ),
                weeklySchedule: Type.Optional(
                  Type.Intersect([
                    WeeklyScheduleSchema,
                    Type.Any({
                      description: 'Specifies a weekly recurrence pattern for running the job.',
                    }),
                  ]),
                ),
              },
              { description: 'Specifies the recurrence pattern for running a classification job.' },
            ),
          ),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description:
                'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:jobId',
    describeRoute({
      operationId: 'DescribeClassificationJob',
      description: 'Retrieves the status and settings for a classification job.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeClassificationJobResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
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
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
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
  .patch(
    '/jobs/:jobId',
    describeRoute({
      operationId: 'UpdateClassificationJob',
      description: 'Changes the status of a classification job.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateClassificationJobResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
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
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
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
          jobStatus: Type.Union(
            [
              Type.Literal('RUNNING'),
              Type.Literal('PAUSED'),
              Type.Literal('CANCELLED'),
              Type.Literal('COMPLETE'),
              Type.Literal('IDLE'),
              Type.Literal('USER_PAUSED'),
            ],
            { description: 'The status of a classification job. Possible values are:' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs/list',
    describeRoute({
      operationId: 'ListClassificationJobs',
      description: 'Retrieves a subset of information about one or more classification jobs.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListClassificationJobsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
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
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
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
          filterCriteria: Type.Optional(
            Type.Object(
              {
                excludes: Type.Optional(
                  Type.Intersect([
                    ListOfListJobsFilterTermSchema,
                    Type.Any({
                      description:
                        'An array of objects, one for each condition that determines which jobs to exclude from the results.',
                    }),
                  ]),
                ),
                includes: Type.Optional(
                  Type.Intersect([
                    ListOfListJobsFilterTermSchema,
                    Type.Any({
                      description:
                        'An array of objects, one for each condition that determines which jobs to include in the results.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Specifies criteria for filtering the results of a request for information about classification jobs.',
              },
            ),
          ),
          maxResults: Type.Optional(
            Type.Integer({
              description: 'The maximum number of items to include in each page of the response.',
            }),
          ),
          nextToken: Type.Optional(
            Type.String({
              description:
                'The nextToken string that specifies which page of results to return in a paginated response.',
            }),
          ),
          sortCriteria: Type.Optional(
            Type.Object(
              {
                attributeName: Type.Optional(
                  Type.Intersect([
                    ListJobsSortAttributeNameSchema,
                    Type.Any({ description: 'The property to sort the results by.' }),
                  ]),
                ),
                orderBy: Type.Optional(
                  Type.Intersect([
                    OrderBySchema,
                    Type.Any({
                      description:
                        'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Specifies criteria for sorting the results of a request for information about classification jobs.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
