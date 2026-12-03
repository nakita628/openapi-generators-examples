import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AwsAccountIdSchema,
  OrganizationalUnitIdSchema,
  TimestampSchema,
  ServiceCollectionSchema,
  ResourceCollectionSchema,
  ListInsightsOngoingStatusFilterSchema,
  ListInsightsClosedStatusFilterSchema,
  ListInsightsAnyStatusFilterSchema,
  InsightSeveritiesSchema,
  InsightStatusesSchema,
} from '../components'

export const organizationHandler = new Hono()
  .post(
    '/organization/health',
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
        AccountIds: z
          .array(AwsAccountIdSchema)
          .min(0)
          .max(5)
          .meta({ description: 'The ID of the Amazon Web Services account.' })
          .exactOptional(),
        OrganizationalUnitIds: z
          .array(OrganizationalUnitIdSchema)
          .min(0)
          .max(5)
          .meta({ description: 'The ID of the organizational unit.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/overview',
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
        FromTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
          }),
        ToTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
          })
          .exactOptional(),
        AccountIds: z
          .array(AwsAccountIdSchema)
          .min(0)
          .max(5)
          .meta({ description: 'The ID of the Amazon Web Services account.' })
          .exactOptional(),
        OrganizationalUnitIds: z
          .array(OrganizationalUnitIdSchema)
          .min(0)
          .max(5)
          .meta({ description: 'The ID of the organizational unit.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/health/resource-collection',
    sValidator('query', z.object({ NextToken: z.string().exactOptional() })),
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
        OrganizationResourceCollectionType: z
          .enum(['AWS_CLOUD_FORMATION', 'AWS_SERVICE', 'AWS_ACCOUNT', 'AWS_TAGS'])
          .meta({
            description:
              ' An Amazon Web Services resource collection type. This type specifies how analyzed Amazon Web Services resources are defined. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
          }),
        AccountIds: z
          .array(AwsAccountIdSchema)
          .min(0)
          .max(5)
          .meta({ description: 'The ID of the Amazon Web Services account.' })
          .exactOptional(),
        OrganizationalUnitIds: z
          .array(OrganizationalUnitIdSchema)
          .min(0)
          .max(5)
          .meta({ description: 'The ID of the organizational unit.' })
          .exactOptional(),
        NextToken: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36)
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(500)
          .meta({
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/insights',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
        StatusFilter: z
          .object({
            Ongoing: z
              .intersection(
                ListInsightsOngoingStatusFilterSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  }),
              )
              .exactOptional(),
            Closed: z
              .intersection(
                ListInsightsClosedStatusFilterSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  }),
              )
              .exactOptional(),
            Any: z
              .intersection(
                ListInsightsAnyStatusFilterSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
          }),
        MaxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          })
          .exactOptional(),
        AccountIds: z
          .array(AwsAccountIdSchema)
          .min(0)
          .max(1)
          .meta({ description: 'The ID of the Amazon Web Services account. ' })
          .exactOptional(),
        OrganizationalUnitIds: z
          .array(OrganizationalUnitIdSchema)
          .min(0)
          .max(1)
          .meta({ description: 'The ID of the organizational unit.' })
          .exactOptional(),
        NextToken: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36)
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/insights/search',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
        AccountIds: z
          .array(AwsAccountIdSchema)
          .length(1)
          .meta({ description: 'The ID of the Amazon Web Services account. ' }),
        StartTimeRange: z
          .object({
            FromTime: z
              .intersection(
                TimestampSchema,
                z.any().meta({ description: ' The start time of the time range. ' }),
              )
              .exactOptional(),
            ToTime: z
              .intersection(
                TimestampSchema,
                z.any().meta({ description: ' The end time of the time range. ' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' A time range used to specify when the behavior of an insight or anomaly started. ',
          }),
        Filters: z
          .object({
            Severities: z
              .intersection(
                InsightSeveritiesSchema,
                z
                  .any()
                  .meta({
                    description: ' An array of severity values used to search for insights. ',
                  }),
              )
              .exactOptional(),
            Statuses: z
              .intersection(
                InsightStatusesSchema,
                z
                  .any()
                  .meta({
                    description: ' An array of status values used to search for insights. ',
                  }),
              )
              .exactOptional(),
            ResourceCollection: ResourceCollectionSchema.exactOptional(),
            ServiceCollection: ServiceCollectionSchema.exactOptional(),
          })
          .meta({
            description:
              ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
          })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          })
          .exactOptional(),
        NextToken: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36)
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          })
          .exactOptional(),
        Type: z
          .enum(['REACTIVE', 'PROACTIVE'])
          .meta({
            description:
              ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
