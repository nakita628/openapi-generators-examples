import { Type, Codec, type Static } from 'typebox'

export const DeliveryErrorSchema = Type.Object(
  {
    errorClass: Type.Optional(
      Type.Union(
        [
          Type.Literal('DELIVERY_ERROR_CLASS_UNSPECIFIED'),
          Type.Literal('PERMANENT_ERROR'),
          Type.Literal('TEMPORARY_ERROR'),
        ],
        { description: 'The class of delivery error.' },
      ),
    ),
    errorRatio: Type.Optional(
      Type.Number({
        description: 'The ratio of messages where the error occurred vs all authenticated traffic.',
      }),
    ),
    errorType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DELIVERY_ERROR_TYPE_UNSPECIFIED'),
          Type.Literal('RATE_LIMIT_EXCEEDED'),
          Type.Literal('SUSPECTED_SPAM'),
          Type.Literal('CONTENT_SPAMMY'),
          Type.Literal('BAD_ATTACHMENT'),
          Type.Literal('BAD_DMARC_POLICY'),
          Type.Literal('LOW_IP_REPUTATION'),
          Type.Literal('LOW_DOMAIN_REPUTATION'),
          Type.Literal('IP_IN_RBL'),
          Type.Literal('DOMAIN_IN_RBL'),
          Type.Literal('BAD_PTR_RECORD'),
        ],
        { description: 'The type of delivery error.' },
      ),
    ),
  },
  { description: 'Metric on a particular delivery error type.' },
)

export type DeliveryError = Static<typeof DeliveryErrorSchema>

export const DomainSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Timestamp when the user registered this domain. Assigned by the server.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the Domain. Domain names have the form `domains/{domain_name}`, where domain_name is the fully qualified domain name (i.e., mymail.mydomain.com).',
      }),
    ),
    permission: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERMISSION_UNSPECIFIED'),
          Type.Literal('OWNER'),
          Type.Literal('READER'),
          Type.Literal('NONE'),
        ],
        { description: 'User’s permission for this domain. Assigned by the server.' },
      ),
    ),
  },
  { description: 'A registered domain resource in the Postmaster API.' },
)

export type Domain = Static<typeof DomainSchema>

export const FeedbackLoopSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Feedback loop identifier that uniquely identifies individual campaigns.',
      }),
    ),
    spamRatio: Type.Optional(
      Type.Number({
        description:
          'The ratio of user marked spam messages with the identifier vs the total number of inboxed messages with that identifier.',
      }),
    ),
  },
  {
    description:
      '[Feedback loop](https://support.google.com/mail/answer/6254652) identifier information.',
  },
)

export type FeedbackLoop = Static<typeof FeedbackLoopSchema>

export const IpReputationSchema = Type.Object(
  {
    ipCount: Type.Optional(
      Type.String({
        description:
          'Total number of unique IPs in this reputation category. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
      }),
    ),
    numIps: Type.Optional(
      Type.String({
        description:
          'Total number of unique IPs in this reputation category. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/). Deprecated to be complied with ApiLinter for Quantities. Use ip_count instead.',
      }),
    ),
    reputation: Type.Optional(
      Type.Union(
        [
          Type.Literal('REPUTATION_CATEGORY_UNSPECIFIED'),
          Type.Literal('HIGH'),
          Type.Literal('MEDIUM'),
          Type.Literal('LOW'),
          Type.Literal('BAD'),
        ],
        { description: 'The reputation category this IP reputation represents.' },
      ),
    ),
    sampleIps: Type.Optional(
      Type.Array(Type.String(), { description: 'A sample of IPs in this reputation category.' }),
    ),
  },
  { description: 'IP Reputation information for a set of IPs in a specific reputation category.' },
)

export type IpReputation = Static<typeof IpReputationSchema>

export const ListDomainsResponseSchema = Type.Object(
  {
    domains: Type.Optional(Type.Array(DomainSchema, { description: 'The list of domains.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'Response message for ListDomains.' },
)

export type ListDomainsResponse = Static<typeof ListDomainsResponseSchema>

export const TrafficStatsSchema = Type.Object(
  {
    deliveryErrors: Type.Optional(
      Type.Array(DeliveryErrorSchema, {
        description:
          'Delivery errors for the domain. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
      }),
    ),
    dkimSuccessRatio: Type.Optional(
      Type.Number({
        description:
          'The ratio of mail that successfully authenticated with DKIM vs. all mail that attempted to authenticate with [DKIM](http://www.dkim.org/). Spoofed mail is excluded.',
      }),
    ),
    dmarcSuccessRatio: Type.Optional(
      Type.Number({
        description:
          'The ratio of mail that passed [DMARC](https://dmarc.org/) alignment checks vs all mail received from the domain that successfully authenticated with either of [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
      }),
    ),
    domainReputation: Type.Optional(
      Type.Union(
        [
          Type.Literal('REPUTATION_CATEGORY_UNSPECIFIED'),
          Type.Literal('HIGH'),
          Type.Literal('MEDIUM'),
          Type.Literal('LOW'),
          Type.Literal('BAD'),
        ],
        { description: 'Reputation of the domain.' },
      ),
    ),
    inboundEncryptionRatio: Type.Optional(
      Type.Number({
        description:
          'The ratio of incoming mail (to Gmail), that passed secure transport (TLS) vs all mail received from that domain. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
      }),
    ),
    ipReputations: Type.Optional(
      Type.Array(IpReputationSchema, {
        description:
          'Reputation information pertaining to the IP addresses of the email servers for the domain. There is exactly one entry for each reputation category except REPUTATION_CATEGORY_UNSPECIFIED.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the traffic statistics. Traffic statistic names have the form `domains/{domain}/trafficStats/{date}`, where domain_name is the fully qualified domain name (i.e., mymail.mydomain.com) of the domain this traffic statistics pertains to and date is the date in yyyymmdd format that these statistics corresponds to. For example: domains/mymail.mydomain.com/trafficStats/20160807',
      }),
    ),
    outboundEncryptionRatio: Type.Optional(
      Type.Number({
        description:
          'The ratio of outgoing mail (from Gmail) that was accepted over secure transport (TLS).',
      }),
    ),
    spammyFeedbackLoops: Type.Optional(
      Type.Array(FeedbackLoopSchema, {
        description:
          'Spammy [Feedback loop identifiers] (https://support.google.com/mail/answer/6254652) with their individual spam rates. This metric only pertains to traffic that is authenticated by [DKIM](http://www.dkim.org/).',
      }),
    ),
    spfSuccessRatio: Type.Optional(
      Type.Number({
        description:
          'The ratio of mail that successfully authenticated with SPF vs. all mail that attempted to authenticate with [SPF](http://www.openspf.org/). Spoofed mail is excluded.',
      }),
    ),
    userReportedSpamRatio: Type.Optional(
      Type.Number({
        description:
          'The ratio of user-report spam vs. email that was sent to the inbox. This metric only pertains to emails authenticated by [DKIM](http://www.dkim.org/).',
      }),
    ),
  },
  { description: 'Email traffic statistics pertaining to a specific date.' },
)

export type TrafficStats = Static<typeof TrafficStatsSchema>

export const ListTrafficStatsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    trafficStats: Type.Optional(
      Type.Array(TrafficStatsSchema, { description: 'The list of TrafficStats.' }),
    ),
  },
  { description: 'Response message for ListTrafficStats.' },
)

export type ListTrafficStatsResponse = Static<typeof ListTrafficStatsResponseSchema>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()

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
