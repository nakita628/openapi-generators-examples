import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DeliveryErrorSchema = z
  .object({
    errorClass: z
      .enum(['DELIVERY_ERROR_CLASS_UNSPECIFIED', 'PERMANENT_ERROR', 'TEMPORARY_ERROR'])
      .meta({ description: 'The class of delivery error.' })
      .exactOptional(),
    errorRatio: z
      .number()
      .meta({
        description: 'The ratio of messages where the error occurred vs all authenticated traffic.',
      })
      .exactOptional(),
    errorType: z
      .enum([
        'DELIVERY_ERROR_TYPE_UNSPECIFIED',
        'RATE_LIMIT_EXCEEDED',
        'SUSPECTED_SPAM',
        'CONTENT_SPAMMY',
        'BAD_ATTACHMENT',
        'BAD_DMARC_POLICY',
        'LOW_IP_REPUTATION',
        'LOW_DOMAIN_REPUTATION',
        'IP_IN_RBL',
        'DOMAIN_IN_RBL',
        'BAD_PTR_RECORD',
      ])
      .meta({ description: 'The type of delivery error.' })
      .exactOptional(),
  })
  .meta({ description: 'Metric on a particular delivery error type.' })

export type DeliveryError = z.infer<typeof DeliveryErrorSchema>

export const DomainSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Timestamp when the user registered this domain. Assigned by the server.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the Domain. Domain names have the form `domains/{domain_name}`, where domain_name is the fully qualified domain name (i.e., mymail.mydomain.com).',
      })
      .exactOptional(),
    permission: z
      .enum(['PERMISSION_UNSPECIFIED', 'OWNER', 'READER', 'NONE'])
      .meta({ description: 'User’s permission for this domain. Assigned by the server.' })
      .exactOptional(),
  })
  .meta({ description: 'A registered domain resource in the Postmaster API.' })

export type Domain = z.infer<typeof DomainSchema>

export const FeedbackLoopSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Feedback loop identifier that uniquely identifies individual campaigns.',
      })
      .exactOptional(),
    spamRatio: z
      .number()
      .meta({
        description:
          'The ratio of user marked spam messages with the identifier vs the total number of inboxed messages with that identifier.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      '[Feedback loop](https://support.google.com/mail/answer/6254652) identifier information.',
  })

export type FeedbackLoop = z.infer<typeof FeedbackLoopSchema>

export const IpReputationSchema = z
  .object({
    ipCount: z
      .string()
      .meta({
        description:
          'Total number of unique IPs in this reputation category. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
      })
      .exactOptional(),
    numIps: z
      .string()
      .meta({
        description:
          'Total number of unique IPs in this reputation category. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/). Deprecated to be complied with ApiLinter for Quantities. Use ip_count instead.',
      })
      .exactOptional(),
    reputation: z
      .enum(['REPUTATION_CATEGORY_UNSPECIFIED', 'HIGH', 'MEDIUM', 'LOW', 'BAD'])
      .meta({ description: 'The reputation category this IP reputation represents.' })
      .exactOptional(),
    sampleIps: z
      .array(z.string())
      .meta({ description: 'A sample of IPs in this reputation category.' })
      .exactOptional(),
  })
  .meta({
    description: 'IP Reputation information for a set of IPs in a specific reputation category.',
  })

export type IpReputation = z.infer<typeof IpReputationSchema>

export const ListDomainsResponseSchema = z
  .object({
    domains: z.array(DomainSchema).meta({ description: 'The list of domains.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListDomains.' })

export type ListDomainsResponse = z.infer<typeof ListDomainsResponseSchema>

export const TrafficStatsSchema = z
  .object({
    deliveryErrors: z
      .array(DeliveryErrorSchema)
      .meta({
        description:
          'Delivery errors for the domain. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
      })
      .exactOptional(),
    dkimSuccessRatio: z
      .number()
      .meta({
        description:
          'The ratio of mail that successfully authenticated with DKIM vs. all mail that attempted to authenticate with [DKIM](http://www.dkim.org/). Spoofed mail is excluded.',
      })
      .exactOptional(),
    dmarcSuccessRatio: z
      .number()
      .meta({
        description:
          'The ratio of mail that passed [DMARC](https://dmarc.org/) alignment checks vs all mail received from the domain that successfully authenticated with either of [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
      })
      .exactOptional(),
    domainReputation: z
      .enum(['REPUTATION_CATEGORY_UNSPECIFIED', 'HIGH', 'MEDIUM', 'LOW', 'BAD'])
      .meta({ description: 'Reputation of the domain.' })
      .exactOptional(),
    inboundEncryptionRatio: z
      .number()
      .meta({
        description:
          'The ratio of incoming mail (to Gmail), that passed secure transport (TLS) vs all mail received from that domain. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
      })
      .exactOptional(),
    ipReputations: z
      .array(IpReputationSchema)
      .meta({
        description:
          'Reputation information pertaining to the IP addresses of the email servers for the domain. There is exactly one entry for each reputation category except REPUTATION_CATEGORY_UNSPECIFIED.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the traffic statistics. Traffic statistic names have the form `domains/{domain}/trafficStats/{date}`, where domain_name is the fully qualified domain name (i.e., mymail.mydomain.com) of the domain this traffic statistics pertains to and date is the date in yyyymmdd format that these statistics corresponds to. For example: domains/mymail.mydomain.com/trafficStats/20160807',
      })
      .exactOptional(),
    outboundEncryptionRatio: z
      .number()
      .meta({
        description:
          'The ratio of outgoing mail (from Gmail) that was accepted over secure transport (TLS).',
      })
      .exactOptional(),
    spammyFeedbackLoops: z
      .array(FeedbackLoopSchema)
      .meta({
        description:
          'Spammy [Feedback loop identifiers] (https://support.google.com/mail/answer/6254652) with their individual spam rates. This metric only pertains to traffic that is authenticated by [DKIM](http://www.dkim.org/).',
      })
      .exactOptional(),
    spfSuccessRatio: z
      .number()
      .meta({
        description:
          'The ratio of mail that successfully authenticated with SPF vs. all mail that attempted to authenticate with [SPF](http://www.openspf.org/). Spoofed mail is excluded.',
      })
      .exactOptional(),
    userReportedSpamRatio: z
      .number()
      .meta({
        description:
          'The ratio of user-report spam vs. email that was sent to the inbox. This metric only pertains to emails authenticated by [DKIM](http://www.dkim.org/).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Email traffic statistics pertaining to a specific date.' })

export type TrafficStats = z.infer<typeof TrafficStatsSchema>

export const ListTrafficStatsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    trafficStats: z
      .array(TrafficStatsSchema)
      .meta({ description: 'The list of TrafficStats.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListTrafficStats.' })

export type ListTrafficStatsResponse = z.infer<typeof ListTrafficStatsResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/postmaster.readonly':
          'See email traffic metrics for the domains you have registered in Gmail Postmaster Tools',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/postmaster.readonly':
          'See email traffic metrics for the domains you have registered in Gmail Postmaster Tools',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1beta1DomainsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDomainsResponseSchema,
})

export const getV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: TrafficStatsSchema,
})

export const getV1beta1ParentTrafficStatsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'endDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'endDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'endDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    'startDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'startDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'startDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListTrafficStatsResponseSchema,
})
