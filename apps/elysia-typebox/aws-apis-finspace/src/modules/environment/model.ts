import { t, type UnwrapSchema } from 'elysia'
import {
  AttributeMapSchema,
  DataBundleArnSchema,
  EmailIdSchema,
  FederationProviderNameSchema,
  NameStringSchema,
  SamlMetadataDocumentSchema,
  TagValueSchema,
  UrlSchema,
  UrnSchema,
} from '../../components/schemas'

export const EnvironmentModel = {
  ListEnvironmentsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '.*', minLength: 1, maxLength: 1000 })),
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
  }),
  ListEnvironmentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEnvironmentBody: t.Object({
    name: t.String({
      pattern: '^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$',
      minLength: 1,
      maxLength: 255,
      description: 'The name of the FinSpace environment to be created.',
    }),
    description: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9. ]{1,1000}$',
        minLength: 1,
        maxLength: 1000,
        description: 'The description of the FinSpace environment to be created.',
      }),
    ),
    kmsKeyId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z-0-9-:\\/]*$',
        minLength: 1,
        maxLength: 1000,
        description: 'The KMS key id to encrypt your data in the FinSpace environment.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'Add tags to your FinSpace environment.',
      }),
    ),
    federationMode: t.Optional(
      t.UnionEnum(['FEDERATED', 'LOCAL'], {
        description:
          '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
        default: undefined,
      }),
    ),
    federationParameters: t.Optional(
      t.Object(
        {
          samlMetadataDocument: t.Optional(t.Intersect([SamlMetadataDocumentSchema, t.Unknown()])),
          samlMetadataURL: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
          applicationCallBackURL: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
          federationURN: t.Optional(t.Intersect([UrnSchema, t.Unknown()])),
          federationProviderName: t.Optional(
            t.Intersect([FederationProviderNameSchema, t.Unknown()]),
          ),
          attributeMap: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])),
        },
        { description: 'Configuration information when authentication mode is FEDERATED.' },
      ),
    ),
    superuserParameters: t.Optional(
      t.Object(
        {
          emailAddress: t.Optional(t.Intersect([EmailIdSchema, t.Unknown()])),
          firstName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
          lastName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
        },
        { description: 'Configuration information for the superuser.' },
      ),
    ),
    dataBundles: t.Optional(
      t.Array(DataBundleArnSchema, {
        description:
          '<p>The list of Amazon Resource Names (ARN) of the data bundles to install. Currently supported data bundle ARNs:</p> <ul> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/capital-markets-sample</code> - Contains sample Capital Markets datasets, categories and controlled vocabularies.</p> </li> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/taq</code> (default) - Contains trades and quotes data in addition to sample Capital Markets data.</p> </li> </ul>',
      }),
    ),
  }),
  GetEnvironmentParams: t.Object({
    environmentId: t.String({ pattern: '^[a-zA-Z0-9]{1,26}$', minLength: 1, maxLength: 26 }),
  }),
  GetEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEnvironmentParams: t.Object({
    environmentId: t.String({ pattern: '^[a-zA-Z0-9]{1,26}$', minLength: 1, maxLength: 26 }),
  }),
  UpdateEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEnvironmentBody: t.Object({
    name: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$',
        minLength: 1,
        maxLength: 255,
        description: 'The name of the environment.',
      }),
    ),
    description: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9. ]{1,1000}$',
        minLength: 1,
        maxLength: 1000,
        description: 'The description of the environment.',
      }),
    ),
    federationMode: t.Optional(
      t.UnionEnum(['FEDERATED', 'LOCAL'], {
        description:
          '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
        default: undefined,
      }),
    ),
    federationParameters: t.Optional(
      t.Object(
        {
          samlMetadataDocument: t.Optional(t.Intersect([SamlMetadataDocumentSchema, t.Unknown()])),
          samlMetadataURL: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
          applicationCallBackURL: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
          federationURN: t.Optional(t.Intersect([UrnSchema, t.Unknown()])),
          federationProviderName: t.Optional(
            t.Intersect([FederationProviderNameSchema, t.Unknown()]),
          ),
          attributeMap: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])),
        },
        { description: 'Configuration information when authentication mode is FEDERATED.' },
      ),
    ),
  }),
  DeleteEnvironmentParams: t.Object({
    environmentId: t.String({ pattern: '^[a-zA-Z0-9]{1,26}$', minLength: 1, maxLength: 26 }),
  }),
  DeleteEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type EnvironmentModel = {
  [k in keyof typeof EnvironmentModel]: UnwrapSchema<(typeof EnvironmentModel)[k]>
}
