import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ JobId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/jobs/:JobId',
    sValidator('param', type({ JobId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/jobs/:JobId',
    sValidator('param', type({ JobId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/data-sets',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'nextToken?': 'string',
        'origin?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data-sets',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        AssetType: type(
          "'S3_SNAPSHOT' | 'REDSHIFT_DATA_SHARE' | 'API_GATEWAY_API' | 'S3_DATA_ACCESS' | 'LAKE_FORMATION_DATA_PERMISSION'",
        ).describe('The type of asset that is added to a data set.'),
        Description: type('string').describe(
          'A description for the data set. This value can be up to 16,348 characters long.',
        ),
        Name: type('string').describe('The name of the data set.'),
        'Tags?': type({ '[string]': StringSchema }).describe(
          'A data set tag is an optional label that you can assign to a data set when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/event-actions',
    sValidator(
      'query',
      type({
        'eventSourceId?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/event-actions',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        Action: type({
          'ExportRevisionToS3?': type(AutoExportRevisionToS3RequestDetailsSchema).and(
            type('unknown').describe('Details for the export revision to Amazon S3 action.'),
          ),
        }).describe('What occurs after a certain event.'),
        Event: type({
          'RevisionPublished?': type(RevisionPublishedSchema).and(
            type('unknown').describe('What occurs to start the revision publish action.'),
          ),
        }).describe('What occurs to start an action.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/jobs',
    sValidator(
      'query',
      type({
        'dataSetId?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'nextToken?': 'string',
        'revisionId?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        Details: type({
          'ExportAssetToSignedUrl?': type(ExportAssetToSignedUrlRequestDetailsSchema).and(
            type('unknown').describe('Details about the export to signed URL request.'),
          ),
          'ExportAssetsToS3?': type(ExportAssetsToS3RequestDetailsSchema).and(
            type('unknown').describe('Details about the export to Amazon S3 request.'),
          ),
          'ExportRevisionsToS3?': type(ExportRevisionsToS3RequestDetailsSchema).and(
            type('unknown').describe('Details about the export to Amazon S3 request.'),
          ),
          'ImportAssetFromSignedUrl?': type(ImportAssetFromSignedUrlRequestDetailsSchema).and(
            type('unknown').describe('Details about the import from Amazon S3 request.'),
          ),
          'ImportAssetsFromS3?': type(ImportAssetsFromS3RequestDetailsSchema).and(
            type('unknown').describe(
              'Details about the import asset from API Gateway API request.',
            ),
          ),
          'ImportAssetsFromRedshiftDataShares?': type(
            ImportAssetsFromRedshiftDataSharesRequestDetailsSchema,
          ).and(
            type('unknown').describe(
              'Details from an import from Amazon Redshift datashare request.',
            ),
          ),
          'ImportAssetFromApiGatewayApi?': type(
            ImportAssetFromApiGatewayApiRequestDetailsSchema,
          ).and(type('unknown').describe('Details about the import from signed URL request.')),
          'CreateS3DataAccessFromS3Bucket?': type(
            CreateS3DataAccessFromS3BucketRequestDetailsSchema,
          ).and(
            type('unknown').describe(
              'Details of the request to create S3 data access from the Amazon S3 bucket.',
            ),
          ),
          'ImportAssetsFromLakeFormationTagPolicy?': type(
            ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema,
          ).and(
            type('unknown').describe(
              'Request details for the ImportAssetsFromLakeFormationTagPolicy job.',
            ),
          ),
        }).describe('The details for the request.'),
        Type: type(
          "'IMPORT_ASSETS_FROM_S3' | 'IMPORT_ASSET_FROM_SIGNED_URL' | 'EXPORT_ASSETS_TO_S3' | 'EXPORT_ASSET_TO_SIGNED_URL' | 'EXPORT_REVISIONS_TO_S3' | 'IMPORT_ASSETS_FROM_REDSHIFT_DATA_SHARES' | 'IMPORT_ASSET_FROM_API_GATEWAY_API' | 'CREATE_S3_DATA_ACCESS_FROM_S3_BUCKET' | 'IMPORT_ASSETS_FROM_LAKE_FORMATION_TAG_POLICY'",
        ).describe('The type of job to be created.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/data-sets/:DataSetId/revisions',
    sValidator('param', type({ DataSetId: 'string' })),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data-sets/:DataSetId/revisions',
    sValidator('param', type({ DataSetId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'Comment?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          )
          .describe('An optional comment about the revision.'),
        'Tags?': type({ '[string]': StringSchema }).describe(
          'A revision tag is an optional label that you can assign to a revision when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId/assets/:AssetId',
    sValidator('param', type({ AssetId: 'string', DataSetId: 'string', RevisionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId/assets/:AssetId',
    sValidator('param', type({ AssetId: 'string', DataSetId: 'string', RevisionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId/assets/:AssetId',
    sValidator('param', type({ AssetId: 'string', DataSetId: 'string', RevisionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        Name: type('string').describe(
          'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy" or "Table(s) included in LF-tag policy" are used as the name.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/data-sets/:DataSetId',
    sValidator('param', type({ DataSetId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/data-sets/:DataSetId',
    sValidator('param', type({ DataSetId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/data-sets/:DataSetId',
    sValidator('param', type({ DataSetId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'Description?': type('string').describe('The description for the data set.'),
        'Name?': type('string').describe('The name of the data set.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/event-actions/:EventActionId',
    sValidator('param', type({ EventActionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/event-actions/:EventActionId',
    sValidator('param', type({ EventActionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/event-actions/:EventActionId',
    sValidator('param', type({ EventActionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'Action?': type({
          'ExportRevisionToS3?': type(AutoExportRevisionToS3RequestDetailsSchema).and(
            type('unknown').describe('Details for the export revision to Amazon S3 action.'),
          ),
        }).describe('What occurs after a certain event.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId',
    sValidator('param', type({ DataSetId: 'string', RevisionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId',
    sValidator('param', type({ DataSetId: 'string', RevisionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId',
    sValidator('param', type({ DataSetId: 'string', RevisionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'Comment?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          )
          .describe('An optional comment about the revision.'),
        'Finalized?': type('boolean').describe(
          "Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId/assets',
    sValidator('param', type({ DataSetId: 'string', RevisionId: 'string' })),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId/revoke',
    sValidator('param', type({ DataSetId: 'string', RevisionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        RevocationComment: type('string')
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'A required comment to inform subscribers of the reason their access to the revision was revoked.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
