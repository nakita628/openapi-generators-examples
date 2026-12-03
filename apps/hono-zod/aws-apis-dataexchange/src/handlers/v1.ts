import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  StringSchema,
  AutoExportRevisionToS3RequestDetailsSchema,
  RevisionPublishedSchema,
  ExportAssetToSignedUrlRequestDetailsSchema,
  ExportAssetsToS3RequestDetailsSchema,
  ExportRevisionsToS3RequestDetailsSchema,
  ImportAssetFromSignedUrlRequestDetailsSchema,
  ImportAssetsFromS3RequestDetailsSchema,
  ImportAssetsFromRedshiftDataSharesRequestDetailsSchema,
  ImportAssetFromApiGatewayApiRequestDetailsSchema,
  CreateS3DataAccessFromS3BucketRequestDetailsSchema,
  ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/jobs/:JobId',
    sValidator('param', z.object({ JobId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/jobs/:JobId',
    sValidator('param', z.object({ JobId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/jobs/:JobId',
    sValidator('param', z.object({ JobId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/data-sets',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        origin: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data-sets',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        AssetType: z
          .enum([
            'S3_SNAPSHOT',
            'REDSHIFT_DATA_SHARE',
            'API_GATEWAY_API',
            'S3_DATA_ACCESS',
            'LAKE_FORMATION_DATA_PERMISSION',
          ])
          .meta({ description: 'The type of asset that is added to a data set.' }),
        Description: z
          .string()
          .meta({
            description:
              'A description for the data set. This value can be up to 16,348 characters long.',
          }),
        Name: z.string().meta({ description: 'The name of the data set.' }),
        Tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'A data set tag is an optional label that you can assign to a data set when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/event-actions',
    sValidator(
      'query',
      z.object({
        eventSourceId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/event-actions',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Action: z
          .object({
            ExportRevisionToS3: z
              .intersection(
                AutoExportRevisionToS3RequestDetailsSchema,
                z
                  .any()
                  .meta({ description: 'Details for the export revision to Amazon S3 action.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'What occurs after a certain event.' }),
        Event: z
          .object({
            RevisionPublished: z
              .intersection(
                RevisionPublishedSchema,
                z.any().meta({ description: 'What occurs to start the revision publish action.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'What occurs to start an action.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/jobs',
    sValidator(
      'query',
      z.object({
        dataSetId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        revisionId: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Details: z
          .object({
            ExportAssetToSignedUrl: z
              .intersection(
                ExportAssetToSignedUrlRequestDetailsSchema,
                z.any().meta({ description: 'Details about the export to signed URL request.' }),
              )
              .exactOptional(),
            ExportAssetsToS3: z
              .intersection(
                ExportAssetsToS3RequestDetailsSchema,
                z.any().meta({ description: 'Details about the export to Amazon S3 request.' }),
              )
              .exactOptional(),
            ExportRevisionsToS3: z
              .intersection(
                ExportRevisionsToS3RequestDetailsSchema,
                z.any().meta({ description: 'Details about the export to Amazon S3 request.' }),
              )
              .exactOptional(),
            ImportAssetFromSignedUrl: z
              .intersection(
                ImportAssetFromSignedUrlRequestDetailsSchema,
                z.any().meta({ description: 'Details about the import from Amazon S3 request.' }),
              )
              .exactOptional(),
            ImportAssetsFromS3: z
              .intersection(
                ImportAssetsFromS3RequestDetailsSchema,
                z
                  .any()
                  .meta({
                    description: 'Details about the import asset from API Gateway API request.',
                  }),
              )
              .exactOptional(),
            ImportAssetsFromRedshiftDataShares: z
              .intersection(
                ImportAssetsFromRedshiftDataSharesRequestDetailsSchema,
                z
                  .any()
                  .meta({
                    description: 'Details from an import from Amazon Redshift datashare request.',
                  }),
              )
              .exactOptional(),
            ImportAssetFromApiGatewayApi: z
              .intersection(
                ImportAssetFromApiGatewayApiRequestDetailsSchema,
                z.any().meta({ description: 'Details about the import from signed URL request.' }),
              )
              .exactOptional(),
            CreateS3DataAccessFromS3Bucket: z
              .intersection(
                CreateS3DataAccessFromS3BucketRequestDetailsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Details of the request to create S3 data access from the Amazon S3 bucket.',
                  }),
              )
              .exactOptional(),
            ImportAssetsFromLakeFormationTagPolicy: z
              .intersection(
                ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Request details for the ImportAssetsFromLakeFormationTagPolicy job.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The details for the request.' }),
        Type: z
          .enum([
            'IMPORT_ASSETS_FROM_S3',
            'IMPORT_ASSET_FROM_SIGNED_URL',
            'EXPORT_ASSETS_TO_S3',
            'EXPORT_ASSET_TO_SIGNED_URL',
            'EXPORT_REVISIONS_TO_S3',
            'IMPORT_ASSETS_FROM_REDSHIFT_DATA_SHARES',
            'IMPORT_ASSET_FROM_API_GATEWAY_API',
            'CREATE_S3_DATA_ACCESS_FROM_S3_BUCKET',
            'IMPORT_ASSETS_FROM_LAKE_FORMATION_TAG_POLICY',
          ])
          .meta({ description: 'The type of job to be created.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/data-sets/:DataSetId/revisions',
    sValidator('param', z.object({ DataSetId: z.string() })),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data-sets/:DataSetId/revisions',
    sValidator('param', z.object({ DataSetId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Comment: z
          .string()
          .min(0)
          .max(16384)
          .meta({ description: 'An optional comment about the revision.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'A revision tag is an optional label that you can assign to a revision when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId/assets/:AssetId',
    sValidator(
      'param',
      z.object({ AssetId: z.string(), DataSetId: z.string(), RevisionId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId/assets/:AssetId',
    sValidator(
      'param',
      z.object({ AssetId: z.string(), DataSetId: z.string(), RevisionId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId/assets/:AssetId',
    sValidator(
      'param',
      z.object({ AssetId: z.string(), DataSetId: z.string(), RevisionId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .meta({
            description:
              'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy" or "Table(s) included in LF-tag policy" are used as the name.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/data-sets/:DataSetId',
    sValidator('param', z.object({ DataSetId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/data-sets/:DataSetId',
    sValidator('param', z.object({ DataSetId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/data-sets/:DataSetId',
    sValidator('param', z.object({ DataSetId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Description: z
          .string()
          .meta({ description: 'The description for the data set.' })
          .exactOptional(),
        Name: z.string().meta({ description: 'The name of the data set.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/event-actions/:EventActionId',
    sValidator('param', z.object({ EventActionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/event-actions/:EventActionId',
    sValidator('param', z.object({ EventActionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/event-actions/:EventActionId',
    sValidator('param', z.object({ EventActionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Action: z
          .object({
            ExportRevisionToS3: z
              .intersection(
                AutoExportRevisionToS3RequestDetailsSchema,
                z
                  .any()
                  .meta({ description: 'Details for the export revision to Amazon S3 action.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'What occurs after a certain event.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId',
    sValidator('param', z.object({ DataSetId: z.string(), RevisionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId',
    sValidator('param', z.object({ DataSetId: z.string(), RevisionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId',
    sValidator('param', z.object({ DataSetId: z.string(), RevisionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Comment: z
          .string()
          .min(0)
          .max(16384)
          .meta({ description: 'An optional comment about the revision.' })
          .exactOptional(),
        Finalized: z
          .boolean()
          .meta({
            description:
              "Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId/assets',
    sValidator('param', z.object({ DataSetId: z.string(), RevisionId: z.string() })),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId/revoke',
    sValidator('param', z.object({ DataSetId: z.string(), RevisionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        RevocationComment: z
          .string()
          .min(10)
          .max(512)
          .meta({
            description:
              'A required comment to inform subscribers of the reason their access to the revision was revoked.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
