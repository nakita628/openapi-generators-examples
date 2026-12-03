import { t, type UnwrapSchema } from 'elysia'
import {
  FieldsMapSchema,
  FolderListSchema,
  NonBlankStringSchema,
  ObjectSchema,
  TagValueSchema,
} from '../../components/schemas'

export const DataintegrationsModel = {
  ListDataIntegrationsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '.*', minLength: 1, maxLength: 1000 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
  }),
  ListDataIntegrationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDataIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDataIntegrationBody: t.Object({
    Name: t.String({
      pattern: '^[a-zA-Z0-9\\/\\._\\-]+$',
      minLength: 1,
      maxLength: 255,
      description: 'The name of the DataIntegration.',
    }),
    Description: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 1,
        maxLength: 1000,
        description: 'A description of the DataIntegration.',
      }),
    ),
    KmsKey: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 255,
      description: 'The KMS key for the DataIntegration.',
    }),
    SourceURI: t.String({
      pattern:
        '^(\\w+\\:\\/\\/[\\w.-]+[\\w/!@#+=.-]+$)|(\\w+\\:\\/\\/[\\w.-]+[\\w/!@#+=.-]+[\\w/!@#+=.-]+[\\w/!@#+=.,-]+$)',
      minLength: 1,
      maxLength: 1000,
      description: 'The URI of the data source.',
    }),
    ScheduleConfig: t.Object(
      {
        FirstExecutionFrom: t.Optional(t.Intersect([NonBlankStringSchema, t.Unknown()])),
        Object: t.Optional(t.Intersect([ObjectSchema, t.Unknown()])),
        ScheduleExpression: t.Optional(t.Intersect([NonBlankStringSchema, t.Unknown()])),
      },
      { description: 'The name of the data and how often it should be pulled from the source.' },
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 200,
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
    ),
    ClientToken: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 1,
        maxLength: 2048,
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ),
    FileConfiguration: t.Optional(
      t.Object(
        {
          Folders: t.Optional(t.Intersect([FolderListSchema, t.Unknown()])),
          Filters: t.Optional(t.Intersect([FieldsMapSchema, t.Unknown()])),
        },
        { description: 'The configuration for what files should be pulled from the source.' },
      ),
    ),
    ObjectConfiguration: t.Optional(
      t.Record(t.String(), FieldsMapSchema, {
        description: 'The configuration for what data should be pulled from the source.',
      }),
    ),
  }),
  GetDataIntegrationParams: t.Object({
    Identifier: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 255 }),
  }),
  GetDataIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteDataIntegrationParams: t.Object({
    Identifier: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 255 }),
  }),
  DeleteDataIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDataIntegrationParams: t.Object({
    Identifier: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 255 }),
  }),
  UpdateDataIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDataIntegrationBody: t.Object({
    Name: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9\\/\\._\\-]+$',
        minLength: 1,
        maxLength: 255,
        description: 'The name of the DataIntegration.',
      }),
    ),
    Description: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 1,
        maxLength: 1000,
        description: 'A description of the DataIntegration.',
      }),
    ),
  }),
  ListDataIntegrationAssociationsParams: t.Object({
    Identifier: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 255 }),
  }),
  ListDataIntegrationAssociationsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '.*', minLength: 1, maxLength: 1000 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
  }),
  ListDataIntegrationAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DataintegrationsModel = {
  [k in keyof typeof DataintegrationsModel]: UnwrapSchema<(typeof DataintegrationsModel)[k]>
}
