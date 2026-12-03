import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(CreateClassificationJobResponseSchema) },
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
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
        allowListIds: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              'An array of unique identifiers, one for each allow list for the job to use when it analyzes data.',
            ),
          ),
        ),
        clientToken: v.pipe(
          v.string(),
          v.description(
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
          ),
        ),
        customDataIdentifierIds: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              "An array of unique identifiers, one for each custom data identifier for the job to use when it analyzes data. To use only managed data identifiers, don't specify a value for this property and specify a value other than NONE for the managedDataIdentifierSelector property.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A custom description of the job. The description can contain as many as 200 characters.',
            ),
          ),
        ),
        initialRun: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "<p>For a recurring job, specifies whether to analyze all existing, eligible objects immediately after the job is created (true). To analyze only those objects that are created or changed after you create the job and before the job's first scheduled run, set this value to false.</p> <p>If you configure the job to run only once, don't specify a value for this property.</p>",
            ),
          ),
        ),
        jobType: v.pipe(
          v.picklist(['ONE_TIME', 'SCHEDULED']),
          v.description('The schedule for running a classification job. Valid values are:'),
        ),
        managedDataIdentifierIds: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              '<p>An array of unique identifiers, one for each managed data identifier for the job to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed data identifier selection type that you specify for the job (managedDataIdentifierSelector).</p> <p>To retrieve a list of valid values for this property, use the ListManagedDataIdentifiers operation.</p>',
            ),
          ),
        ),
        managedDataIdentifierSelector: v.optional(
          v.pipe(
            v.picklist(['ALL', 'EXCLUDE', 'INCLUDE', 'NONE']),
            v.description(
              'The selection type that determines which managed data identifiers a classification job uses to analyze data. Valid values are:',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'A custom name for the job. The name can contain as many as 500 characters.',
          ),
        ),
        s3JobDefinition: v.pipe(
          v.partial(
            v.object({
              bucketCriteria: v.intersect([
                S3BucketCriteriaForJobSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The property- and tag-based conditions that determine which S3 buckets to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which buckets contain objects to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.",
                  ),
                ),
              ]),
              bucketDefinitions: v.intersect([
                ListOfS3BucketDefinitionForJobSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "An array of objects, one for each Amazon Web Services account that owns specific S3 buckets to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.",
                  ),
                ),
              ]),
              scoping: v.intersect([
                ScopingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The property- and tag-based conditions that determine which S3 objects to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which objects to analyze.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            "Specifies which S3 buckets contain the objects that a classification job analyzes, and the scope of that analysis. The bucket specification can be static (bucketDefinitions) or dynamic (bucketCriteria). If it's static, the job analyzes objects in the same predefined set of buckets each time the job runs. If it's dynamic, the job analyzes objects in any buckets that match the specified criteria each time the job starts to run.",
          ),
        ),
        samplingPercentage: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The sampling depth, as a percentage, for the job to apply when processing objects. This value determines the percentage of eligible objects that the job analyzes. If this value is less than 100, Amazon Macie selects the objects to analyze at random, up to the specified percentage, and analyzes all the data in those objects.',
            ),
          ),
        ),
        scheduleFrequency: v.optional(
          v.pipe(
            v.partial(
              v.object({
                dailySchedule: v.intersect([
                  DailyScheduleSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies a daily recurrence pattern for running the job.'),
                  ),
                ]),
                monthlySchedule: v.intersect([
                  MonthlyScheduleSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies a monthly recurrence pattern for running the job.'),
                  ),
                ]),
                weeklySchedule: v.intersect([
                  WeeklyScheduleSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies a weekly recurrence pattern for running the job.'),
                  ),
                ]),
              }),
            ),
            v.description('Specifies the recurrence pattern for running a classification job.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
            ),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(DescribeClassificationJobResponseSchema) },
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
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ jobId: v.string() })),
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
    '/jobs/:jobId',
    describeRoute({
      operationId: 'UpdateClassificationJob',
      description: 'Changes the status of a classification job.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateClassificationJobResponseSchema) },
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
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ jobId: v.string() })),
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
        jobStatus: v.pipe(
          v.picklist(['RUNNING', 'PAUSED', 'CANCELLED', 'COMPLETE', 'IDLE', 'USER_PAUSED']),
          v.description('The status of a classification job. Possible values are:'),
        ),
      }),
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
            'application/json': { schema: resolver(ListClassificationJobsResponseSchema) },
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
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      v.partial(
        v.object({
          filterCriteria: v.pipe(
            v.partial(
              v.object({
                excludes: v.intersect([
                  ListOfListJobsFilterTermSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of objects, one for each condition that determines which jobs to exclude from the results.',
                    ),
                  ),
                ]),
                includes: v.intersect([
                  ListOfListJobsFilterTermSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of objects, one for each condition that determines which jobs to include in the results.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies criteria for filtering the results of a request for information about classification jobs.',
            ),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The maximum number of items to include in each page of the response.'),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              'The nextToken string that specifies which page of results to return in a paginated response.',
            ),
          ),
          sortCriteria: v.pipe(
            v.partial(
              v.object({
                attributeName: v.intersect([
                  ListJobsSortAttributeNameSchema,
                  v.pipe(v.any(), v.description('The property to sort the results by.')),
                ]),
                orderBy: v.intersect([
                  OrderBySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies criteria for sorting the results of a request for information about classification jobs.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
