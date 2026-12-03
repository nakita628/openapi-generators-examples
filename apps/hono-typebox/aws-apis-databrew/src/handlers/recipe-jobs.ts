import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
        DatasetName: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'The name of the dataset that this job processes.',
          }),
        ),
        EncryptionKeyArn: Type.Optional(
          Type.String({
            minLength: 20,
            maxLength: 2048,
            description:
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          }),
        ),
        EncryptionMode: Type.Optional(
          Type.Union([Type.Literal('SSE-KMS'), Type.Literal('SSE-S3')], {
            description:
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
          }),
        ),
        Name: Type.String({
          minLength: 1,
          maxLength: 240,
          description:
            'A unique name for the job. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
        }),
        LogSubscription: Type.Optional(
          Type.Union([Type.Literal('ENABLE'), Type.Literal('DISABLE')], {
            description:
              'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
          }),
        ),
        MaxCapacity: Type.Optional(
          Type.Integer({
            description:
              'The maximum number of nodes that DataBrew can consume when the job processes data.',
          }),
        ),
        MaxRetries: Type.Optional(
          Type.Integer({
            minimum: 0,
            description: 'The maximum number of times to retry the job after a job run fails.',
          }),
        ),
        Outputs: Type.Optional(
          Type.Array(OutputSchema, {
            minItems: 1,
            description: 'One or more artifacts that represent the output from running the job.',
          }),
        ),
        DataCatalogOutputs: Type.Optional(
          Type.Array(DataCatalogOutputSchema, {
            minItems: 1,
            description:
              'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          }),
        ),
        DatabaseOutputs: Type.Optional(
          Type.Array(DatabaseOutputSchema, {
            minItems: 1,
            description:
              'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write to. ',
          }),
        ),
        ProjectName: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description:
              'Either the name of an existing project, or a combination of a recipe and a dataset to associate with the recipe.',
          }),
        ),
        RecipeReference: Type.Optional(
          Type.Object(
            {
              Name: Type.Optional(
                Type.Intersect([
                  RecipeNameSchema,
                  Type.Any({ description: 'The name of the recipe.' }),
                ]),
              ),
              RecipeVersion: Type.Optional(
                Type.Intersect([
                  RecipeVersionSchema,
                  Type.Any({ description: 'The identifier for the version for the recipe. ' }),
                ]),
              ),
            },
            { description: 'Represents the name and version of a DataBrew recipe.' },
          ),
        ),
        RoleArn: Type.String({
          minLength: 20,
          maxLength: 2048,
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
        }),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 200,
            description: 'Metadata tags to apply to this job.',
          }),
        ),
        Timeout: Type.Optional(
          Type.Integer({
            minimum: 0,
            description:
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipeJobs/:name',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 1, maxLength: 240 }) })),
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
        EncryptionKeyArn: Type.Optional(
          Type.String({
            minLength: 20,
            maxLength: 2048,
            description:
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          }),
        ),
        EncryptionMode: Type.Optional(
          Type.Union([Type.Literal('SSE-KMS'), Type.Literal('SSE-S3')], {
            description:
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
          }),
        ),
        LogSubscription: Type.Optional(
          Type.Union([Type.Literal('ENABLE'), Type.Literal('DISABLE')], {
            description:
              'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
          }),
        ),
        MaxCapacity: Type.Optional(
          Type.Integer({
            description:
              'The maximum number of nodes that DataBrew can consume when the job processes data.',
          }),
        ),
        MaxRetries: Type.Optional(
          Type.Integer({
            minimum: 0,
            description: 'The maximum number of times to retry the job after a job run fails.',
          }),
        ),
        Outputs: Type.Optional(
          Type.Array(OutputSchema, {
            minItems: 1,
            description: 'One or more artifacts that represent the output from running the job. ',
          }),
        ),
        DataCatalogOutputs: Type.Optional(
          Type.Array(DataCatalogOutputSchema, {
            minItems: 1,
            description:
              'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          }),
        ),
        DatabaseOutputs: Type.Optional(
          Type.Array(DatabaseOutputSchema, {
            minItems: 1,
            description:
              'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
          }),
        ),
        RoleArn: Type.String({
          minLength: 20,
          maxLength: 2048,
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
        }),
        Timeout: Type.Optional(
          Type.Integer({
            minimum: 0,
            description:
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
