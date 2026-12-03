import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/administrator',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        administratorId: v.pipe(
          v.string(),
          v.description(
            "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
          ),
        ),
        invitationId: v.pipe(
          v.string(),
          v.description(
            'The value that is used to validate the administrator account to the member account.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/master',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/master',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        masterId: v.pipe(
          v.string(),
          v.description(
            "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
          ),
        ),
        invitationId: v.pipe(
          v.string(),
          v.description(
            'The value that is used to validate the administrator account to the member account.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/archive',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        findingIds: v.pipe(
          v.pipe(v.array(FindingIdSchema), v.minLength(0), v.maxLength(50)),
          v.description('The IDs of the findings that you want to archive.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        enable: v.pipe(
          v.boolean(),
          v.description('A Boolean value that specifies whether the detector is to be enabled.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
            v.description('The idempotency token for the create request.'),
          ),
        ),
        findingPublishingFrequency: v.optional(
          v.pipe(
            v.picklist(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS']),
            v.description('A value that specifies how frequently updated findings are exported.'),
          ),
        ),
        dataSources: v.optional(
          v.pipe(
            v.partial(
              v.object({
                S3Logs: v.intersect([
                  S3LogsConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether S3 data event logs are enabled as a data source.',
                    ),
                  ),
                ]),
                Kubernetes: v.intersect([
                  KubernetesConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether any Kubernetes logs are enabled as data sources.',
                    ),
                  ),
                ]),
                MalwareProtection: v.intersect([
                  MalwareProtectionConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether Malware Protection is enabled as a data source.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about which data sources are enabled.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to be added to a new detector resource.'),
          ),
        ),
        features: v.optional(
          v.pipe(
            v.array(DetectorFeatureConfigurationSchema),
            v.description('A list of features that will be configured for the detector.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/filter',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/filter',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(64)),
          v.description(
            'The name of the filter. Valid characters include period (.), underscore (_), dash (-), and alphanumeric characters. A whitespace is considered to be an invalid character.',
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
            v.description(
              'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
            ),
          ),
        ),
        action: v.optional(
          v.pipe(
            v.picklist(['NOOP', 'ARCHIVE']),
            v.description(
              'Specifies the action that is to be applied to the findings that match the filter.',
            ),
          ),
        ),
        rank: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description(
              'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
            ),
          ),
        ),
        findingCriteria: v.pipe(
          v.partial(
            v.object({
              Criterion: v.intersect([
                CriterionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Represents a map of finding properties that match specified conditions and values when querying findings.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Contains information about the criteria used for querying findings.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
            v.description('The idempotency token for the create request.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to be added to a new filter resource.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/ipset',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/ipset',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description(
            '<p>The user-friendly name to identify the IPSet.</p> <p> Allowed characters are alphanumeric, whitespace, dash (-), and underscores (_).</p>',
          ),
        ),
        format: v.pipe(
          v.picklist(['TXT', 'STIX', 'OTX_CSV', 'ALIEN_VAULT', 'PROOF_POINT', 'FIRE_EYE']),
          v.description('The format of the file that contains the IPSet.'),
        ),
        location: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description('The URI of the file that contains the IPSet. '),
        ),
        activate: v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that indicates whether GuardDuty is to start using the uploaded IPSet.',
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
            v.description('The idempotency token for the create request.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to be added to a new IP set resource.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/member',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          nextToken: v.string(),
          onlyAssociated: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        accountDetails: v.pipe(
          v.pipe(v.array(AccountDetailSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of account ID and email address pairs of the accounts that you want to associate with the GuardDuty administrator account.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/publishingDestination',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/publishingDestination',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        destinationType: v.pipe(
          v.literal('S3'),
          v.description(
            'The type of resource for the publishing destination. Currently only Amazon S3 buckets are supported.',
          ),
        ),
        destinationProperties: v.pipe(
          v.partial(
            v.object({
              DestinationArn: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The ARN of the resource to publish to.</p> <p>To specify an S3 bucket folder use the following format: <code>arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/</code> </p>',
                  ),
                ),
              ]),
              KmsKeyArn: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The ARN of the KMS key to use for encryption.')),
              ]),
            }),
          ),
          v.description(
            'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
            v.description('The idempotency token for the request.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/create',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          findingTypes: v.pipe(
            v.pipe(v.array(FindingTypeSchema), v.minLength(0), v.maxLength(50)),
            v.description('The types of sample findings to generate.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/threatintelset',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/threatintelset',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description(
            'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
          ),
        ),
        format: v.pipe(
          v.picklist(['TXT', 'STIX', 'OTX_CSV', 'ALIEN_VAULT', 'PROOF_POINT', 'FIRE_EYE']),
          v.description('The format of the file that contains the ThreatIntelSet.'),
        ),
        location: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description('The URI of the file that contains the ThreatIntelSet. '),
        ),
        activate: v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that indicates whether GuardDuty is to start using the uploaded ThreatIntelSet.',
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
            v.description('The idempotency token for the create request.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to be added to a new threat list resource.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          enable: v.pipe(
            v.boolean(),
            v.description('Specifies whether the detector is enabled or not enabled.'),
          ),
          findingPublishingFrequency: v.pipe(
            v.picklist(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS']),
            v.description(
              'An enum value that specifies how frequently findings are exported, such as to CloudWatch Events.',
            ),
          ),
          dataSources: v.pipe(
            v.partial(
              v.object({
                S3Logs: v.intersect([
                  S3LogsConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether S3 data event logs are enabled as a data source.',
                    ),
                  ),
                ]),
                Kubernetes: v.intersect([
                  KubernetesConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether any Kubernetes logs are enabled as data sources.',
                    ),
                  ),
                ]),
                MalwareProtection: v.intersect([
                  MalwareProtectionConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether Malware Protection is enabled as a data source.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about which data sources are enabled.'),
          ),
          features: v.pipe(
            v.array(DetectorFeatureConfigurationSchema),
            v.description('Provides the features that will be updated for the detector.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/filter/:filterName',
    sValidator(
      'param',
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        filterName: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/filter/:filterName',
    sValidator(
      'param',
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        filterName: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
            v.description(
              'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
            ),
          ),
          action: v.pipe(
            v.picklist(['NOOP', 'ARCHIVE']),
            v.description(
              'Specifies the action that is to be applied to the findings that match the filter.',
            ),
          ),
          rank: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description(
              'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
            ),
          ),
          findingCriteria: v.pipe(
            v.partial(
              v.object({
                Criterion: v.intersect([
                  CriterionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents a map of finding properties that match specified conditions and values when querying findings.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about the criteria used for querying findings.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId/filter/:filterName',
    sValidator(
      'param',
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        filterName: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/ipset/:ipSetId',
    sValidator(
      'param',
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        ipSetId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/ipset/:ipSetId',
    sValidator(
      'param',
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        ipSetId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
            v.description('The unique ID that specifies the IPSet that you want to update.'),
          ),
          location: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
            v.description('The updated URI of the file that contains the IPSet. '),
          ),
          activate: v.pipe(
            v.boolean(),
            v.description(
              'The updated Boolean value that specifies whether the IPSet is active or not.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId/ipset/:ipSetId',
    sValidator(
      'param',
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        ipSetId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/delete',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of account IDs of the GuardDuty member accounts that you want to delete.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/publishingDestination/:destinationId',
    sValidator(
      'param',
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        destinationId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/publishingDestination/:destinationId',
    sValidator(
      'param',
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        destinationId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          destinationProperties: v.pipe(
            v.partial(
              v.object({
                DestinationArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The ARN of the resource to publish to.</p> <p>To specify an S3 bucket folder use the following format: <code>arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/</code> </p>',
                    ),
                  ),
                ]),
                KmsKeyArn: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The ARN of the KMS key to use for encryption.')),
                ]),
              }),
            ),
            v.description(
              'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId/publishingDestination/:destinationId',
    sValidator(
      'param',
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        destinationId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/threatintelset/:threatIntelSetId',
    sValidator(
      'param',
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        threatIntelSetId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/threatintelset/:threatIntelSetId',
    sValidator(
      'param',
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        threatIntelSetId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
            v.description(
              'The unique ID that specifies the ThreatIntelSet that you want to update.',
            ),
          ),
          location: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
            v.description('The updated URI of the file that contains the ThreateIntelSet.'),
          ),
          activate: v.pipe(
            v.boolean(),
            v.description(
              'The updated Boolean value that specifies whether the ThreateIntelSet is active or not.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId/threatintelset/:threatIntelSetId',
    sValidator(
      'param',
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        threatIntelSetId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/malware-scans',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.description(
              'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
            ),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description(
              'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50.',
            ),
          ),
          filterCriteria: v.pipe(
            v.partial(
              v.object({
                FilterCriterion: v.intersect([
                  FilterCriterionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents a condition that when matched will be added to the response of the operation.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents the criteria to be used in the filter for describing scan entries.',
            ),
          ),
          sortCriteria: v.pipe(
            v.partial(
              v.object({
                AttributeName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
                    ),
                  ),
                ]),
                OrderBy: v.intersect([
                  OrderBySchema,
                  v.pipe(
                    v.any(),
                    v.description('The order by which the sorted findings are to be displayed.'),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about the criteria used for sorting findings.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/admin',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/admin',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          autoEnable: v.pipe(
            v.boolean(),
            v.description(
              '<p>Indicates whether to automatically enable member accounts in the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>',
            ),
          ),
          dataSources: v.pipe(
            v.partial(
              v.object({
                S3Logs: v.intersect([
                  OrganizationS3LogsConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether S3 data event logs are enabled for new members of the organization.',
                    ),
                  ),
                ]),
                Kubernetes: v.intersect([
                  OrganizationKubernetesConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes the configuration of Kubernetes data sources for new members of the organization.',
                    ),
                  ),
                ]),
                MalwareProtection: v.intersect([
                  OrganizationMalwareProtectionConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes the configuration of Malware Protection for new members of the organization.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'An object that contains information on which data sources will be configured to be automatically enabled for new members within the organization.',
            ),
          ),
          features: v.pipe(
            v.array(OrganizationFeatureConfigurationSchema),
            v.description('A list of features that will be configured for the organization.'),
          ),
          autoEnableOrganizationMembers: v.pipe(
            v.picklist(['NEW', 'ALL', 'NONE']),
            v.description(
              '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization. </p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/administrator/disassociate',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/master/disassociate',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/disassociate',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of account IDs of the GuardDuty member accounts that you want to disassociate from the administrator account.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/coverage/statistics',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        filterCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FilterCriterion: v.intersect([
                  CoverageFilterCriterionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents a condition that when matched will be added to the response of the operation.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Represents the criteria used in the filter.'),
          ),
        ),
        statisticsType: v.pipe(
          v.array(CoverageStatisticsTypeSchema),
          v.description('Represents the statistics type used to aggregate the coverage details.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/get',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        findingIds: v.pipe(
          v.pipe(v.array(FindingIdSchema), v.minLength(0), v.maxLength(50)),
          v.description('The IDs of the findings that you want to retrieve.'),
        ),
        sortCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AttributeName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
                    ),
                  ),
                ]),
                OrderBy: v.intersect([
                  OrderBySchema,
                  v.pipe(
                    v.any(),
                    v.description('The order by which the sorted findings are to be displayed.'),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about the criteria used for sorting findings.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/statistics',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        findingStatisticTypes: v.pipe(
          v.pipe(v.array(FindingStatisticTypeSchema), v.minLength(0), v.maxLength(10)),
          v.description('The types of finding statistics to retrieve.'),
        ),
        findingCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Criterion: v.intersect([
                  CriterionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents a map of finding properties that match specified conditions and values when querying findings.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about the criteria used for querying findings.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/malware-scan-settings',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/malware-scan-settings',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          scanResourceCriteria: v.pipe(
            v.partial(
              v.object({
                Include: v.intersect([
                  ScanCriterionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents condition that when matched will allow a malware scan for a certain resource.',
                    ),
                  ),
                ]),
                Exclude: v.intersect([
                  ScanCriterionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents condition that when matched will prevent a malware scan for a certain resource.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Contains information about criteria used to filter resources before triggering malware scan.',
            ),
          ),
          ebsSnapshotPreservation: v.pipe(
            v.picklist(['NO_RETENTION', 'RETENTION_WITH_FINDING']),
            v.description('An enum value representing possible snapshot preservation settings.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/detector/get',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description('The account ID of the member account.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/get',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of account IDs of the GuardDuty member accounts that you want to describe.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/freeTrial/daysRemaining',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          accountIds: v.pipe(
            v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
            v.description('A list of account identifiers of the GuardDuty member account.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/usage/statistics',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        usageStatisticsType: v.pipe(
          v.picklist([
            'SUM_BY_ACCOUNT',
            'SUM_BY_DATA_SOURCE',
            'SUM_BY_RESOURCE',
            'TOP_RESOURCES',
            'SUM_BY_FEATURES',
          ]),
          v.description('The type of usage statistics to retrieve.'),
        ),
        usageCriteria: v.pipe(
          v.partial(
            v.object({
              AccountIds: v.intersect([
                AccountIdsSchema,
                v.pipe(
                  v.any(),
                  v.description('The account IDs to aggregate usage statistics from.'),
                ),
              ]),
              DataSources: v.intersect([
                DataSourceListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The data sources to aggregate usage statistics from.This parameter is deprecated, use Features instead',
                  ),
                  v.metadata({ deprecated: true }),
                ),
              ]),
              Resources: v.intersect([
                ResourceListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The resources to aggregate usage statistics from. Only accepts exact resource names.',
                  ),
                ),
              ]),
              Features: v.intersect([
                UsageFeatureListSchema,
                v.pipe(v.any(), v.description('The features to aggregate usage statistics from.')),
              ]),
            }),
          ),
          v.description('Contains information about the criteria used to query usage statistics.'),
        ),
        unit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency unit you would like to view your usage statistics in. Current valid values are USD.',
            ),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description('The maximum number of results to return in the response.'),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/invite',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of account IDs of the accounts that you want to invite to GuardDuty as members.',
          ),
        ),
        disableEmailNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that specifies whether you want to disable email notification to the accounts that you are inviting to GuardDuty as members.',
            ),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The invitation message that you want to send to the accounts that you're inviting to GuardDuty as members.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/coverage',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.description(
              'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
            ),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description('The maximum number of results to return in the response.'),
          ),
          filterCriteria: v.pipe(
            v.partial(
              v.object({
                FilterCriterion: v.intersect([
                  CoverageFilterCriterionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents a condition that when matched will be added to the response of the operation.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Represents the criteria used in the filter.'),
          ),
          sortCriteria: v.pipe(
            v.partial(
              v.object({
                AttributeName: v.intersect([
                  CoverageSortKeySchema,
                  v.pipe(
                    v.any(),
                    v.description('Represents the field name used to sort the coverage details.'),
                  ),
                ]),
                OrderBy: v.intersect([
                  OrderBySchema,
                  v.pipe(
                    v.any(),
                    v.description('The order in which the sorted findings are to be displayed.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Information about the sorting criteria used in the coverage statistics.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          findingCriteria: v.pipe(
            v.partial(
              v.object({
                Criterion: v.intersect([
                  CriterionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents a map of finding properties that match specified conditions and values when querying findings.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about the criteria used for querying findings.'),
          ),
          sortCriteria: v.pipe(
            v.partial(
              v.object({
                AttributeName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
                    ),
                  ),
                ]),
                OrderBy: v.intersect([
                  OrderBySchema,
                  v.pipe(
                    v.any(),
                    v.description('The order by which the sorted findings are to be displayed.'),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about the criteria used for sorting findings.'),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description(
              'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50.',
            ),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/start',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of account IDs of the GuardDuty member accounts to start monitoring.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/stop',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description('A list of account IDs for the member accounts to stop monitoring.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/unarchive',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        findingIds: v.pipe(
          v.pipe(v.array(FindingIdSchema), v.minLength(0), v.maxLength(50)),
          v.description('The IDs of the findings to unarchive.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/feedback',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        findingIds: v.pipe(
          v.pipe(v.array(FindingIdSchema), v.minLength(0), v.maxLength(50)),
          v.description('The IDs of the findings that you want to mark as useful or not useful.'),
        ),
        feedback: v.pipe(
          v.picklist(['USEFUL', 'NOT_USEFUL']),
          v.description('The feedback for the finding.'),
        ),
        comments: v.optional(
          v.pipe(v.string(), v.description('Additional feedback about the GuardDuty findings.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/detector/update',
    sValidator(
      'param',
      v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description('A list of member account IDs to be updated.'),
        ),
        dataSources: v.optional(
          v.pipe(
            v.partial(
              v.object({
                S3Logs: v.intersect([
                  S3LogsConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether S3 data event logs are enabled as a data source.',
                    ),
                  ),
                ]),
                Kubernetes: v.intersect([
                  KubernetesConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether any Kubernetes logs are enabled as data sources.',
                    ),
                  ),
                ]),
                MalwareProtection: v.intersect([
                  MalwareProtectionConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether Malware Protection is enabled as a data source.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about which data sources are enabled.'),
          ),
        ),
        features: v.optional(
          v.pipe(
            v.array(MemberFeaturesConfigurationSchema),
            v.description(
              'A list of features that will be updated for the specified member accounts.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
