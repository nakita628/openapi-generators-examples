import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  FindingIdSchema,
  S3LogsConfigurationSchema,
  KubernetesConfigurationSchema,
  MalwareProtectionConfigurationSchema,
  TagValueSchema,
  DetectorFeatureConfigurationSchema,
  CriterionSchema,
  AccountDetailSchema,
  StringSchema,
  FindingTypeSchema,
  AccountIdSchema,
  FilterCriterionListSchema,
  OrderBySchema,
  CoverageFilterCriterionListSchema,
  CoverageStatisticsTypeSchema,
  FindingStatisticTypeSchema,
  AccountIdsSchema,
  DataSourceListSchema,
  ResourceListSchema,
  UsageFeatureListSchema,
  CoverageSortKeySchema,
  ScanCriterionSchema,
  MemberFeaturesConfigurationSchema,
  OrganizationS3LogsConfigurationSchema,
  OrganizationKubernetesConfigurationSchema,
  OrganizationMalwareProtectionConfigurationSchema,
  OrganizationFeatureConfigurationSchema,
} from '../components'

export const detectorHandler = new Hono()
  .get(
    '/detector/:detectorId/administrator',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    '/detector/:detectorId/administrator',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        administratorId: type('string').describe(
          "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
        ),
        invitationId: type('string').describe(
          'The value that is used to validate the administrator account to the member account.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/master',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    '/detector/:detectorId/master',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        masterId: type('string').describe(
          "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
        ),
        invitationId: type('string').describe(
          'The value that is used to validate the administrator account to the member account.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/archive',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        findingIds: type(type(FindingIdSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe('The IDs of the findings that you want to archive.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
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
    '/detector',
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
        enable: type('boolean').describe(
          'A Boolean value that specifies whether the detector is to be enabled.',
        ),
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The idempotency token for the create request.'),
        'findingPublishingFrequency?': type(
          "'FIFTEEN_MINUTES' | 'ONE_HOUR' | 'SIX_HOURS'",
        ).describe('A value that specifies how frequently updated findings are exported.'),
        'dataSources?': type({
          'S3Logs?': type(S3LogsConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether S3 data event logs are enabled as a data source.',
            ),
          ),
          'Kubernetes?': type(KubernetesConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether any Kubernetes logs are enabled as data sources.',
            ),
          ),
          'MalwareProtection?': type(MalwareProtectionConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether Malware Protection is enabled as a data source.',
            ),
          ),
        }).describe('Contains information about which data sources are enabled.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags to be added to a new detector resource.',
        ),
        'features?': type(DetectorFeatureConfigurationSchema)
          .array()
          .describe('A list of features that will be configured for the detector.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/filter',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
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
    '/detector/:detectorId/filter',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The name of the filter. Valid characters include period (.), underscore (_), dash (-), and alphanumeric characters. A whitespace is considered to be an invalid character.',
          ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
          ),
        'action?': type("'NOOP' | 'ARCHIVE'").describe(
          'Specifies the action that is to be applied to the findings that match the filter.',
        ),
        'rank?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
        ),
        findingCriteria: type({
          'Criterion?': type(CriterionSchema).and(
            type('unknown').describe(
              'Represents a map of finding properties that match specified conditions and values when querying findings.',
            ),
          ),
        }).describe('Contains information about the criteria used for querying findings.'),
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The idempotency token for the create request.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags to be added to a new filter resource.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/ipset',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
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
    '/detector/:detectorId/ipset',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(
            '<p>The user-friendly name to identify the IPSet.</p> <p> Allowed characters are alphanumeric, whitespace, dash (-), and underscores (_).</p>',
          ),
        format: type(
          "'TXT' | 'STIX' | 'OTX_CSV' | 'ALIEN_VAULT' | 'PROOF_POINT' | 'FIRE_EYE'",
        ).describe('The format of the file that contains the IPSet.'),
        location: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('The URI of the file that contains the IPSet. '),
        activate: type('boolean').describe(
          'A Boolean value that indicates whether GuardDuty is to start using the uploaded IPSet.',
        ),
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The idempotency token for the create request.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags to be added to a new IP set resource.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/member',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'nextToken?': 'string',
        'onlyAssociated?': 'string',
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
    '/detector/:detectorId/member',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        accountDetails: type(type(AccountDetailSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of account ID and email address pairs of the accounts that you want to associate with the GuardDuty administrator account.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/publishingDestination',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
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
    '/detector/:detectorId/publishingDestination',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        destinationType: type("'S3'").describe(
          'The type of resource for the publishing destination. Currently only Amazon S3 buckets are supported.',
        ),
        destinationProperties: type({
          'DestinationArn?': type(StringSchema).and(
            type('unknown').describe(
              '<p>The ARN of the resource to publish to.</p> <p>To specify an S3 bucket folder use the following format: <code>arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/</code> </p>',
            ),
          ),
          'KmsKeyArn?': type(StringSchema).and(
            type('unknown').describe('The ARN of the KMS key to use for encryption.'),
          ),
        }).describe(
          'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
        ),
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The idempotency token for the request.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/create',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        'findingTypes?': type(type(FindingTypeSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe('The types of sample findings to generate.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/threatintelset',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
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
    '/detector/:detectorId/threatintelset',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(
            'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
          ),
        format: type(
          "'TXT' | 'STIX' | 'OTX_CSV' | 'ALIEN_VAULT' | 'PROOF_POINT' | 'FIRE_EYE'",
        ).describe('The format of the file that contains the ThreatIntelSet.'),
        location: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('The URI of the file that contains the ThreatIntelSet. '),
        activate: type('boolean').describe(
          'A Boolean value that indicates whether GuardDuty is to start using the uploaded ThreatIntelSet.',
        ),
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The idempotency token for the create request.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags to be added to a new threat list resource.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    '/detector/:detectorId',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        'enable?': type('boolean').describe(
          'Specifies whether the detector is enabled or not enabled.',
        ),
        'findingPublishingFrequency?': type(
          "'FIFTEEN_MINUTES' | 'ONE_HOUR' | 'SIX_HOURS'",
        ).describe(
          'An enum value that specifies how frequently findings are exported, such as to CloudWatch Events.',
        ),
        'dataSources?': type({
          'S3Logs?': type(S3LogsConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether S3 data event logs are enabled as a data source.',
            ),
          ),
          'Kubernetes?': type(KubernetesConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether any Kubernetes logs are enabled as data sources.',
            ),
          ),
          'MalwareProtection?': type(MalwareProtectionConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether Malware Protection is enabled as a data source.',
            ),
          ),
        }).describe('Contains information about which data sources are enabled.'),
        'features?': type(DetectorFeatureConfigurationSchema)
          .array()
          .describe('Provides the features that will be updated for the detector.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
  .get(
    '/detector/:detectorId/filter/:filterName',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        filterName: 'string',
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
    '/detector/:detectorId/filter/:filterName',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        filterName: 'string',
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
    sValidator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
          ),
        'action?': type("'NOOP' | 'ARCHIVE'").describe(
          'Specifies the action that is to be applied to the findings that match the filter.',
        ),
        'rank?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
        ),
        'findingCriteria?': type({
          'Criterion?': type(CriterionSchema).and(
            type('unknown').describe(
              'Represents a map of finding properties that match specified conditions and values when querying findings.',
            ),
          ),
        }).describe('Contains information about the criteria used for querying findings.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId/filter/:filterName',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        filterName: 'string',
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
  .get(
    '/detector/:detectorId/ipset/:ipSetId',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        ipSetId: 'string',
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
    '/detector/:detectorId/ipset/:ipSetId',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        ipSetId: 'string',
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
    sValidator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('The unique ID that specifies the IPSet that you want to update.'),
        'location?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('The updated URI of the file that contains the IPSet. '),
        'activate?': type('boolean').describe(
          'The updated Boolean value that specifies whether the IPSet is active or not.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId/ipset/:ipSetId',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        ipSetId: 'string',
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
    '/detector/:detectorId/member/delete',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of account IDs of the GuardDuty member accounts that you want to delete.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/publishingDestination/:destinationId',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        destinationId: 'string',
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
    '/detector/:detectorId/publishingDestination/:destinationId',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        destinationId: 'string',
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
    sValidator(
      'json',
      type({
        'destinationProperties?': type({
          'DestinationArn?': type(StringSchema).and(
            type('unknown').describe(
              '<p>The ARN of the resource to publish to.</p> <p>To specify an S3 bucket folder use the following format: <code>arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/</code> </p>',
            ),
          ),
          'KmsKeyArn?': type(StringSchema).and(
            type('unknown').describe('The ARN of the KMS key to use for encryption.'),
          ),
        }).describe(
          'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId/publishingDestination/:destinationId',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        destinationId: 'string',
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
  .get(
    '/detector/:detectorId/threatintelset/:threatIntelSetId',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        threatIntelSetId: 'string',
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
    '/detector/:detectorId/threatintelset/:threatIntelSetId',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        threatIntelSetId: 'string',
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
    sValidator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('The unique ID that specifies the ThreatIntelSet that you want to update.'),
        'location?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('The updated URI of the file that contains the ThreateIntelSet.'),
        'activate?': type('boolean').describe(
          'The updated Boolean value that specifies whether the ThreateIntelSet is active or not.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId/threatintelset/:threatIntelSetId',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        threatIntelSetId: 'string',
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
    '/detector/:detectorId/malware-scans',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    ),
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
        'nextToken?': type('string').describe(
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
        ),
        'maxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
          'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50.',
        ),
        'filterCriteria?': type({
          'FilterCriterion?': type(FilterCriterionListSchema).and(
            type('unknown').describe(
              'Represents a condition that when matched will be added to the response of the operation.',
            ),
          ),
        }).describe(
          'Represents the criteria to be used in the filter for describing scan entries.',
        ),
        'sortCriteria?': type({
          'AttributeName?': type(StringSchema).and(
            type('unknown').describe(
              'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
            ),
          ),
          'OrderBy?': type(OrderBySchema).and(
            type('unknown').describe('The order by which the sorted findings are to be displayed.'),
          ),
        }).describe('Contains information about the criteria used for sorting findings.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/admin',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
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
    '/detector/:detectorId/admin',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        'autoEnable?': type('boolean').describe(
          '<p>Indicates whether to automatically enable member accounts in the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>',
        ),
        'dataSources?': type({
          'S3Logs?': type(OrganizationS3LogsConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether S3 data event logs are enabled for new members of the organization.',
            ),
          ),
          'Kubernetes?': type(OrganizationKubernetesConfigurationSchema).and(
            type('unknown').describe(
              'Describes the configuration of Kubernetes data sources for new members of the organization.',
            ),
          ),
          'MalwareProtection?': type(OrganizationMalwareProtectionConfigurationSchema).and(
            type('unknown').describe(
              'Describes the configuration of Malware Protection for new members of the organization.',
            ),
          ),
        }).describe(
          'An object that contains information on which data sources will be configured to be automatically enabled for new members within the organization.',
        ),
        'features?': type(OrganizationFeatureConfigurationSchema)
          .array()
          .describe('A list of features that will be configured for the organization.'),
        'autoEnableOrganizationMembers?': type("'NEW' | 'ALL' | 'NONE'").describe(
          '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization. </p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/administrator/disassociate',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    '/detector/:detectorId/master/disassociate',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    '/detector/:detectorId/member/disassociate',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of account IDs of the GuardDuty member accounts that you want to disassociate from the administrator account.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/coverage/statistics',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        'filterCriteria?': type({
          'FilterCriterion?': type(CoverageFilterCriterionListSchema).and(
            type('unknown').describe(
              'Represents a condition that when matched will be added to the response of the operation.',
            ),
          ),
        }).describe('Represents the criteria used in the filter.'),
        statisticsType: type(CoverageStatisticsTypeSchema)
          .array()
          .describe('Represents the statistics type used to aggregate the coverage details.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/get',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        findingIds: type(type(FindingIdSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe('The IDs of the findings that you want to retrieve.'),
        'sortCriteria?': type({
          'AttributeName?': type(StringSchema).and(
            type('unknown').describe(
              'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
            ),
          ),
          'OrderBy?': type(OrderBySchema).and(
            type('unknown').describe('The order by which the sorted findings are to be displayed.'),
          ),
        }).describe('Contains information about the criteria used for sorting findings.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/statistics',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        findingStatisticTypes: type(type(FindingStatisticTypeSchema).array())
          .and(type('0 <= unknown[] <= 10'))
          .describe('The types of finding statistics to retrieve.'),
        'findingCriteria?': type({
          'Criterion?': type(CriterionSchema).and(
            type('unknown').describe(
              'Represents a map of finding properties that match specified conditions and values when querying findings.',
            ),
          ),
        }).describe('Contains information about the criteria used for querying findings.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/malware-scan-settings',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    '/detector/:detectorId/malware-scan-settings',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        'scanResourceCriteria?': type({
          'Include?': type(ScanCriterionSchema).and(
            type('unknown').describe(
              'Represents condition that when matched will allow a malware scan for a certain resource.',
            ),
          ),
          'Exclude?': type(ScanCriterionSchema).and(
            type('unknown').describe(
              'Represents condition that when matched will prevent a malware scan for a certain resource.',
            ),
          ),
        }).describe(
          'Contains information about criteria used to filter resources before triggering malware scan.',
        ),
        'ebsSnapshotPreservation?': type("'NO_RETENTION' | 'RETENTION_WITH_FINDING'").describe(
          'An enum value representing possible snapshot preservation settings.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/detector/get',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('The account ID of the member account.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/get',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of account IDs of the GuardDuty member accounts that you want to describe.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/freeTrial/daysRemaining',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        'accountIds?': type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('A list of account identifiers of the GuardDuty member account.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/usage/statistics',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    ),
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
        usageStatisticsType: type(
          "'SUM_BY_ACCOUNT' | 'SUM_BY_DATA_SOURCE' | 'SUM_BY_RESOURCE' | 'TOP_RESOURCES' | 'SUM_BY_FEATURES'",
        ).describe('The type of usage statistics to retrieve.'),
        usageCriteria: type({
          'AccountIds?': type(AccountIdsSchema).and(
            type('unknown').describe('The account IDs to aggregate usage statistics from.'),
          ),
          'DataSources?': type(DataSourceListSchema).and(
            type('unknown').describe(
              'The data sources to aggregate usage statistics from.This parameter is deprecated, use Features instead',
            ),
          ),
          'Resources?': type(ResourceListSchema).and(
            type('unknown').describe(
              'The resources to aggregate usage statistics from. Only accepts exact resource names.',
            ),
          ),
          'Features?': type(UsageFeatureListSchema).and(
            type('unknown').describe('The features to aggregate usage statistics from.'),
          ),
        }).describe('Contains information about the criteria used to query usage statistics.'),
        'unit?': type('string').describe(
          'The currency unit you would like to view your usage statistics in. Current valid values are USD.',
        ),
        'maxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
          'The maximum number of results to return in the response.',
        ),
        'nextToken?': type('string').describe(
          'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/invite',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of account IDs of the accounts that you want to invite to GuardDuty as members.',
          ),
        'disableEmailNotification?': type('boolean').describe(
          'A Boolean value that specifies whether you want to disable email notification to the accounts that you are inviting to GuardDuty as members.',
        ),
        'message?': type('string').describe(
          "The invitation message that you want to send to the accounts that you're inviting to GuardDuty as members.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/coverage',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    ),
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
        'nextToken?': type('string').describe(
          'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
        ),
        'maxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
          'The maximum number of results to return in the response.',
        ),
        'filterCriteria?': type({
          'FilterCriterion?': type(CoverageFilterCriterionListSchema).and(
            type('unknown').describe(
              'Represents a condition that when matched will be added to the response of the operation.',
            ),
          ),
        }).describe('Represents the criteria used in the filter.'),
        'sortCriteria?': type({
          'AttributeName?': type(CoverageSortKeySchema).and(
            type('unknown').describe(
              'Represents the field name used to sort the coverage details.',
            ),
          ),
          'OrderBy?': type(OrderBySchema).and(
            type('unknown').describe('The order in which the sorted findings are to be displayed.'),
          ),
        }).describe('Information about the sorting criteria used in the coverage statistics.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    ),
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
        'findingCriteria?': type({
          'Criterion?': type(CriterionSchema).and(
            type('unknown').describe(
              'Represents a map of finding properties that match specified conditions and values when querying findings.',
            ),
          ),
        }).describe('Contains information about the criteria used for querying findings.'),
        'sortCriteria?': type({
          'AttributeName?': type(StringSchema).and(
            type('unknown').describe(
              'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
            ),
          ),
          'OrderBy?': type(OrderBySchema).and(
            type('unknown').describe('The order by which the sorted findings are to be displayed.'),
          ),
        }).describe('Contains information about the criteria used for sorting findings.'),
        'maxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
          'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50.',
        ),
        'nextToken?': type('string').describe(
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/start',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('A list of account IDs of the GuardDuty member accounts to start monitoring.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/stop',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('A list of account IDs for the member accounts to stop monitoring.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/unarchive',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        findingIds: type(type(FindingIdSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe('The IDs of the findings to unarchive.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/feedback',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        findingIds: type(type(FindingIdSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe('The IDs of the findings that you want to mark as useful or not useful.'),
        feedback: type("'USEFUL' | 'NOT_USEFUL'").describe('The feedback for the finding.'),
        'comments?': type('string').describe('Additional feedback about the GuardDuty findings.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/detector/update',
    sValidator(
      'param',
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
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
    sValidator(
      'json',
      type({
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('A list of member account IDs to be updated.'),
        'dataSources?': type({
          'S3Logs?': type(S3LogsConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether S3 data event logs are enabled as a data source.',
            ),
          ),
          'Kubernetes?': type(KubernetesConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether any Kubernetes logs are enabled as data sources.',
            ),
          ),
          'MalwareProtection?': type(MalwareProtectionConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether Malware Protection is enabled as a data source.',
            ),
          ),
        }).describe('Contains information about which data sources are enabled.'),
        'features?': type(MemberFeaturesConfigurationSchema)
          .array()
          .describe('A list of features that will be updated for the specified member accounts.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
