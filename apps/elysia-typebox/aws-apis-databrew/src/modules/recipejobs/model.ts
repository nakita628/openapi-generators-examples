import { t, type UnwrapSchema } from 'elysia'
import {
  DataCatalogOutputSchema,
  DatabaseOutputSchema,
  OutputSchema,
  RecipeNameSchema,
  RecipeVersionSchema,
  TagValueSchema,
} from '../../components/schemas'

export const RecipejobsModel = {
  CreateRecipeJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRecipeJobBody: t.Object({
    DatasetName: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'The name of the dataset that this job processes.',
      }),
    ),
    EncryptionKeyArn: t.Optional(
      t.String({
        minLength: 20,
        maxLength: 2048,
        description:
          'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
      }),
    ),
    EncryptionMode: t.Optional(
      t.UnionEnum(['SSE-KMS', 'SSE-S3'], {
        description:
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        default: undefined,
      }),
    ),
    Name: t.String({
      minLength: 1,
      maxLength: 240,
      description:
        'A unique name for the job. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
    }),
    LogSubscription: t.Optional(
      t.UnionEnum(['ENABLE', 'DISABLE'], {
        description:
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        default: undefined,
      }),
    ),
    MaxCapacity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum number of nodes that DataBrew can consume when the job processes data.',
      }),
    ),
    MaxRetries: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The maximum number of times to retry the job after a job run fails.',
      }),
    ),
    Outputs: t.Optional(
      t.Array(OutputSchema, {
        minItems: 1,
        description: 'One or more artifacts that represent the output from running the job.',
      }),
    ),
    DataCatalogOutputs: t.Optional(
      t.Array(DataCatalogOutputSchema, {
        minItems: 1,
        description:
          'One or more artifacts that represent the Glue Data Catalog output from running the job.',
      }),
    ),
    DatabaseOutputs: t.Optional(
      t.Array(DatabaseOutputSchema, {
        minItems: 1,
        description:
          'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write to. ',
      }),
    ),
    ProjectName: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'Either the name of an existing project, or a combination of a recipe and a dataset to associate with the recipe.',
      }),
    ),
    RecipeReference: t.Optional(
      t.Object(
        {
          Name: t.Optional(t.Intersect([RecipeNameSchema, t.Unknown()])),
          RecipeVersion: t.Optional(t.Intersect([RecipeVersionSchema, t.Unknown()])),
        },
        { description: 'Represents the name and version of a DataBrew recipe.' },
      ),
    ),
    RoleArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description:
        'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
    }),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 200,
        description: 'Metadata tags to apply to this job.',
      }),
    ),
    Timeout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
      }),
    ),
  }),
  UpdateRecipeJobParams: t.Object({ name: t.String({ minLength: 1, maxLength: 240 }) }),
  UpdateRecipeJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRecipeJobBody: t.Object({
    EncryptionKeyArn: t.Optional(
      t.String({
        minLength: 20,
        maxLength: 2048,
        description:
          'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
      }),
    ),
    EncryptionMode: t.Optional(
      t.UnionEnum(['SSE-KMS', 'SSE-S3'], {
        description:
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        default: undefined,
      }),
    ),
    LogSubscription: t.Optional(
      t.UnionEnum(['ENABLE', 'DISABLE'], {
        description:
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        default: undefined,
      }),
    ),
    MaxCapacity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum number of nodes that DataBrew can consume when the job processes data.',
      }),
    ),
    MaxRetries: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The maximum number of times to retry the job after a job run fails.',
      }),
    ),
    Outputs: t.Optional(
      t.Array(OutputSchema, {
        minItems: 1,
        description: 'One or more artifacts that represent the output from running the job. ',
      }),
    ),
    DataCatalogOutputs: t.Optional(
      t.Array(DataCatalogOutputSchema, {
        minItems: 1,
        description:
          'One or more artifacts that represent the Glue Data Catalog output from running the job.',
      }),
    ),
    DatabaseOutputs: t.Optional(
      t.Array(DatabaseOutputSchema, {
        minItems: 1,
        description:
          'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
      }),
    ),
    RoleArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description:
        'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
    }),
    Timeout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
      }),
    ),
  }),
} as const

export type RecipejobsModel = {
  [k in keyof typeof RecipejobsModel]: UnwrapSchema<(typeof RecipejobsModel)[k]>
}
