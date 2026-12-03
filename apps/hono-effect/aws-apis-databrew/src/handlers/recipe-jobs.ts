import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import {
  RecipeVersionSchema,
  TagValueSchema,
  OutputSchema,
  DataCatalogOutputSchema,
  DatabaseOutputSchema,
  RecipeNameSchema,
} from '../components'

export const recipeJobsHandler = new Hono()
  .post(
    '/recipeJobs',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DatasetName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The name of the dataset that this job processes.' }),
          ),
          EncryptionKeyArn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 20, {
                expected: 'a string of at least 20 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
            }),
          ),
          EncryptionMode: Schema.optionalKey(
            Schema.Literals(['SSE-KMS', 'SSE-S3']).annotate({
              description:
                '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
            }),
          ),
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 240, {
              expected: 'a string of at most 240 characters',
            }),
          ).annotate({
            description:
              'A unique name for the job. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
          LogSubscription: Schema.optionalKey(
            Schema.Literals(['ENABLE', 'DISABLE']).annotate({
              description:
                'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
            }),
          ),
          MaxCapacity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The maximum number of nodes that DataBrew can consume when the job processes data.',
            }),
          ),
          MaxRetries: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'The maximum number of times to retry the job after a job run fails.',
            }),
          ),
          Outputs: Schema.optionalKey(
            Schema.Array(OutputSchema)
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'One or more artifacts that represent the output from running the job.',
              }),
          ),
          DataCatalogOutputs: Schema.optionalKey(
            Schema.Array(DataCatalogOutputSchema)
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'One or more artifacts that represent the Glue Data Catalog output from running the job.',
              }),
          ),
          DatabaseOutputs: Schema.optionalKey(
            Schema.Array(DatabaseOutputSchema)
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write to. ',
              }),
          ),
          ProjectName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'Either the name of an existing project, or a combination of a recipe and a dataset to associate with the recipe.',
            }),
          ),
          RecipeReference: Schema.optionalKey(
            Schema.Struct({
              Name: Schema.optionalKey(
                (() => {
                  const M0 = RecipeNameSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The name of the recipe.' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              RecipeVersion: Schema.optionalKey(
                (() => {
                  const M0 = RecipeVersionSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The identifier for the version for the recipe. ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Represents the name and version of a DataBrew recipe.' }),
          ),
          RoleArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          }),
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description: 'Metadata tags to apply to this job.',
            }),
          ),
          Timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipeJobs/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 240, {
              expected: 'a string of at most 240 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EncryptionKeyArn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 20, {
                expected: 'a string of at least 20 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
            }),
          ),
          EncryptionMode: Schema.optionalKey(
            Schema.Literals(['SSE-KMS', 'SSE-S3']).annotate({
              description:
                '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
            }),
          ),
          LogSubscription: Schema.optionalKey(
            Schema.Literals(['ENABLE', 'DISABLE']).annotate({
              description:
                'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
            }),
          ),
          MaxCapacity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The maximum number of nodes that DataBrew can consume when the job processes data.',
            }),
          ),
          MaxRetries: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'The maximum number of times to retry the job after a job run fails.',
            }),
          ),
          Outputs: Schema.optionalKey(
            Schema.Array(OutputSchema)
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'One or more artifacts that represent the output from running the job. ',
              }),
          ),
          DataCatalogOutputs: Schema.optionalKey(
            Schema.Array(DataCatalogOutputSchema)
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'One or more artifacts that represent the Glue Data Catalog output from running the job.',
              }),
          ),
          DatabaseOutputs: Schema.optionalKey(
            Schema.Array(DatabaseOutputSchema)
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
              }),
          ),
          RoleArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          }),
          Timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
