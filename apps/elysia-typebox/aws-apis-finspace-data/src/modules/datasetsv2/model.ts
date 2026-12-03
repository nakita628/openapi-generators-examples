import { t, type UnwrapSchema } from 'elysia'
import {
  EmailSchema,
  OwnerNameSchema,
  PermissionGroupIdSchema,
  PhoneNumberSchema,
  ResourcePermissionsListSchema,
  SchemaDefinitionSchema,
} from '../../components/schemas'

export const Datasetsv2Model = {
  ListDatasetsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListDatasetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDatasetBody: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 128,
        description: 'Idempotence Token for API operations',
      }),
    ),
    datasetTitle: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 255,
      description: 'Title for a given Dataset',
    }),
    kind: t.UnionEnum(['TABULAR', 'NON_TABULAR'], {
      description: 'Dataset Kind',
      default: undefined,
    }),
    datasetDescription: t.Optional(
      t.String({ pattern: '[\\s\\S]*', maxLength: 1000, description: 'Description of a dataset' }),
    ),
    ownerInfo: t.Optional(
      t.Object(
        {
          name: t.Optional(t.Intersect([OwnerNameSchema, t.Unknown()])),
          phoneNumber: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
          email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
        },
        { description: 'A structure for Dataset owner info.' },
      ),
    ),
    permissionGroupParams: t.Object(
      {
        permissionGroupId: t.Optional(t.Intersect([PermissionGroupIdSchema, t.Unknown()])),
        datasetPermissions: t.Optional(t.Intersect([ResourcePermissionsListSchema, t.Unknown()])),
      },
      {
        description:
          '<p>Permission group parameters for Dataset permissions.</p> <p>Here is an example of how you could specify the <code>PermissionGroupParams</code>:</p> <p> <code> { "permissionGroupId": "0r6fCRtSTUk4XPfXQe3M0g", "datasetPermissions": [ {"permission": "ViewDatasetDetails"}, {"permission": "AddDatasetData"}, {"permission": "EditDatasetMetadata"}, {"permission": "DeleteDataset"} ] } </code> </p>',
      },
    ),
    alias: t.Optional(
      t.String({
        pattern: '^alias\\/\\S+',
        minLength: 1,
        maxLength: 255,
        description: 'The unique resource identifier for a Dataset.',
      }),
    ),
    schemaDefinition: t.Optional(
      t.Object(
        { tabularSchemaConfig: t.Optional(t.Intersect([SchemaDefinitionSchema, t.Unknown()])) },
        { description: 'A union of schema types.' },
      ),
    ),
  }),
  GetDatasetParams: t.Object({
    datasetId: t.String({
      pattern: '[\\s\\S]*\\S[\\s\\S]*',
      minLength: 1,
      maxLength: 255,
      description: '1 - 255 character String',
    }),
  }),
  GetDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDatasetParams: t.Object({
    datasetId: t.String({ minLength: 1, maxLength: 26, description: 'ID for a given Dataset' }),
  }),
  UpdateDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDatasetBody: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 128,
        description: 'Idempotence Token for API operations',
      }),
    ),
    datasetTitle: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 255,
      description: 'Title for a given Dataset',
    }),
    kind: t.UnionEnum(['TABULAR', 'NON_TABULAR'], {
      description: 'Dataset Kind',
      default: undefined,
    }),
    datasetDescription: t.Optional(
      t.String({ pattern: '[\\s\\S]*', maxLength: 1000, description: 'Description of a dataset' }),
    ),
    alias: t.Optional(
      t.String({
        pattern: '^alias\\/\\S+',
        minLength: 1,
        maxLength: 255,
        description: 'The unique resource identifier for a Dataset.',
      }),
    ),
    schemaDefinition: t.Optional(
      t.Object(
        { tabularSchemaConfig: t.Optional(t.Intersect([SchemaDefinitionSchema, t.Unknown()])) },
        { description: 'A union of schema types.' },
      ),
    ),
  }),
  DeleteDatasetParams: t.Object({
    datasetId: t.String({ minLength: 1, maxLength: 26, description: 'ID for a given Dataset' }),
  }),
  DeleteDatasetQuery: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 128,
        description: 'Idempotence Token for API operations',
      }),
    ),
  }),
  DeleteDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type Datasetsv2Model = {
  [k in keyof typeof Datasetsv2Model]: UnwrapSchema<(typeof Datasetsv2Model)[k]>
}
