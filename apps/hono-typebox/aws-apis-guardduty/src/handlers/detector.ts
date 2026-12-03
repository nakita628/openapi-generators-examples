import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/administrator',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        administratorId: Type.String({
          description:
            "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
        }),
        invitationId: Type.String({
          description:
            'The value that is used to validate the administrator account to the member account.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/master',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/master',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        masterId: Type.String({
          description:
            "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
        }),
        invitationId: Type.String({
          description:
            'The value that is used to validate the administrator account to the member account.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/archive',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        findingIds: Type.Array(FindingIdSchema, {
          minItems: 0,
          maxItems: 50,
          description: 'The IDs of the findings that you want to archive.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        enable: Type.Boolean({
          description: 'A Boolean value that specifies whether the detector is to be enabled.',
        }),
        clientToken: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 64,
            description: 'The idempotency token for the create request.',
          }),
        ),
        findingPublishingFrequency: Type.Optional(
          Type.Union(
            [Type.Literal('FIFTEEN_MINUTES'), Type.Literal('ONE_HOUR'), Type.Literal('SIX_HOURS')],
            { description: 'A value that specifies how frequently updated findings are exported.' },
          ),
        ),
        dataSources: Type.Optional(
          Type.Object(
            {
              S3Logs: Type.Optional(
                Type.Intersect([
                  S3LogsConfigurationSchema,
                  Type.Any({
                    description:
                      'Describes whether S3 data event logs are enabled as a data source.',
                  }),
                ]),
              ),
              Kubernetes: Type.Optional(
                Type.Intersect([
                  KubernetesConfigurationSchema,
                  Type.Any({
                    description:
                      'Describes whether any Kubernetes logs are enabled as data sources.',
                  }),
                ]),
              ),
              MalwareProtection: Type.Optional(
                Type.Intersect([
                  MalwareProtectionConfigurationSchema,
                  Type.Any({
                    description:
                      'Describes whether Malware Protection is enabled as a data source.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about which data sources are enabled.' },
          ),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 200,
            description: 'The tags to be added to a new detector resource.',
          }),
        ),
        features: Type.Optional(
          Type.Array(DetectorFeatureConfigurationSchema, {
            description: 'A list of features that will be configured for the detector.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/filter',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/filter',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          minLength: 3,
          maxLength: 64,
          description:
            'The name of the filter. Valid characters include period (.), underscore (_), dash (-), and alphanumeric characters. A whitespace is considered to be an invalid character.',
        }),
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 512,
            description:
              'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
          }),
        ),
        action: Type.Optional(
          Type.Union([Type.Literal('NOOP'), Type.Literal('ARCHIVE')], {
            description:
              'Specifies the action that is to be applied to the findings that match the filter.',
          }),
        ),
        rank: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description:
              'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
          }),
        ),
        findingCriteria: Type.Object(
          {
            Criterion: Type.Optional(
              Type.Intersect([
                CriterionSchema,
                Type.Any({
                  description:
                    'Represents a map of finding properties that match specified conditions and values when querying findings.',
                }),
              ]),
            ),
          },
          { description: 'Contains information about the criteria used for querying findings.' },
        ),
        clientToken: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 64,
            description: 'The idempotency token for the create request.',
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 200,
            description: 'The tags to be added to a new filter resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/ipset',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/ipset',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          minLength: 1,
          maxLength: 300,
          description:
            '<p>The user-friendly name to identify the IPSet.</p> <p> Allowed characters are alphanumeric, whitespace, dash (-), and underscores (_).</p>',
        }),
        format: Type.Union(
          [
            Type.Literal('TXT'),
            Type.Literal('STIX'),
            Type.Literal('OTX_CSV'),
            Type.Literal('ALIEN_VAULT'),
            Type.Literal('PROOF_POINT'),
            Type.Literal('FIRE_EYE'),
          ],
          { description: 'The format of the file that contains the IPSet.' },
        ),
        location: Type.String({
          minLength: 1,
          maxLength: 300,
          description: 'The URI of the file that contains the IPSet. ',
        }),
        activate: Type.Boolean({
          description:
            'A Boolean value that indicates whether GuardDuty is to start using the uploaded IPSet.',
        }),
        clientToken: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 64,
            description: 'The idempotency token for the create request.',
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 200,
            description: 'The tags to be added to a new IP set resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/member',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        onlyAssociated: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        accountDetails: Type.Array(AccountDetailSchema, {
          minItems: 1,
          maxItems: 50,
          description:
            'A list of account ID and email address pairs of the accounts that you want to associate with the GuardDuty administrator account.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/publishingDestination',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/publishingDestination',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        destinationType: Type.Literal('S3', {
          description:
            'The type of resource for the publishing destination. Currently only Amazon S3 buckets are supported.',
        }),
        destinationProperties: Type.Object(
          {
            DestinationArn: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    '<p>The ARN of the resource to publish to.</p> <p>To specify an S3 bucket folder use the following format: <code>arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/</code> </p>',
                }),
              ]),
            ),
            KmsKeyArn: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({ description: 'The ARN of the KMS key to use for encryption.' }),
              ]),
            ),
          },
          {
            description:
              'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
          },
        ),
        clientToken: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 64,
            description: 'The idempotency token for the request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/create',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        findingTypes: Type.Optional(
          Type.Array(FindingTypeSchema, {
            minItems: 0,
            maxItems: 50,
            description: 'The types of sample findings to generate.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/threatintelset',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/threatintelset',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          minLength: 1,
          maxLength: 300,
          description:
            'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
        }),
        format: Type.Union(
          [
            Type.Literal('TXT'),
            Type.Literal('STIX'),
            Type.Literal('OTX_CSV'),
            Type.Literal('ALIEN_VAULT'),
            Type.Literal('PROOF_POINT'),
            Type.Literal('FIRE_EYE'),
          ],
          { description: 'The format of the file that contains the ThreatIntelSet.' },
        ),
        location: Type.String({
          minLength: 1,
          maxLength: 300,
          description: 'The URI of the file that contains the ThreatIntelSet. ',
        }),
        activate: Type.Boolean({
          description:
            'A Boolean value that indicates whether GuardDuty is to start using the uploaded ThreatIntelSet.',
        }),
        clientToken: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 64,
            description: 'The idempotency token for the create request.',
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 200,
            description: 'The tags to be added to a new threat list resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        enable: Type.Optional(
          Type.Boolean({
            description: 'Specifies whether the detector is enabled or not enabled.',
          }),
        ),
        findingPublishingFrequency: Type.Optional(
          Type.Union(
            [Type.Literal('FIFTEEN_MINUTES'), Type.Literal('ONE_HOUR'), Type.Literal('SIX_HOURS')],
            {
              description:
                'An enum value that specifies how frequently findings are exported, such as to CloudWatch Events.',
            },
          ),
        ),
        dataSources: Type.Optional(
          Type.Object(
            {
              S3Logs: Type.Optional(
                Type.Intersect([
                  S3LogsConfigurationSchema,
                  Type.Any({
                    description:
                      'Describes whether S3 data event logs are enabled as a data source.',
                  }),
                ]),
              ),
              Kubernetes: Type.Optional(
                Type.Intersect([
                  KubernetesConfigurationSchema,
                  Type.Any({
                    description:
                      'Describes whether any Kubernetes logs are enabled as data sources.',
                  }),
                ]),
              ),
              MalwareProtection: Type.Optional(
                Type.Intersect([
                  MalwareProtectionConfigurationSchema,
                  Type.Any({
                    description:
                      'Describes whether Malware Protection is enabled as a data source.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about which data sources are enabled.' },
          ),
        ),
        features: Type.Optional(
          Type.Array(DetectorFeatureConfigurationSchema, {
            description: 'Provides the features that will be updated for the detector.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/filter/:filterName',
    tbValidator(
      'param',
      Type.Object({
        detectorId: Type.String({ minLength: 1, maxLength: 300 }),
        filterName: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/filter/:filterName',
    tbValidator(
      'param',
      Type.Object({
        detectorId: Type.String({ minLength: 1, maxLength: 300 }),
        filterName: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 512,
            description:
              'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
          }),
        ),
        action: Type.Optional(
          Type.Union([Type.Literal('NOOP'), Type.Literal('ARCHIVE')], {
            description:
              'Specifies the action that is to be applied to the findings that match the filter.',
          }),
        ),
        rank: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description:
              'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
          }),
        ),
        findingCriteria: Type.Optional(
          Type.Object(
            {
              Criterion: Type.Optional(
                Type.Intersect([
                  CriterionSchema,
                  Type.Any({
                    description:
                      'Represents a map of finding properties that match specified conditions and values when querying findings.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about the criteria used for querying findings.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId/filter/:filterName',
    tbValidator(
      'param',
      Type.Object({
        detectorId: Type.String({ minLength: 1, maxLength: 300 }),
        filterName: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/ipset/:ipSetId',
    tbValidator(
      'param',
      Type.Object({
        detectorId: Type.String({ minLength: 1, maxLength: 300 }),
        ipSetId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/ipset/:ipSetId',
    tbValidator(
      'param',
      Type.Object({
        detectorId: Type.String({ minLength: 1, maxLength: 300 }),
        ipSetId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 300,
            description: 'The unique ID that specifies the IPSet that you want to update.',
          }),
        ),
        location: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 300,
            description: 'The updated URI of the file that contains the IPSet. ',
          }),
        ),
        activate: Type.Optional(
          Type.Boolean({
            description:
              'The updated Boolean value that specifies whether the IPSet is active or not.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId/ipset/:ipSetId',
    tbValidator(
      'param',
      Type.Object({
        detectorId: Type.String({ minLength: 1, maxLength: 300 }),
        ipSetId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/delete',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        accountIds: Type.Array(AccountIdSchema, {
          minItems: 1,
          maxItems: 50,
          description:
            'A list of account IDs of the GuardDuty member accounts that you want to delete.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/publishingDestination/:destinationId',
    tbValidator(
      'param',
      Type.Object({
        detectorId: Type.String({ minLength: 1, maxLength: 300 }),
        destinationId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/publishingDestination/:destinationId',
    tbValidator(
      'param',
      Type.Object({
        detectorId: Type.String({ minLength: 1, maxLength: 300 }),
        destinationId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        destinationProperties: Type.Optional(
          Type.Object(
            {
              DestinationArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      '<p>The ARN of the resource to publish to.</p> <p>To specify an S3 bucket folder use the following format: <code>arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/</code> </p>',
                  }),
                ]),
              ),
              KmsKeyArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The ARN of the KMS key to use for encryption.' }),
                ]),
              ),
            },
            {
              description:
                'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId/publishingDestination/:destinationId',
    tbValidator(
      'param',
      Type.Object({
        detectorId: Type.String({ minLength: 1, maxLength: 300 }),
        destinationId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/threatintelset/:threatIntelSetId',
    tbValidator(
      'param',
      Type.Object({
        detectorId: Type.String({ minLength: 1, maxLength: 300 }),
        threatIntelSetId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/threatintelset/:threatIntelSetId',
    tbValidator(
      'param',
      Type.Object({
        detectorId: Type.String({ minLength: 1, maxLength: 300 }),
        threatIntelSetId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 300,
            description: 'The unique ID that specifies the ThreatIntelSet that you want to update.',
          }),
        ),
        location: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 300,
            description: 'The updated URI of the file that contains the ThreateIntelSet.',
          }),
        ),
        activate: Type.Optional(
          Type.Boolean({
            description:
              'The updated Boolean value that specifies whether the ThreateIntelSet is active or not.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId/threatintelset/:threatIntelSetId',
    tbValidator(
      'param',
      Type.Object({
        detectorId: Type.String({ minLength: 1, maxLength: 300 }),
        threatIntelSetId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/malware-scans',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        nextToken: Type.Optional(
          Type.String({
            description:
              'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 50,
            description:
              'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50.',
          }),
        ),
        filterCriteria: Type.Optional(
          Type.Object(
            {
              FilterCriterion: Type.Optional(
                Type.Intersect([
                  FilterCriterionListSchema,
                  Type.Any({
                    description:
                      'Represents a condition that when matched will be added to the response of the operation.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Represents the criteria to be used in the filter for describing scan entries.',
            },
          ),
        ),
        sortCriteria: Type.Optional(
          Type.Object(
            {
              AttributeName: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
                  }),
                ]),
              ),
              OrderBy: Type.Optional(
                Type.Intersect([
                  OrderBySchema,
                  Type.Any({
                    description: 'The order by which the sorted findings are to be displayed.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about the criteria used for sorting findings.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/admin',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/admin',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        autoEnable: Type.Optional(
          Type.Boolean({
            description:
              '<p>Indicates whether to automatically enable member accounts in the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>',
          }),
        ),
        dataSources: Type.Optional(
          Type.Object(
            {
              S3Logs: Type.Optional(
                Type.Intersect([
                  OrganizationS3LogsConfigurationSchema,
                  Type.Any({
                    description:
                      'Describes whether S3 data event logs are enabled for new members of the organization.',
                  }),
                ]),
              ),
              Kubernetes: Type.Optional(
                Type.Intersect([
                  OrganizationKubernetesConfigurationSchema,
                  Type.Any({
                    description:
                      'Describes the configuration of Kubernetes data sources for new members of the organization.',
                  }),
                ]),
              ),
              MalwareProtection: Type.Optional(
                Type.Intersect([
                  OrganizationMalwareProtectionConfigurationSchema,
                  Type.Any({
                    description:
                      'Describes the configuration of Malware Protection for new members of the organization.',
                  }),
                ]),
              ),
            },
            {
              description:
                'An object that contains information on which data sources will be configured to be automatically enabled for new members within the organization.',
            },
          ),
        ),
        features: Type.Optional(
          Type.Array(OrganizationFeatureConfigurationSchema, {
            description: 'A list of features that will be configured for the organization.',
          }),
        ),
        autoEnableOrganizationMembers: Type.Optional(
          Type.Union([Type.Literal('NEW'), Type.Literal('ALL'), Type.Literal('NONE')], {
            description:
              '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization. </p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/administrator/disassociate',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/master/disassociate',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/disassociate',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        accountIds: Type.Array(AccountIdSchema, {
          minItems: 1,
          maxItems: 50,
          description:
            'A list of account IDs of the GuardDuty member accounts that you want to disassociate from the administrator account.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/coverage/statistics',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        filterCriteria: Type.Optional(
          Type.Object(
            {
              FilterCriterion: Type.Optional(
                Type.Intersect([
                  CoverageFilterCriterionListSchema,
                  Type.Any({
                    description:
                      'Represents a condition that when matched will be added to the response of the operation.',
                  }),
                ]),
              ),
            },
            { description: 'Represents the criteria used in the filter.' },
          ),
        ),
        statisticsType: Type.Array(CoverageStatisticsTypeSchema, {
          description: 'Represents the statistics type used to aggregate the coverage details.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/get',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        findingIds: Type.Array(FindingIdSchema, {
          minItems: 0,
          maxItems: 50,
          description: 'The IDs of the findings that you want to retrieve.',
        }),
        sortCriteria: Type.Optional(
          Type.Object(
            {
              AttributeName: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
                  }),
                ]),
              ),
              OrderBy: Type.Optional(
                Type.Intersect([
                  OrderBySchema,
                  Type.Any({
                    description: 'The order by which the sorted findings are to be displayed.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about the criteria used for sorting findings.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/statistics',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        findingStatisticTypes: Type.Array(FindingStatisticTypeSchema, {
          minItems: 0,
          maxItems: 10,
          description: 'The types of finding statistics to retrieve.',
        }),
        findingCriteria: Type.Optional(
          Type.Object(
            {
              Criterion: Type.Optional(
                Type.Intersect([
                  CriterionSchema,
                  Type.Any({
                    description:
                      'Represents a map of finding properties that match specified conditions and values when querying findings.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about the criteria used for querying findings.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/malware-scan-settings',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/malware-scan-settings',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        scanResourceCriteria: Type.Optional(
          Type.Object(
            {
              Include: Type.Optional(
                Type.Intersect([
                  ScanCriterionSchema,
                  Type.Any({
                    description:
                      'Represents condition that when matched will allow a malware scan for a certain resource.',
                  }),
                ]),
              ),
              Exclude: Type.Optional(
                Type.Intersect([
                  ScanCriterionSchema,
                  Type.Any({
                    description:
                      'Represents condition that when matched will prevent a malware scan for a certain resource.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Contains information about criteria used to filter resources before triggering malware scan.',
            },
          ),
        ),
        ebsSnapshotPreservation: Type.Optional(
          Type.Union([Type.Literal('NO_RETENTION'), Type.Literal('RETENTION_WITH_FINDING')], {
            description: 'An enum value representing possible snapshot preservation settings.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/detector/get',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        accountIds: Type.Array(AccountIdSchema, {
          minItems: 1,
          maxItems: 50,
          description: 'The account ID of the member account.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/get',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        accountIds: Type.Array(AccountIdSchema, {
          minItems: 1,
          maxItems: 50,
          description:
            'A list of account IDs of the GuardDuty member accounts that you want to describe.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/freeTrial/daysRemaining',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        accountIds: Type.Optional(
          Type.Array(AccountIdSchema, {
            minItems: 1,
            maxItems: 50,
            description: 'A list of account identifiers of the GuardDuty member account.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/usage/statistics',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        usageStatisticsType: Type.Union(
          [
            Type.Literal('SUM_BY_ACCOUNT'),
            Type.Literal('SUM_BY_DATA_SOURCE'),
            Type.Literal('SUM_BY_RESOURCE'),
            Type.Literal('TOP_RESOURCES'),
            Type.Literal('SUM_BY_FEATURES'),
          ],
          { description: 'The type of usage statistics to retrieve.' },
        ),
        usageCriteria: Type.Object(
          {
            AccountIds: Type.Optional(
              Type.Intersect([
                AccountIdsSchema,
                Type.Any({ description: 'The account IDs to aggregate usage statistics from.' }),
              ]),
            ),
            DataSources: Type.Optional(
              Type.Intersect([
                DataSourceListSchema,
                Type.Any({
                  description:
                    'The data sources to aggregate usage statistics from.This parameter is deprecated, use Features instead',
                  deprecated: true,
                }),
              ]),
            ),
            Resources: Type.Optional(
              Type.Intersect([
                ResourceListSchema,
                Type.Any({
                  description:
                    'The resources to aggregate usage statistics from. Only accepts exact resource names.',
                }),
              ]),
            ),
            Features: Type.Optional(
              Type.Intersect([
                UsageFeatureListSchema,
                Type.Any({ description: 'The features to aggregate usage statistics from.' }),
              ]),
            ),
          },
          {
            description: 'Contains information about the criteria used to query usage statistics.',
          },
        ),
        unit: Type.Optional(
          Type.String({
            description:
              'The currency unit you would like to view your usage statistics in. Current valid values are USD.',
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 50,
            description: 'The maximum number of results to return in the response.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/invite',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        accountIds: Type.Array(AccountIdSchema, {
          minItems: 1,
          maxItems: 50,
          description:
            'A list of account IDs of the accounts that you want to invite to GuardDuty as members.',
        }),
        disableEmailNotification: Type.Optional(
          Type.Boolean({
            description:
              'A Boolean value that specifies whether you want to disable email notification to the accounts that you are inviting to GuardDuty as members.',
          }),
        ),
        message: Type.Optional(
          Type.String({
            description:
              "The invitation message that you want to send to the accounts that you're inviting to GuardDuty as members.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/coverage',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        nextToken: Type.Optional(
          Type.String({
            description:
              'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 50,
            description: 'The maximum number of results to return in the response.',
          }),
        ),
        filterCriteria: Type.Optional(
          Type.Object(
            {
              FilterCriterion: Type.Optional(
                Type.Intersect([
                  CoverageFilterCriterionListSchema,
                  Type.Any({
                    description:
                      'Represents a condition that when matched will be added to the response of the operation.',
                  }),
                ]),
              ),
            },
            { description: 'Represents the criteria used in the filter.' },
          ),
        ),
        sortCriteria: Type.Optional(
          Type.Object(
            {
              AttributeName: Type.Optional(
                Type.Intersect([
                  CoverageSortKeySchema,
                  Type.Any({
                    description: 'Represents the field name used to sort the coverage details.',
                  }),
                ]),
              ),
              OrderBy: Type.Optional(
                Type.Intersect([
                  OrderBySchema,
                  Type.Any({
                    description: 'The order in which the sorted findings are to be displayed.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Information about the sorting criteria used in the coverage statistics.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        findingCriteria: Type.Optional(
          Type.Object(
            {
              Criterion: Type.Optional(
                Type.Intersect([
                  CriterionSchema,
                  Type.Any({
                    description:
                      'Represents a map of finding properties that match specified conditions and values when querying findings.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about the criteria used for querying findings.' },
          ),
        ),
        sortCriteria: Type.Optional(
          Type.Object(
            {
              AttributeName: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
                  }),
                ]),
              ),
              OrderBy: Type.Optional(
                Type.Intersect([
                  OrderBySchema,
                  Type.Any({
                    description: 'The order by which the sorted findings are to be displayed.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about the criteria used for sorting findings.' },
          ),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 50,
            description:
              'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/start',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        accountIds: Type.Array(AccountIdSchema, {
          minItems: 1,
          maxItems: 50,
          description:
            'A list of account IDs of the GuardDuty member accounts to start monitoring.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/stop',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        accountIds: Type.Array(AccountIdSchema, {
          minItems: 1,
          maxItems: 50,
          description: 'A list of account IDs for the member accounts to stop monitoring.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/unarchive',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        findingIds: Type.Array(FindingIdSchema, {
          minItems: 0,
          maxItems: 50,
          description: 'The IDs of the findings to unarchive.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/feedback',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        findingIds: Type.Array(FindingIdSchema, {
          minItems: 0,
          maxItems: 50,
          description: 'The IDs of the findings that you want to mark as useful or not useful.',
        }),
        feedback: Type.Union([Type.Literal('USEFUL'), Type.Literal('NOT_USEFUL')], {
          description: 'The feedback for the finding.',
        }),
        comments: Type.Optional(
          Type.String({ description: 'Additional feedback about the GuardDuty findings.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/detector/update',
    tbValidator(
      'param',
      Type.Object({ detectorId: Type.String({ minLength: 1, maxLength: 300 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        accountIds: Type.Array(AccountIdSchema, {
          minItems: 1,
          maxItems: 50,
          description: 'A list of member account IDs to be updated.',
        }),
        dataSources: Type.Optional(
          Type.Object(
            {
              S3Logs: Type.Optional(
                Type.Intersect([
                  S3LogsConfigurationSchema,
                  Type.Any({
                    description:
                      'Describes whether S3 data event logs are enabled as a data source.',
                  }),
                ]),
              ),
              Kubernetes: Type.Optional(
                Type.Intersect([
                  KubernetesConfigurationSchema,
                  Type.Any({
                    description:
                      'Describes whether any Kubernetes logs are enabled as data sources.',
                  }),
                ]),
              ),
              MalwareProtection: Type.Optional(
                Type.Intersect([
                  MalwareProtectionConfigurationSchema,
                  Type.Any({
                    description:
                      'Describes whether Malware Protection is enabled as a data source.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about which data sources are enabled.' },
          ),
        ),
        features: Type.Optional(
          Type.Array(MemberFeaturesConfigurationSchema, {
            description:
              'A list of features that will be updated for the specified member accounts.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
