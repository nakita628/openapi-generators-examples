import { t, type UnwrapSchema } from 'elysia'
import {
  CatalogResourceSchema,
  DataCellsFilterResourceSchema,
  DataLakePrincipalStringSchema,
  DataLocationResourceSchema,
  DatabaseResourceSchema,
  LFTagKeyResourceSchema,
  LFTagPolicyResourceSchema,
  TableResourceSchema,
  TableWithColumnsResourceSchema,
} from '../../components/schemas'

export const ListpermissionsModel = {
  ListPermissionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListPermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListPermissionsBody: t.Object({
    CatalogId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
      }),
    ),
    Principal: t.Optional(
      t.Object(
        {
          DataLakePrincipalIdentifier: t.Optional(
            t.Intersect([DataLakePrincipalStringSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'The Lake Formation principal. Supported principals are IAM users or IAM roles.',
        },
      ),
    ),
    ResourceType: t.Optional(
      t.UnionEnum(
        [
          'CATALOG',
          'DATABASE',
          'TABLE',
          'DATA_LOCATION',
          'LF_TAG',
          'LF_TAG_POLICY',
          'LF_TAG_POLICY_DATABASE',
          'LF_TAG_POLICY_TABLE',
        ],
        {
          description: 'Specifies a resource type to filter the permissions returned.',
          default: undefined,
        },
      ),
    ),
    Resource: t.Optional(
      t.Object(
        {
          Catalog: t.Optional(t.Intersect([CatalogResourceSchema, t.Unknown()])),
          Database: t.Optional(t.Intersect([DatabaseResourceSchema, t.Unknown()])),
          Table: t.Optional(t.Intersect([TableResourceSchema, t.Unknown()])),
          TableWithColumns: t.Optional(t.Intersect([TableWithColumnsResourceSchema, t.Unknown()])),
          DataLocation: t.Optional(t.Intersect([DataLocationResourceSchema, t.Unknown()])),
          DataCellsFilter: t.Optional(t.Intersect([DataCellsFilterResourceSchema, t.Unknown()])),
          LFTag: t.Optional(t.Intersect([LFTagKeyResourceSchema, t.Unknown()])),
          LFTagPolicy: t.Optional(t.Intersect([LFTagPolicyResourceSchema, t.Unknown()])),
        },
        { description: 'A structure for the resource.' },
      ),
    ),
    NextToken: t.Optional(
      t.String({
        description: 'A continuation token, if this is not the first call to retrieve this list.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'The maximum number of results to return.',
      }),
    ),
    IncludeRelated: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 5,
        description: 'Indicates that related permissions should be included in the results.',
      }),
    ),
  }),
} as const

export type ListpermissionsModel = {
  [k in keyof typeof ListpermissionsModel]: UnwrapSchema<(typeof ListpermissionsModel)[k]>
}
