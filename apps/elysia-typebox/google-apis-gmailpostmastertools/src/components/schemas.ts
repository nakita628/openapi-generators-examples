import { t } from 'elysia'

export const DeliveryErrorSchema = t.Object(
  {
    errorClass: t.Optional(
      t.UnionEnum(['DELIVERY_ERROR_CLASS_UNSPECIFIED', 'PERMANENT_ERROR', 'TEMPORARY_ERROR'], {
        description: 'The class of delivery error.',
        default: undefined,
      }),
    ),
    errorRatio: t.Optional(
      t.Number({
        format: 'double',
        description: 'The ratio of messages where the error occurred vs all authenticated traffic.',
      }),
    ),
    errorType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The type of delivery error.', default: undefined },
      ),
    ),
  },
  { description: 'Metric on a particular delivery error type.' },
)

export const DomainSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({
        description: 'Timestamp when the user registered this domain. Assigned by the server.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the Domain. Domain names have the form `domains/{domain_name}`, where domain_name is the fully qualified domain name (i.e., mymail.mydomain.com).',
      }),
    ),
    permission: t.Optional(
      t.UnionEnum(['PERMISSION_UNSPECIFIED', 'OWNER', 'READER', 'NONE'], {
        description: 'User’s permission for this domain. Assigned by the server.',
        default: undefined,
      }),
    ),
  },
  { description: 'A registered domain resource in the Postmaster API.' },
)

export const FeedbackLoopSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description: 'Feedback loop identifier that uniquely identifies individual campaigns.',
      }),
    ),
    spamRatio: t.Optional(
      t.Number({
        format: 'double',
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

export const IpReputationSchema = t.Object(
  {
    ipCount: t.Optional(
      t.String({
        description:
          'Total number of unique IPs in this reputation category. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
      }),
    ),
    numIps: t.Optional(
      t.String({
        description:
          'Total number of unique IPs in this reputation category. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/). Deprecated to be complied with ApiLinter for Quantities. Use ip_count instead.',
      }),
    ),
    reputation: t.Optional(
      t.UnionEnum(['REPUTATION_CATEGORY_UNSPECIFIED', 'HIGH', 'MEDIUM', 'LOW', 'BAD'], {
        description: 'The reputation category this IP reputation represents.',
        default: undefined,
      }),
    ),
    sampleIps: t.Optional(
      t.Array(t.String(), { description: 'A sample of IPs in this reputation category.' }),
    ),
  },
  { description: 'IP Reputation information for a set of IPs in a specific reputation category.' },
)

export const ListDomainsResponseSchema = t.Object(
  {
    domains: t.Optional(t.Array(DomainSchema, { description: 'The list of domains.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'Response message for ListDomains.' },
)

export const TrafficStatsSchema = t.Object(
  {
    deliveryErrors: t.Optional(
      t.Array(DeliveryErrorSchema, {
        description:
          'Delivery errors for the domain. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
      }),
    ),
    dkimSuccessRatio: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The ratio of mail that successfully authenticated with DKIM vs. all mail that attempted to authenticate with [DKIM](http://www.dkim.org/). Spoofed mail is excluded.',
      }),
    ),
    dmarcSuccessRatio: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The ratio of mail that passed [DMARC](https://dmarc.org/) alignment checks vs all mail received from the domain that successfully authenticated with either of [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
      }),
    ),
    domainReputation: t.Optional(
      t.UnionEnum(['REPUTATION_CATEGORY_UNSPECIFIED', 'HIGH', 'MEDIUM', 'LOW', 'BAD'], {
        description: 'Reputation of the domain.',
        default: undefined,
      }),
    ),
    inboundEncryptionRatio: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The ratio of incoming mail (to Gmail), that passed secure transport (TLS) vs all mail received from that domain. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
      }),
    ),
    ipReputations: t.Optional(
      t.Array(IpReputationSchema, {
        description:
          'Reputation information pertaining to the IP addresses of the email servers for the domain. There is exactly one entry for each reputation category except REPUTATION_CATEGORY_UNSPECIFIED.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the traffic statistics. Traffic statistic names have the form `domains/{domain}/trafficStats/{date}`, where domain_name is the fully qualified domain name (i.e., mymail.mydomain.com) of the domain this traffic statistics pertains to and date is the date in yyyymmdd format that these statistics corresponds to. For example: domains/mymail.mydomain.com/trafficStats/20160807',
      }),
    ),
    outboundEncryptionRatio: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The ratio of outgoing mail (from Gmail) that was accepted over secure transport (TLS).',
      }),
    ),
    spammyFeedbackLoops: t.Optional(
      t.Array(FeedbackLoopSchema, {
        description:
          'Spammy [Feedback loop identifiers] (https://support.google.com/mail/answer/6254652) with their individual spam rates. This metric only pertains to traffic that is authenticated by [DKIM](http://www.dkim.org/).',
      }),
    ),
    spfSuccessRatio: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The ratio of mail that successfully authenticated with SPF vs. all mail that attempted to authenticate with [SPF](http://www.openspf.org/). Spoofed mail is excluded.',
      }),
    ),
    userReportedSpamRatio: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The ratio of user-report spam vs. email that was sent to the inbox. This metric only pertains to emails authenticated by [DKIM](http://www.dkim.org/).',
      }),
    ),
  },
  { description: 'Email traffic statistics pertaining to a specific date.' },
)

export const ListTrafficStatsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    trafficStats: t.Optional(
      t.Array(TrafficStatsSchema, { description: 'The list of TrafficStats.' }),
    ),
  },
  { description: 'Response message for ListTrafficStats.' },
)
