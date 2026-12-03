import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DeliveryErrorSchema = type({
  'errorClass?': type(
    "'DELIVERY_ERROR_CLASS_UNSPECIFIED' | 'PERMANENT_ERROR' | 'TEMPORARY_ERROR'",
  ).describe('The class of delivery error.'),
  'errorRatio?': type('number').describe(
    'The ratio of messages where the error occurred vs all authenticated traffic.',
  ),
  'errorType?': type(
    "'DELIVERY_ERROR_TYPE_UNSPECIFIED' | 'RATE_LIMIT_EXCEEDED' | 'SUSPECTED_SPAM' | 'CONTENT_SPAMMY' | 'BAD_ATTACHMENT' | 'BAD_DMARC_POLICY' | 'LOW_IP_REPUTATION' | 'LOW_DOMAIN_REPUTATION' | 'IP_IN_RBL' | 'DOMAIN_IN_RBL' | 'BAD_PTR_RECORD'",
  ).describe('The type of delivery error.'),
}).describe('Metric on a particular delivery error type.')

export type DeliveryError = typeof DeliveryErrorSchema.infer

export const DomainSchema = type({
  'createTime?': type('string').describe(
    'Timestamp when the user registered this domain. Assigned by the server.',
  ),
  'name?': type('string').describe(
    'The resource name of the Domain. Domain names have the form `domains/{domain_name}`, where domain_name is the fully qualified domain name (i.e., mymail.mydomain.com).',
  ),
  'permission?': type("'PERMISSION_UNSPECIFIED' | 'OWNER' | 'READER' | 'NONE'").describe(
    'User’s permission for this domain. Assigned by the server.',
  ),
}).describe('A registered domain resource in the Postmaster API.')

export type Domain = typeof DomainSchema.infer

export const FeedbackLoopSchema = type({
  'id?': type('string').describe(
    'Feedback loop identifier that uniquely identifies individual campaigns.',
  ),
  'spamRatio?': type('number').describe(
    'The ratio of user marked spam messages with the identifier vs the total number of inboxed messages with that identifier.',
  ),
}).describe(
  '[Feedback loop](https://support.google.com/mail/answer/6254652) identifier information.',
)

export type FeedbackLoop = typeof FeedbackLoopSchema.infer

export const IpReputationSchema = type({
  'ipCount?': type('string').describe(
    'Total number of unique IPs in this reputation category. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
  ),
  'numIps?': type('string').describe(
    'Total number of unique IPs in this reputation category. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/). Deprecated to be complied with ApiLinter for Quantities. Use ip_count instead.',
  ),
  'reputation?': type(
    "'REPUTATION_CATEGORY_UNSPECIFIED' | 'HIGH' | 'MEDIUM' | 'LOW' | 'BAD'",
  ).describe('The reputation category this IP reputation represents.'),
  'sampleIps?': type('string[]').describe('A sample of IPs in this reputation category.'),
}).describe('IP Reputation information for a set of IPs in a specific reputation category.')

export type IpReputation = typeof IpReputationSchema.infer

export const ListDomainsResponseSchema = type({
  'domains?': type(DomainSchema).array().describe('The list of domains.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('Response message for ListDomains.')

export type ListDomainsResponse = typeof ListDomainsResponseSchema.infer

export const TrafficStatsSchema = type({
  'deliveryErrors?': type(DeliveryErrorSchema)
    .array()
    .describe(
      'Delivery errors for the domain. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
    ),
  'dkimSuccessRatio?': type('number').describe(
    'The ratio of mail that successfully authenticated with DKIM vs. all mail that attempted to authenticate with [DKIM](http://www.dkim.org/). Spoofed mail is excluded.',
  ),
  'dmarcSuccessRatio?': type('number').describe(
    'The ratio of mail that passed [DMARC](https://dmarc.org/) alignment checks vs all mail received from the domain that successfully authenticated with either of [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
  ),
  'domainReputation?': type(
    "'REPUTATION_CATEGORY_UNSPECIFIED' | 'HIGH' | 'MEDIUM' | 'LOW' | 'BAD'",
  ).describe('Reputation of the domain.'),
  'inboundEncryptionRatio?': type('number').describe(
    'The ratio of incoming mail (to Gmail), that passed secure transport (TLS) vs all mail received from that domain. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
  ),
  'ipReputations?': type(IpReputationSchema)
    .array()
    .describe(
      'Reputation information pertaining to the IP addresses of the email servers for the domain. There is exactly one entry for each reputation category except REPUTATION_CATEGORY_UNSPECIFIED.',
    ),
  'name?': type('string').describe(
    'The resource name of the traffic statistics. Traffic statistic names have the form `domains/{domain}/trafficStats/{date}`, where domain_name is the fully qualified domain name (i.e., mymail.mydomain.com) of the domain this traffic statistics pertains to and date is the date in yyyymmdd format that these statistics corresponds to. For example: domains/mymail.mydomain.com/trafficStats/20160807',
  ),
  'outboundEncryptionRatio?': type('number').describe(
    'The ratio of outgoing mail (from Gmail) that was accepted over secure transport (TLS).',
  ),
  'spammyFeedbackLoops?': type(FeedbackLoopSchema)
    .array()
    .describe(
      'Spammy [Feedback loop identifiers] (https://support.google.com/mail/answer/6254652) with their individual spam rates. This metric only pertains to traffic that is authenticated by [DKIM](http://www.dkim.org/).',
    ),
  'spfSuccessRatio?': type('number').describe(
    'The ratio of mail that successfully authenticated with SPF vs. all mail that attempted to authenticate with [SPF](http://www.openspf.org/). Spoofed mail is excluded.',
  ),
  'userReportedSpamRatio?': type('number').describe(
    'The ratio of user-report spam vs. email that was sent to the inbox. This metric only pertains to emails authenticated by [DKIM](http://www.dkim.org/).',
  ),
}).describe('Email traffic statistics pertaining to a specific date.')

export type TrafficStats = typeof TrafficStatsSchema.infer

export const ListTrafficStatsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'trafficStats?': type(TrafficStatsSchema).array().describe('The list of TrafficStats.'),
}).describe('Response message for ListTrafficStats.')

export type ListTrafficStatsResponse = typeof ListTrafficStatsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDomainsResponseSchema['~standard'] },
})

export const getV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': TrafficStatsSchema['~standard'] },
})

export const getV1beta1ParentTrafficStatsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'endDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'endDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'endDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'startDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ListTrafficStatsResponseSchema['~standard'] },
})
