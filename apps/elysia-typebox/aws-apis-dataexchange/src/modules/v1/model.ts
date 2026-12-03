import { t, type UnwrapSchema } from 'elysia'
import {
  AutoExportRevisionToS3RequestDetailsSchema,
  CreateS3DataAccessFromS3BucketRequestDetailsSchema,
  ExportAssetToSignedUrlRequestDetailsSchema,
  ExportAssetsToS3RequestDetailsSchema,
  ExportRevisionsToS3RequestDetailsSchema,
  ImportAssetFromApiGatewayApiRequestDetailsSchema,
  ImportAssetFromSignedUrlRequestDetailsSchema,
  ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema,
  ImportAssetsFromRedshiftDataSharesRequestDetailsSchema,
  ImportAssetsFromS3RequestDetailsSchema,
  RevisionPublishedSchema,
  StringSchema,
} from '../../components/schemas'

export const V1Model = {
  GetJobParams: t.Object({ JobId: t.String() }),
  GetJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CancelJobParams: t.Object({ JobId: t.String() }),
  CancelJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartJobParams: t.Object({ JobId: t.String() }),
  StartJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDataSetsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 200 })),
    nextToken: t.Optional(t.String()),
    origin: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDataSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDataSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDataSetBody: t.Object({
    AssetType: t.UnionEnum(
      [
        'S3_SNAPSHOT',
        'REDSHIFT_DATA_SHARE',
        'API_GATEWAY_API',
        'S3_DATA_ACCESS',
        'LAKE_FORMATION_DATA_PERMISSION',
      ],
      { description: 'The type of asset that is added to a data set.', default: undefined },
    ),
    Description: t.String({
      description:
        'A description for the data set. This value can be up to 16,348 characters long.',
    }),
    Name: t.String({ description: 'The name of the data set.' }),
    Tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A data set tag is an optional label that you can assign to a data set when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
      }),
    ),
  }),
  ListEventActionsQuery: t.Object({
    eventSourceId: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 200 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListEventActionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEventActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEventActionBody: t.Object({
    Action: t.Object(
      {
        ExportRevisionToS3: t.Optional(
          t.Intersect([AutoExportRevisionToS3RequestDetailsSchema, t.Unknown()]),
        ),
      },
      { description: 'What occurs after a certain event.' },
    ),
    Event: t.Object(
      { RevisionPublished: t.Optional(t.Intersect([RevisionPublishedSchema, t.Unknown()])) },
      { description: 'What occurs to start an action.' },
    ),
  }),
  ListJobsQuery: t.Object({
    dataSetId: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 200 })),
    nextToken: t.Optional(t.String()),
    revisionId: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobBody: t.Object({
    Details: t.Object(
      {
        ExportAssetToSignedUrl: t.Optional(
          t.Intersect([ExportAssetToSignedUrlRequestDetailsSchema, t.Unknown()]),
        ),
        ExportAssetsToS3: t.Optional(
          t.Intersect([ExportAssetsToS3RequestDetailsSchema, t.Unknown()]),
        ),
        ExportRevisionsToS3: t.Optional(
          t.Intersect([ExportRevisionsToS3RequestDetailsSchema, t.Unknown()]),
        ),
        ImportAssetFromSignedUrl: t.Optional(
          t.Intersect([ImportAssetFromSignedUrlRequestDetailsSchema, t.Unknown()]),
        ),
        ImportAssetsFromS3: t.Optional(
          t.Intersect([ImportAssetsFromS3RequestDetailsSchema, t.Unknown()]),
        ),
        ImportAssetsFromRedshiftDataShares: t.Optional(
          t.Intersect([ImportAssetsFromRedshiftDataSharesRequestDetailsSchema, t.Unknown()]),
        ),
        ImportAssetFromApiGatewayApi: t.Optional(
          t.Intersect([ImportAssetFromApiGatewayApiRequestDetailsSchema, t.Unknown()]),
        ),
        CreateS3DataAccessFromS3Bucket: t.Optional(
          t.Intersect([CreateS3DataAccessFromS3BucketRequestDetailsSchema, t.Unknown()]),
        ),
        ImportAssetsFromLakeFormationTagPolicy: t.Optional(
          t.Intersect([ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema, t.Unknown()]),
        ),
      },
      { description: 'The details for the request.' },
    ),
    Type: t.UnionEnum(
      [
        'IMPORT_ASSETS_FROM_S3',
        'IMPORT_ASSET_FROM_SIGNED_URL',
        'EXPORT_ASSETS_TO_S3',
        'EXPORT_ASSET_TO_SIGNED_URL',
        'EXPORT_REVISIONS_TO_S3',
        'IMPORT_ASSETS_FROM_REDSHIFT_DATA_SHARES',
        'IMPORT_ASSET_FROM_API_GATEWAY_API',
        'CREATE_S3_DATA_ACCESS_FROM_S3_BUCKET',
        'IMPORT_ASSETS_FROM_LAKE_FORMATION_TAG_POLICY',
      ],
      { description: 'The type of job to be created.', default: undefined },
    ),
  }),
  ListDataSetRevisionsParams: t.Object({ DataSetId: t.String() }),
  ListDataSetRevisionsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 200 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDataSetRevisionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRevisionParams: t.Object({ DataSetId: t.String() }),
  CreateRevisionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRevisionBody: t.Object({
    Comment: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 16384,
        description: 'An optional comment about the revision.',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A revision tag is an optional label that you can assign to a revision when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
      }),
    ),
  }),
  GetAssetParams: t.Object({ AssetId: t.String(), DataSetId: t.String(), RevisionId: t.String() }),
  GetAssetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteAssetParams: t.Object({
    AssetId: t.String(),
    DataSetId: t.String(),
    RevisionId: t.String(),
  }),
  DeleteAssetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAssetParams: t.Object({
    AssetId: t.String(),
    DataSetId: t.String(),
    RevisionId: t.String(),
  }),
  UpdateAssetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAssetBody: t.Object({
    Name: t.String({
      description:
        'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy" or "Table(s) included in LF-tag policy" are used as the name.',
    }),
  }),
  GetDataSetParams: t.Object({ DataSetId: t.String() }),
  GetDataSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteDataSetParams: t.Object({ DataSetId: t.String() }),
  DeleteDataSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDataSetParams: t.Object({ DataSetId: t.String() }),
  UpdateDataSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDataSetBody: t.Object({
    Description: t.Optional(t.String({ description: 'The description for the data set.' })),
    Name: t.Optional(t.String({ description: 'The name of the data set.' })),
  }),
  GetEventActionParams: t.Object({ EventActionId: t.String() }),
  GetEventActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteEventActionParams: t.Object({ EventActionId: t.String() }),
  DeleteEventActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEventActionParams: t.Object({ EventActionId: t.String() }),
  UpdateEventActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEventActionBody: t.Object({
    Action: t.Optional(
      t.Object(
        {
          ExportRevisionToS3: t.Optional(
            t.Intersect([AutoExportRevisionToS3RequestDetailsSchema, t.Unknown()]),
          ),
        },
        { description: 'What occurs after a certain event.' },
      ),
    ),
  }),
  GetRevisionParams: t.Object({ DataSetId: t.String(), RevisionId: t.String() }),
  GetRevisionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteRevisionParams: t.Object({ DataSetId: t.String(), RevisionId: t.String() }),
  DeleteRevisionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRevisionParams: t.Object({ DataSetId: t.String(), RevisionId: t.String() }),
  UpdateRevisionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRevisionBody: t.Object({
    Comment: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 16384,
        description: 'An optional comment about the revision.',
      }),
    ),
    Finalized: t.Optional(
      t.Boolean({
        description:
          "Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products.",
      }),
    ),
  }),
  ListRevisionAssetsParams: t.Object({ DataSetId: t.String(), RevisionId: t.String() }),
  ListRevisionAssetsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 200 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListRevisionAssetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RevokeRevisionParams: t.Object({ DataSetId: t.String(), RevisionId: t.String() }),
  RevokeRevisionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RevokeRevisionBody: t.Object({
    RevocationComment: t.String({
      minLength: 10,
      maxLength: 512,
      description:
        'A required comment to inform subscribers of the reason their access to the revision was revoked.',
    }),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
