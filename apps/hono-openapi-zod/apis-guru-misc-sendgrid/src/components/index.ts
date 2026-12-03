import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const SendersIdRequestBodySchema = z
  .object({
    address: z.string().meta({ description: 'The physical address of the sender identity.' }),
    address_2: z
      .string()
      .meta({ description: 'Additional sender identity address information.' })
      .exactOptional(),
    city: z.string().meta({ description: 'The city of the sender identity.' }),
    country: z.string().meta({ description: 'The country of the sender identity.' }),
    from: z.object({
      email: z
        .string()
        .meta({
          description: 'This is where the email will appear to originate from for your recipient',
        }),
      name: z
        .string()
        .meta({
          description:
            'This is the name appended to the from email field. IE - Your name or company name.',
        }),
    }),
    nickname: z
      .string()
      .meta({ description: 'A nickname for the sender identity. Not used for sending.' }),
    reply_to: z
      .object({
        email: z
          .string()
          .meta({ description: 'This is the email that your recipient will reply to.' }),
        name: z
          .string()
          .meta({
            description:
              'This is the name appended to the reply to email field. IE - Your name or company name.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    state: z.string().meta({ description: 'The state of the sender identity.' }).exactOptional(),
    zip: z.string().meta({ description: 'The zipcode of the sender identity.' }).exactOptional(),
  })
  .meta({ ref: 'senders-id-request-body' })

export type SendersIdRequestBody = z.infer<typeof SendersIdRequestBodySchema>

export const TNESenderIDSchema = z
  .intersection(
    z.intersection(
      z.object({
        id: z.int().meta({ description: 'The unique identifier of the sender.' }).exactOptional(),
      }),
      SendersIdRequestBodySchema,
    ),
    z.object({
      created_at: z
        .int()
        .meta({ description: 'The time the sender identity was created.' })
        .exactOptional(),
      locked: z
        .boolean()
        .meta({
          description:
            "A sender identity is locked when it is associated with a campaign in the Draft, Scheduled, or In Progress state. You can't update or delete a locked sender identity.",
        })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'The time the sender identity was last updated.' })
        .exactOptional(),
      verified: z
        .object({
          reason: z
            .string()
            .nullable()
            .meta({
              description:
                'The reason for a verification failure, or null if verification succeeeded or has yet to take place.',
            })
            .exactOptional(),
          status: z
            .boolean()
            .meta({
              description:
                'Whether the sender identity has been verified. Only verified sender identities can be used to send email.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Only verified sender identities can be used to send email.' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TNE-senderID' })

export type TNESenderID = z.infer<typeof TNESenderIDSchema>

export const MetadataSchema = z
  .object({
    count: z.int().min(0).exactOptional(),
    next: z.url().exactOptional(),
    prev: z.url().exactOptional(),
    self: z.url().exactOptional(),
  })
  .meta({ ref: '_metadata' })

export type Metadata = z.infer<typeof MetadataSchema>

export const AbbvMessageSchema = z
  .object({
    clicks_count: z.int(),
    from_email: z.string(),
    last_event_time: z.string().meta({ description: 'iso 8601 format' }),
    msg_id: z.string(),
    opens_count: z.int(),
    status: z.enum(['processed', 'delivered', 'not_delivered']),
    subject: z.string(),
    to_email: z.string(),
  })
  .meta({
    examples: [
      {
        clicks_count: 2,
        from_email: 'from@test.com',
        last_event_time: '2017-10-13T18:56:21Z',
        msg_id: 'abc123',
        opens_count: 1,
        status: 'processed',
        subject: 'anim Duis sint veniam',
        to_email: 'test@test.com',
      },
    ],
  })
  .meta({ ref: 'abbv-message' })

export type AbbvMessage = z.infer<typeof AbbvMessageSchema>

export const AbtestSummarySchema = z
  .object({
    duration: z.string().meta({ description: 'How long the A/B Testing will last' }),
    expiration_date: z
      .string()
      .nullable()
      .meta({ description: 'Last day to select an A/B Test Winner' }),
    test_percentage: z
      .int()
      .meta({
        description: 'What percentage of your recipient will be included in your A/B testing',
      }),
    type: z
      .enum(['subject', 'content'])
      .meta({ description: 'What differs between the A/B tests' }),
    winner_criteria: z
      .enum(['open', 'click', 'manual'])
      .meta({ description: 'How the winner will be decided' }),
    winner_selected_at: z.string().nullable().meta({ description: 'When the winner was selected' }),
    winning_template_id: z.string().meta({ description: 'Winner of the A/B Test' }),
  })
  .nullable()
  .meta({ ref: 'abtest_summary' })

export type AbtestSummary = z.infer<typeof AbtestSummarySchema>

export const AdvancedStatsClicksSchema = z
  .object({
    clicks: z
      .int()
      .meta({ description: 'The number of links that were clicked in your emails.' })
      .exactOptional(),
    unique_clicks: z
      .int()
      .meta({ description: 'The number of unique recipients who clicked links in your emails.' })
      .exactOptional(),
  })
  .meta({ description: 'The individual events and their stats.' })
  .meta({ ref: 'advanced_stats_clicks' })

export type AdvancedStatsClicks = z.infer<typeof AdvancedStatsClicksSchema>

export const AdvancedStatsOpensSchema = z
  .object({
    opens: z
      .int()
      .meta({ description: 'The total number of times your emails were opened by recipients.' })
      .exactOptional(),
    unique_opens: z
      .int()
      .meta({ description: 'The number of unique recipients who opened your emails.' })
      .exactOptional(),
  })
  .meta({ description: 'The individual events and their stats.' })
  .meta({ ref: 'advanced_stats_opens' })

export type AdvancedStatsOpens = z.infer<typeof AdvancedStatsOpensSchema>

export const AdvancedStatsClicksOpensSchema = z
  .intersection(AdvancedStatsClicksSchema, AdvancedStatsOpensSchema)
  .meta({ description: 'The individual events and their stats.' })
  .meta({ ref: 'advanced_stats_clicks_opens' })

export type AdvancedStatsClicksOpens = z.infer<typeof AdvancedStatsClicksOpensSchema>

export const AdvancedStatsMailboxProviderSchema = z
  .intersection(
    AdvancedStatsClicksOpensSchema,
    z
      .object({
        blocks: z
          .int()
          .meta({
            description: 'The number of emails that were not allowed to be delivered by ISPs.',
          })
          .exactOptional(),
        bounces: z
          .int()
          .meta({ description: 'The number of emails that bounced instead of being delivered.' })
          .exactOptional(),
        deferred: z
          .int()
          .meta({ description: 'The number of emails that temporarily could not be delivered.' })
          .exactOptional(),
        delivered: z
          .int()
          .meta({
            description:
              'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
          })
          .exactOptional(),
        drops: z
          .int()
          .meta({
            description:
              'The number of emails that were not delivered due to the recipient email address being on a suppression list.',
          })
          .exactOptional(),
        processed: z
          .int()
          .meta({
            description:
              'Requests from your website, application, or mail client via SMTP Relay or the Web API that SendGrid processed.',
          })
          .exactOptional(),
        requests: z
          .int()
          .meta({ description: 'The number of emails that were requested to be delivered.' })
          .exactOptional(),
        spam_reports: z
          .int()
          .meta({ description: 'The number of recipients who marked your email as spam.' })
          .exactOptional(),
      })
      .meta({ description: 'The individual events and their stats.' }),
  )
  .meta({ description: 'The individual events and their stats.' })
  .meta({ ref: 'advanced_stats_mailbox_provider' })

export type AdvancedStatsMailboxProvider = z.infer<typeof AdvancedStatsMailboxProviderSchema>

export const SegmentStatusResponseSchema = z
  .object({
    error_message: z
      .string()
      .meta({ description: 'Describes any errors that were encountered during query validation' })
      .exactOptional(),
    query_validation: z
      .string()
      .meta({ description: 'Status of query validation. PENDING, VALID, or INVALID' }),
  })
  .meta({
    description:
      "Segment status indicates whether the segment's contacts will be updated periodically",
  })
  .meta({ ref: 'segment_status_response' })

export type SegmentStatusResponse = z.infer<typeof SegmentStatusResponseSchema>

export const AllSegmentsResponseSchema = z
  .object({
    _metadata: MetadataSchema.exactOptional(),
    contacts_count: z
      .int()
      .meta({ description: 'Total number of contacts present in the segment' }),
    created_at: z
      .string()
      .meta({ description: 'ISO8601 timestamp of when the object was created' }),
    id: z.uuid().length(36).meta({ description: 'ID assigned to the segment when created.' }),
    name: z.string().min(1).max(100).meta({ description: 'Name of the segment.' }),
    next_sample_update: z
      .string()
      .meta({ description: 'ISO8601 timestamp of when the samples will be next updated' }),
    parent_list_ids: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
      }),
    query_version: z
      .string()
      .meta({
        description:
          "If not set, segment contains a query for use with Segment v1 APIs. If set to '2', segment contains a SQL query for use in v2.",
      }),
    sample_updated_at: z
      .string()
      .meta({ description: 'ISO8601 timestamp of when the samples were last updated' }),
    status: SegmentStatusResponseSchema,
    updated_at: z
      .string()
      .meta({ description: 'ISO8601 timestamp of when the object was last updated' }),
  })
  .meta({ ref: 'all_segments_response' })

export type AllSegmentsResponse = z.infer<typeof AllSegmentsResponseSchema>

export const ApiErrorSchema = z
  .object({ error_id: z.string(), field: z.string(), message: z.string() })
  .meta({ ref: 'api-error' })

export type ApiError = z.infer<typeof ApiErrorSchema>

export const ApiErrorsSchema = z
  .object({ errors: z.array(ApiErrorSchema).exactOptional() })
  .meta({ ref: 'api-errors' })

export type ApiErrors = z.infer<typeof ApiErrorsSchema>

export const ApiKeyNameIdSchema = z
  .object({
    api_key_id: z.string().meta({ description: 'The ID of your API Key. ' }).exactOptional(),
    name: z.string().meta({ description: 'The name of your API Key.' }).exactOptional(),
  })
  .meta({ examples: [{ api_key_id: 'qfTQ6KG0QBiwWdJ0-pCLCA', name: 'Mail Send' }] })
  .meta({ ref: 'api_key_name_id' })

export type ApiKeyNameId = z.infer<typeof ApiKeyNameIdSchema>

export const ApiKeyNameIdScopesSchema = z
  .intersection(
    z.object({
      scopes: z
        .array(z.string())
        .meta({ description: 'The permissions this API Key has access to.' })
        .exactOptional(),
    }),
    ApiKeyNameIdSchema,
  )
  .meta({
    examples: [
      {
        api_key_id: 'qfTQ6KG0QBiwWdJ0-pCLCA',
        name: 'Mail Send',
        scopes: [
          'mail.send',
          'mail.batch.create',
          'mail.batch.read',
          'mail.batch.update',
          'mail.batch.delete',
          'user.scheduled_sends.create',
          'user.scheduled_sends.read',
          'user.scheduled_sends.update',
          'user.scheduled_sends.delete',
          'sender_verification_eligible',
          'sender_verification_legacy',
          '2fa_required',
        ],
      },
    ],
  })
  .meta({ ref: 'api_key_name_id_scopes' })

export type ApiKeyNameIdScopes = z.infer<typeof ApiKeyNameIdScopesSchema>

export const AuthenticationDomainSchema = z
  .object({
    automatic_security: z
      .boolean()
      .meta({ description: 'Indicates if this authenticated domain uses automated security.' }),
    custom_spf: z
      .boolean()
      .meta({ description: 'Indicates whether this authenticated domain uses custom SPF.' }),
    default: z
      .boolean()
      .meta({ description: 'Indicates if this is the default authenticated domain.' }),
    dns: z
      .object({
        dkim1: z
          .object({
            data: z.string().meta({ description: 'The DNS record.' }),
            host: z
              .string()
              .meta({ description: 'The domain that this DNS record was created for.' }),
            type: z.string().meta({ description: 'The type of DNS record.' }),
            valid: z.boolean().meta({ description: 'Indicates if this is a valid DNS record.' }),
          })
          .meta({ description: 'A DNS record.' }),
        dkim2: z
          .object({
            data: z.string().meta({ description: 'The DNS record.' }),
            host: z
              .string()
              .meta({ description: 'The domain that this DNS record was created for.' }),
            type: z.string().meta({ description: 'The type of DNS record.' }),
            valid: z.boolean().meta({ description: 'Indicates if this is a valid DNS record.' }),
          })
          .meta({ description: 'A DNS record.' }),
        mail_cname: z
          .object({
            data: z.string().meta({ description: 'The CNAME record.' }),
            host: z.hostname().meta({ description: 'The domain that this CNAME is created for.' }),
            type: z.string().meta({ description: 'The type of DNS record.' }),
            valid: z.boolean().meta({ description: 'Indicates if this is a valid CNAME.' }),
          })
          .meta({ description: 'The CNAME for your sending domain that points to sendgrid.net.' }),
      })
      .meta({ description: 'The DNS records used to authenticate the sending domain.' }),
    domain: z.string().meta({ description: 'The domain to be authenticated.' }),
    id: z.number().meta({ description: 'The ID of the authenticated domain.' }),
    ips: z
      .array(z.string())
      .meta({
        description:
          'The IPs to be included in the custom SPF record for this authenticated domain.',
      }),
    legacy: z
      .boolean()
      .meta({
        description:
          "Indicates if this authenticated domain was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new authenticated domain if you need to update it.",
      }),
    subdomain: z
      .string()
      .meta({ description: 'The subdomain to use for this authenticated domain.' }),
    user_id: z
      .number()
      .meta({ description: 'The ID of the user that this domain is associated with.' }),
    username: z
      .string()
      .meta({ description: 'The username that this domain will be associated with.' }),
    valid: z.boolean().meta({ description: 'Indicates if this is a valid authenticated domain.' }),
  })
  .meta({
    examples: [
      {
        automatic_security: true,
        custom_spf: false,
        default: true,
        dns: {
          dkim1: {
            data: 's1._domainkey.u7.wl.sendgrid.net',
            host: 's1._domainkey.example.com',
            type: 'cname',
            valid: true,
          },
          dkim2: {
            data: 's2._domainkey.u7.wl.sendgrid.net',
            host: 's2._domainkey.example.com',
            type: 'cname',
            valid: true,
          },
          mail_cname: {
            data: 'u7.wl.sendgrid.net',
            host: 'mail.example.com',
            type: 'cname',
            valid: true,
          },
        },
        domain: 'example.com',
        id: 45373692,
        ips: ['127.0.0.1'],
        legacy: false,
        subdomain: 'sub',
        user_id: 66036447,
        username: 'jdoe',
        valid: true,
      },
    ],
  })
  .meta({ ref: 'authentication_domain' })

export type AuthenticationDomain = z.infer<typeof AuthenticationDomainSchema>

export const LinkTrackingMetadataSchema = z
  .object({
    count: z
      .number()
      .meta({ description: 'The number of items in the entire list, i.e., across all pages.' })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          "The URL of the next page of results. If this field isn't present, you're at the end of the list.",
      })
      .exactOptional(),
    prev: z
      .url()
      .meta({
        description:
          "The URL of the previous page of results. If this field isn't present, you're at the start of the list.",
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the current page of results.' }).exactOptional(),
  })
  .meta({ ref: 'link-tracking-metadata' })

export type LinkTrackingMetadata = z.infer<typeof LinkTrackingMetadataSchema>

export const AutomationsLinkStatsResponseSchema = z
  .object({
    _metadata: LinkTrackingMetadataSchema,
    results: z
      .array(
        z.object({
          clicks: z
            .int()
            .min(1)
            .meta({ description: 'The number of clicks on this particular link.' }),
          step_id: z
            .uuid()
            .meta({
              description:
                'This is the ID of the step if the stats were requested to be grouped by `step_id`.',
            }),
          url: z
            .url()
            .meta({
              description:
                'This is the URL of the link clicked. If `{{custom_fields}}` are part of the URL, they will be included.',
            }),
          url_location: z
            .int()
            .min(0)
            .meta({
              description:
                'This is the location of the link clicked in each Automation step. Links are located according to their position within the message; the topmost link has index `0`.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: '' }),
    total_clicks: z.int(),
  })
  .meta({ ref: 'automations-link-stats-response' })

export type AutomationsLinkStatsResponse = z.infer<typeof AutomationsLinkStatsResponseSchema>

export const Metadata2Schema = z
  .object({
    count: z
      .number()
      .meta({ description: 'The number of items in the entire list, i.e., across all pages.' })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description:
          "The URL of the next page of results. If this field isn't present, you're at the end of the list.",
      })
      .exactOptional(),
    prev: z
      .url()
      .meta({
        description:
          "The URL of the previous page of results. If this field isn't present, you're at the start of the list.",
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the current page of results.' }).exactOptional(),
  })
  .meta({ ref: 'metadata' })

export type Metadata2 = z.infer<typeof Metadata2Schema>

export const MetricsSchema = z
  .object({
    bounce_drops: z.int(),
    bounces: z.int(),
    clicks: z.int(),
    delivered: z.int(),
    invalid_emails: z.int(),
    opens: z.int(),
    requests: z.int(),
    spam_report_drops: z.int(),
    spam_reports: z.int(),
    unique_clicks: z.int(),
    unique_opens: z.int(),
    unsubscribes: z.int(),
  })
  .meta({ ref: 'metrics' })

export type Metrics = z.infer<typeof MetricsSchema>

export const AutomationsResponseSchema = z
  .object({
    _metadata: Metadata2Schema.exactOptional(),
    results: z.array(
      z.object({
        aggregation: z
          .string()
          .default('total')
          .meta({
            description:
              'This describes the time unit to which the stat is rolled up. It is based on the `aggregated_by` parameter included in the request. It can be "total" or the date (in YYYY-MM-DD format) the stats are for.',
          }),
        id: z
          .uuid()
          .meta({ description: 'This is the ID of the Automation you are requesting stats for.' }),
        stats: MetricsSchema.exactOptional(),
        step_id: z
          .string()
          .default('all')
          .meta({
            description:
              'This is the ID of the step if the stats were requested to be grouped by `step_id`.',
          }),
      }),
    ),
  })
  .meta({ ref: 'automations-response' })

export type AutomationsResponse = z.infer<typeof AutomationsResponseSchema>

export const BlocksResponseSchema = z
  .array(
    z.object({
      created: z
        .int()
        .meta({
          description:
            'A Unix timestamp indicating when the email address was added to the blocks list.',
        }),
      email: z.email().meta({ description: 'The email address that was added to the block list.' }),
      reason: z.string().meta({ description: 'An explanation for the reason of the block.' }),
      status: z.string().meta({ description: 'The status of the block.' }),
    }),
  )
  .meta({
    examples: [
      [
        {
          created: 1443651154,
          email: 'example@example.com',
          reason: 'error dialing remote address: dial tcp 10.57.152.165:25: no route to host',
          status: '4.0.0',
        },
      ],
    ],
  })
  .meta({ ref: 'blocks-response' })

export type BlocksResponse = z.infer<typeof BlocksResponseSchema>

export const BounceResponseSchema = z
  .object({
    created: z
      .number()
      .meta({
        description: 'The unix timestamp for when the bounce record was created at SendGrid.',
      })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'The email address that was added to the bounce list.' })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for the bounce. This typically will be a bounce code, an enhanced code, and a description.',
      })
      .exactOptional(),
    status: z.string().meta({ description: 'Enhanced SMTP bounce response' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        created: 1250337600,
        email: 'example@example.com',
        reason:
          "550 5.1.1 The email account that you tried to reach does not exist. Please try double-checking the recipient's email address for typos or unnecessary spaces. Learn more at  https://support.google.com/mail/answer/6596 o186si2389584ioe.63 - gsmtp ",
        status: '5.1.1',
      },
    ],
  })
  .meta({ ref: 'bounce_response' })

export type BounceResponse = z.infer<typeof BounceResponseSchema>

export const CampaignRequestSchema = z
  .object({
    categories: z
      .array(z.string())
      .nullable()
      .meta({ description: 'The categories you would like associated to this campaign.' })
      .exactOptional(),
    custom_unsubscribe_url: z
      .string()
      .nullable()
      .meta({
        description:
          'This is the url of the custom unsubscribe page that you provide for customers to unsubscribe from your suppression groups.',
      })
      .exactOptional(),
    editor: z
      .enum(['code', 'design'])
      .meta({ description: 'The editor used in the UI.' })
      .exactOptional(),
    html_content: z
      .string()
      .nullable()
      .meta({ description: 'The HTML of your marketing email.' })
      .exactOptional(),
    ip_pool: z
      .string()
      .nullable()
      .meta({ description: 'The pool of IPs that you would like to send this email from.' })
      .exactOptional(),
    list_ids: z
      .array(z.int())
      .nullable()
      .meta({
        description:
          'The IDs of the lists you are sending this campaign to. You can have both segment IDs and list IDs',
      })
      .exactOptional(),
    plain_content: z
      .string()
      .nullable()
      .meta({ description: 'The plain text content of your emails.' })
      .exactOptional(),
    segment_ids: z
      .array(z.int())
      .nullable()
      .meta({
        description:
          'The segment IDs that you are sending this list to. You can have both segment IDs and list IDs. Segments are limited to 10 segment IDs.',
      })
      .exactOptional(),
    sender_id: z
      .int()
      .nullable()
      .meta({
        description:
          'The ID of the "sender" identity that you have created. Your recipients will see this as the "from" on your marketing emails.',
      })
      .exactOptional(),
    subject: z
      .string()
      .nullable()
      .meta({ description: 'The subject of your campaign that your recipients will see.' })
      .exactOptional(),
    suppression_group_id: z
      .int()
      .nullable()
      .meta({
        description:
          'The suppression group that this marketing email belongs to, allowing recipients to opt-out of emails of this type.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'The display title of your campaign. This will be viewable by you in the Marketing Campaigns UI.',
      }),
  })
  .meta({
    examples: [
      {
        categories: ['summer line'],
        custom_unsubscribe_url: '',
        html_content:
          '<html><head><title></title></head><body><p>Check out our summer line!</p></body></html>',
        id: 986724,
        ip_pool: 'marketing',
        list_ids: [110, 124],
        plain_content: 'Check out our summer line!',
        segment_ids: [110],
        sender_id: 124451,
        status: 'Draft',
        subject: 'New Products for Summer!',
        suppression_group_id: 42,
        title: 'May Newsletter',
      },
    ],
  })
  .meta({ ref: 'campaign_request' })

export type CampaignRequest = z.infer<typeof CampaignRequestSchema>

export const CampaignResponseSchema = z
  .intersection(
    CampaignRequestSchema,
    z.object({
      id: z.int().exactOptional(),
      status: z.string().meta({ description: 'The status of your campaign.' }),
    }),
  )
  .meta({ ref: 'campaign_response' })

export type CampaignResponse = z.infer<typeof CampaignResponseSchema>

export const CategoryStatsSchema = z
  .object({
    date: z.string().meta({ description: 'The date the statistics were gathered.' }),
    stats: z
      .array(
        z.object({
          metrics: z
            .object({
              blocks: z
                .int()
                .meta({
                  description:
                    'The number of emails that were not allowed to be delivered by ISPs.',
                }),
              bounce_drops: z
                .int()
                .meta({
                  description: 'The number of emails that were dropped because of a bounce.',
                }),
              bounces: z
                .int()
                .meta({
                  description: 'The number of emails that bounced instead of being delivered.',
                }),
              clicks: z.int().meta({ description: 'The number of links that were clicked.' }),
              deferred: z
                .int()
                .meta({
                  description: 'The number of emails that temporarily could not be delivered.',
                }),
              delivered: z
                .int()
                .meta({
                  description:
                    'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
                }),
              invalid_emails: z
                .int()
                .meta({
                  description:
                    'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
                }),
              opens: z
                .int()
                .meta({
                  description: 'The total number of times your emails were opened by recipients.',
                }),
              processed: z
                .int()
                .meta({
                  description:
                    'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
                }),
              requests: z
                .int()
                .meta({ description: 'The number of emails that were requested to be delivered.' }),
              spam_report_drops: z
                .int()
                .meta({
                  description:
                    'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
                }),
              spam_reports: z
                .int()
                .meta({ description: 'The number of recipients who marked your email as spam.' }),
              unique_clicks: z
                .int()
                .meta({
                  description: 'The number of unique recipients who clicked links in your emails.',
                }),
              unique_opens: z
                .int()
                .meta({ description: 'The number of unique recipients who opened your emails.' }),
              unsubscribe_drops: z
                .int()
                .meta({
                  description:
                    'The number of emails dropped due to a recipient unsubscribing from your emails.',
                }),
              unsubscribes: z
                .int()
                .meta({
                  description: 'The number of recipients who unsubscribed from your emails.',
                }),
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the category.' }).exactOptional(),
          type: z.string().meta({ description: 'How you are segmenting your statistics.' }),
        }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        date: '2015-01-01',
        stats: [
          {
            metrics: {
              blocks: 0,
              bounce_drops: 0,
              bounces: 0,
              clicks: 0,
              deferred: 0,
              delivered: 0,
              invalid_emails: 0,
              opens: 0,
              processed: 0,
              requests: 0,
              spam_report_drops: 0,
              spam_reports: 0,
              unique_clicks: 0,
              unique_opens: 0,
              unsubscribe_drops: 0,
              unsubscribes: 0,
            },
            name: 'cat1',
            type: 'category',
          },
          {
            metrics: {
              blocks: 0,
              bounce_drops: 0,
              bounces: 0,
              clicks: 0,
              deferred: 0,
              delivered: 0,
              invalid_emails: 0,
              opens: 0,
              processed: 0,
              requests: 0,
              spam_report_drops: 0,
              spam_reports: 0,
              unique_clicks: 0,
              unique_opens: 0,
              unsubscribe_drops: 0,
              unsubscribes: 0,
            },
            name: 'cat2',
            type: 'category',
          },
        ],
      },
    ],
  })
  .meta({ ref: 'category_stats' })

export type CategoryStats = z.infer<typeof CategoryStatsSchema>

export const CcBccEmailObjectSchema = z
  .object({
    email: z.email().meta({ description: "The intended recipient's email address." }),
    name: z.string().meta({ description: "The intended recipient's name." }).exactOptional(),
  })
  .meta({ examples: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }] })
  .meta({ ref: 'cc_bcc_email_object' })

export type CcBccEmailObject = z.infer<typeof CcBccEmailObjectSchema>

export const ClickTrackingSchema = z
  .object({
    enable_text: z
      .boolean()
      .meta({ description: 'Indicates if click tracking is enabled for plain text emails.' }),
    enabled: z
      .boolean()
      .meta({ description: 'Indicates if click tracking is enabled or disabled.' }),
  })
  .meta({ examples: [{ enable_text: false, enabled: false }] })
  .meta({ ref: 'click-tracking' })

export type ClickTracking = z.infer<typeof ClickTrackingSchema>

export const SelfmetadataSchema = z
  .object({ self: z.string().meta({ description: 'A link to this object.' }).exactOptional() })
  .meta({ ref: 'selfmetadata' })

export type Selfmetadata = z.infer<typeof SelfmetadataSchema>

export const CustomFieldsByNameSchema = z
  .object({})
  .meta({
    examples: [
      {
        birthday: '2002-10-02T15:00:00Z',
        favoriteQuote: 'Coffee is a beverage that puts one to sleep when not drank.',
        shoe_size: 9.5,
      },
    ],
  })
  .meta({ ref: 'custom-fields-by-name' })

export type CustomFieldsByName = z.infer<typeof CustomFieldsByNameSchema>

export const ContactDetailsSchema = z
  .object({
    _metadata: SelfmetadataSchema.exactOptional(),
    address_line_1: z.string().exactOptional(),
    address_line_2: z.string().exactOptional(),
    alternate_emails: z.array(z.string()).exactOptional(),
    city: z.string().exactOptional(),
    country: z.string().exactOptional(),
    created_at: z
      .string()
      .meta({ description: 'The ISO8601 timestamp when the contact was created.' }),
    custom_fields: CustomFieldsByNameSchema.exactOptional(),
    email: z.string().exactOptional(),
    first_name: z.string().exactOptional(),
    id: z.string(),
    last_name: z.string().exactOptional(),
    list_ids: z.array(z.string()),
    postal_code: z.string().exactOptional(),
    state_province_region: z.string().exactOptional(),
    updated_at: z
      .string()
      .meta({ description: 'The ISO8601 timestamp when the contact was updated.' }),
  })
  .meta({ ref: 'contact-details' })

export type ContactDetails = z.infer<typeof ContactDetailsSchema>

export const ContactDetails2Schema = z
  .object({
    _metadata: SelfmetadataSchema.exactOptional(),
    address_line_1: z.string().exactOptional(),
    address_line_2: z.string().exactOptional(),
    alternate_emails: z.array(z.email()).nullable().exactOptional(),
    city: z.string().exactOptional(),
    country: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    custom_fields: z.object({}).exactOptional(),
    email: z.email().exactOptional(),
    facebook: z.string().exactOptional(),
    first_name: z.string().exactOptional(),
    id: z.uuid().length(36),
    last_name: z.string().exactOptional(),
    line: z.string().exactOptional(),
    list_ids: z.array(z.uuid()),
    phone_number: z.string().exactOptional(),
    postal_code: z.string().exactOptional(),
    segment_ids: z.array(z.uuid()).exactOptional(),
    state_province_region: z.string().exactOptional(),
    unique_name: z.string().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }),
    whatsapp: z.string().exactOptional(),
  })
  .meta({ ref: 'contact-details2' })

export type ContactDetails2 = z.infer<typeof ContactDetails2Schema>

export const ContactDetails3Schema = z
  .object({
    _metadata: SelfmetadataSchema.exactOptional(),
    address_line_1: z.string().exactOptional(),
    address_line_2: z.string().exactOptional(),
    alternate_emails: z.array(z.string()).exactOptional(),
    city: z.string().exactOptional(),
    country: z.string().exactOptional(),
    created_at: z.string(),
    custom_fields: z.object({}).exactOptional(),
    email: z.string().exactOptional(),
    facebook: z.string().exactOptional(),
    first_name: z.string().exactOptional(),
    id: z.string(),
    last_name: z.string().exactOptional(),
    line: z.string().exactOptional(),
    list_ids: z.array(z.string()),
    phone_number: z.string().exactOptional(),
    postal_code: z.string().exactOptional(),
    segment_ids: z.array(z.string()),
    state_province_region: z.string().exactOptional(),
    unique_name: z.string().exactOptional(),
    updated_at: z.string(),
    whatsapp: z.string().exactOptional(),
  })
  .meta({ ref: 'contact-details3' })

export type ContactDetails3 = z.infer<typeof ContactDetails3Schema>

export const ContactExportSchema = z
  .object({
    _metadata: Metadata2Schema.exactOptional(),
    completed_at: z
      .string()
      .meta({ description: 'The ISO8601 timestamp when the export was completed.' })
      .exactOptional(),
    contact_count: z
      .int()
      .meta({ description: 'The total number of exported contacts.' })
      .exactOptional(),
    created_at: z
      .string()
      .meta({ description: 'The ISO8601 timestamp when the export was begun.' }),
    expires_at: z
      .string()
      .meta({ description: 'The ISO8601 timestamp when the exported file on S3 will expire.' }),
    id: z.string(),
    message: z
      .string()
      .meta({ description: 'A human readable message if the status is `failure`.' })
      .exactOptional(),
    status: z
      .enum(['pending', 'ready', 'failure'])
      .meta({
        description: "The export job's status. Allowed values: `pending`, `ready`, or `failure`.",
      }),
    updated_at: z
      .string()
      .meta({ description: 'The ISO8601 timestamp when the export was updated.' }),
    urls: z
      .array(z.string())
      .meta({
        description: 'One or more download URLs for the contact file if the status is `ready`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'contact-export' })

export type ContactExport = z.infer<typeof ContactExportSchema>

export const ContactImportSchema = z
  .object({
    finished_at: z
      .string()
      .meta({ description: 'The ISO8601 timestamp when the job was finished.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The job ID.' }).exactOptional(),
    job_type: z
      .string()
      .meta({ description: 'The job type. Allowed values: `upsert`, or `delete`.' })
      .exactOptional(),
    results: z
      .object({
        created_count: z
          .number()
          .meta({ description: 'Created contact count from the import.' })
          .exactOptional(),
        deleted_count: z
          .number()
          .meta({ description: 'Count of deleted contacts that resulted in error.' })
          .exactOptional(),
        errored_count: z
          .number()
          .meta({ description: 'Count of imported contacts that resulted in error.' })
          .exactOptional(),
        errors_url: z
          .string()
          .meta({
            description:
              'The download URL of the file which provides information about any errors.',
          })
          .exactOptional(),
        requested_count: z
          .number()
          .meta({ description: 'Requested contact count from the import.' })
          .exactOptional(),
        updated_count: z
          .number()
          .meta({ description: 'Updated contact count from the import.' })
          .exactOptional(),
      })
      .meta({ description: 'Result map of the import job.' })
      .exactOptional(),
    started_at: z
      .string()
      .meta({ description: 'The ISO8601 timestamp when the job was created.' })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The job state. Allowed values: `pending`, `completed`, `errored`, or `failed`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'contact-import' })

export type ContactImport = z.infer<typeof ContactImportSchema>

export const CustomFieldsByIdSchema = z
  .object({})
  .meta({
    examples: [
      {
        e2: 'Coffee is a beverage that puts one to sleep when not drank.',
        w1: '2002-10-02T15:00:00Z',
        w33: 9.5,
      },
    ],
  })
  .meta({ ref: 'custom-fields-by-id' })

export type CustomFieldsById = z.infer<typeof CustomFieldsByIdSchema>

export const ContactRequestSchema = z
  .object({
    address_line_1: z
      .string()
      .max(100)
      .meta({ description: 'The first line of the address.' })
      .exactOptional(),
    address_line_2: z
      .string()
      .max(100)
      .meta({ description: 'An optional second line for the address.' })
      .exactOptional(),
    alternate_emails: z
      .array(z.string().max(254))
      .min(0)
      .max(5)
      .meta({ description: 'Additional emails associated with the contact.' })
      .exactOptional(),
    city: z.string().max(60).meta({ description: "The contact's city." }).exactOptional(),
    country: z
      .string()
      .max(50)
      .meta({ description: "The contact's country. Can be a full name or an abbreviation." })
      .exactOptional(),
    custom_fields: CustomFieldsByIdSchema.exactOptional(),
    email: z
      .string()
      .max(254)
      .meta({ description: "The contact's primary email. This is required to be a valid email." }),
    first_name: z
      .string()
      .max(50)
      .meta({ description: "The contact's personal name." })
      .exactOptional(),
    last_name: z
      .string()
      .max(50)
      .meta({ description: "The contact's family name." })
      .exactOptional(),
    postal_code: z
      .string()
      .meta({ description: "The contact's ZIP code or other postal code." })
      .exactOptional(),
    state_province_region: z
      .string()
      .max(50)
      .meta({ description: "The contact's state, province, or region." })
      .exactOptional(),
  })
  .meta({ ref: 'contact-request' })

export type ContactRequest = z.infer<typeof ContactRequestSchema>

export const ContactSummarySchema = z
  .object({
    _metadata: SelfmetadataSchema.exactOptional(),
    created_at: z.number().meta({ description: 'Unix Epoch Timestamp.' }),
    email: z.string().meta({ description: 'Primary email address.' }).exactOptional(),
    first_name: z.string().exactOptional(),
    id: z.string().meta({ description: 'Contact UUID.' }),
    last_name: z.string().exactOptional(),
    list_ids: z.array(z.string()).meta({ description: 'List UUID linked with this contact.' }),
    updated_at: z.number().meta({ description: 'Unix Epoch Timestamp.' }),
  })
  .meta({ ref: 'contact-summary' })

export type ContactSummary = z.infer<typeof ContactSummarySchema>

export const ContactResponseSchema = z
  .object({
    address_line_1: z
      .string()
      .min(0)
      .meta({ description: 'First line of address of the contact. This is a reserved field.' }),
    address_line_2: z
      .string()
      .min(0)
      .meta({ description: 'Second line of address of the contact. This is a reserved field.' }),
    alternate_emails: z
      .array(z.email().min(3).max(254))
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Alternate emails of the contact. This is a reserved field.' }),
    city: z
      .string()
      .regex(/^[a-zA-Z\u0080-\u024F\s\/\-\)\(\`\.\"\']+$/)
      .min(0)
      .meta({ description: 'City associated with the contact. This is a reserved field.' }),
    country: z
      .string()
      .min(0)
      .meta({
        description:
          'Country associated with the address of the contact. This is a reserved field.',
      }),
    custom_fields: z
      .looseObject({
        '': z.string().exactOptional(),
        custom_field_name1: z.string().min(0).exactOptional(),
        custom_field_name2: z.string().min(0).exactOptional(),
      })
      .refine((val) => Object.keys(val).length >= 0)
      .meta({
        description:
          'The user may choose to create up to 120 custom fields or none at all. This is not a reserved field.',
      }),
    email: z
      .email()
      .min(3)
      .max(254)
      .meta({ description: 'Email of the contact. This is a reserved field.' }),
    first_name: z
      .string()
      .min(1)
      .meta({ description: 'First name of the contact. This is a reserved field.' }),
    id: z
      .uuid()
      .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
      .max(36)
      .meta({ description: 'ID assigned to a contact when added to the system.' }),
    last_name: z
      .string()
      .min(1)
      .meta({ description: 'Last name of the contact. This is a reserved field.' }),
    list_ids: z
      .array(z.uuid())
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'IDs of all lists the contact is part of' })
      .exactOptional(),
    postal_code: z
      .int()
      .meta({
        description:
          'Zipcode associated with the address of the contact. This is a reserved field.',
      }),
    segment_ids: z
      .array(z.uuid())
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'IDs of all segments the contact is part of' })
      .exactOptional(),
    state_province_region: z
      .string()
      .min(0)
      .meta({ description: 'State associated with the contact. This is a reserved field.' }),
  })
  .meta({
    examples: [
      {
        address_line_1: 'street address / P.O. box / CompanyName / c/o',
        address_line_2: 'apartment, suite, unit, building, floor etc',
        alternate_emails: ['abcd@yahoo.com', 'abcd@hotmail.com'],
        city: 'Redwood City',
        country: 'USA',
        custom_fields: {
          custom_field_name1: 'custom_field_value1',
          custom_field_name2: 'custom_field_value2',
        },
        email: 'abcd@gmail.com',
        first_name: 'Ab',
        id: '47d23ab0-d895-4359-a0d1-ffc7a6fc7e70',
        last_name: 'Cd',
        postal_code: 94063,
        state_province_region: 'CA',
      },
    ],
  })
  .meta({ ref: 'contact_response' })

export type ContactResponse = z.infer<typeof ContactResponseSchema>

export const ContactdbCustomFieldSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the field' }).exactOptional(),
    type: z
      .enum(['date', 'text', 'number'])
      .meta({ description: 'The type of the field.' })
      .exactOptional(),
  })
  .meta({ examples: [{ name: 'first_name', type: 'text' }] })
  .meta({ ref: 'contactdb_custom_field' })

export type ContactdbCustomField = z.infer<typeof ContactdbCustomFieldSchema>

export const ContactdbCustomFieldWithIdSchema = z
  .intersection(
    ContactdbCustomFieldSchema,
    z.object({
      id: z.number().meta({ description: 'The ID of the custom field.' }).exactOptional(),
    }),
  )
  .meta({ ref: 'contactdb_custom_field_with_id' })

export type ContactdbCustomFieldWithId = z.infer<typeof ContactdbCustomFieldWithIdSchema>

export const ContactdbCustomFieldWithIdValueSchema = z
  .intersection(
    ContactdbCustomFieldWithIdSchema,
    z.object({
      value: z
        .string()
        .nullable()
        .meta({ description: "The value of this recipient's custom field" })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'contactdb_custom_field_with_id_value' })

export type ContactdbCustomFieldWithIdValue = z.infer<typeof ContactdbCustomFieldWithIdValueSchema>

export const ContactdbListSchema = z
  .object({
    id: z.int().meta({ description: 'The reference ID of your list.' }),
    name: z
      .string()
      .meta({
        description:
          'The name of your list. Must be unique against all other list and segment names.',
      }),
    recipient_count: z
      .int()
      .meta({ description: 'The count of recipients currently in the list.' }),
  })
  .meta({ examples: [{ id: 1, name: 'listname', recipient_count: 0 }] })
  .meta({ ref: 'contactdb_list' })

export type ContactdbList = z.infer<typeof ContactdbListSchema>

export const ContactdbRecipientSchema = z
  .object({
    recipients: z
      .array(
        z.object({
          created_at: z
            .number()
            .meta({
              description: 'The time this record was created in your contactdb, in unixtime.',
            })
            .exactOptional(),
          custom_fields: z
            .array(ContactdbCustomFieldWithIdValueSchema)
            .meta({ description: 'The custom fields assigned to this recipient and their values.' })
            .exactOptional(),
          email: z
            .email()
            .meta({
              description:
                'The email address of this recipient. This is a default custom field that SendGrid provides.',
            }),
          first_name: z
            .string()
            .nullable()
            .meta({
              description:
                'The first name of this recipient. This is a default custom field that SendGrid provides.',
            })
            .exactOptional(),
          id: z.string().meta({ description: 'The ID of this recipient.' }).exactOptional(),
          last_clicked: z
            .number()
            .nullable()
            .meta({
              description:
                'The last time this recipient clicked a link from one of your campaigns, in unixtime.',
            })
            .exactOptional(),
          last_emailed: z
            .number()
            .nullable()
            .meta({
              description:
                'The last time this user was emailed by one of your campaigns, in unixtime.',
            })
            .exactOptional(),
          last_name: z
            .string()
            .nullable()
            .meta({ description: 'The last name of the recipient.' })
            .exactOptional(),
          last_opened: z
            .number()
            .nullable()
            .meta({
              description: 'The last time this recipient opened an email from you, in unixtime.',
            })
            .exactOptional(),
          updated_at: z
            .number()
            .meta({ description: "The last update date for this recipient's record." })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'contactdb_recipient' })

export type ContactdbRecipient = z.infer<typeof ContactdbRecipientSchema>

export const ContactdbRecipientCountSchema = z
  .object({ recipient_count: z.number().meta({ description: 'The count of recipients.' }) })
  .meta({ examples: [{ recipient_count: 1234 }] })
  .meta({ ref: 'contactdb_recipient_count' })

export type ContactdbRecipientCount = z.infer<typeof ContactdbRecipientCountSchema>

export const ContactdbRecipientResponseSchema = z
  .object({
    error_count: z
      .number()
      .default(0)
      .meta({ description: 'The number of errors found while adding recipients.' }),
    error_indices: z
      .array(z.number())
      .default([])
      .meta({ description: 'The indices of the recipient(s) sent that caused the error. ' })
      .exactOptional(),
    errors: z
      .array(
        z.object({
          error_indices: z.array(z.number()).exactOptional(),
          message: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    new_count: z
      .number()
      .default(0)
      .meta({ description: 'The count of new recipients added to the contactdb.' }),
    persisted_recipients: z
      .array(z.string())
      .default([])
      .meta({
        description: 'The recipient IDs of the recipients that already existed from this request.',
      }),
    updated_count: z
      .number()
      .default(0)
      .meta({ description: 'The recipients who were updated from this request.' }),
  })
  .meta({
    examples: [
      {
        error_count: 1,
        error_indices: [2],
        errors: [{ error_indices: [2], message: 'Invalid email.' }],
        new_count: 2,
        persisted_recipients: ['YUBh', 'bWlsbGVyQG1pbGxlci50ZXN0'],
        updated_count: 0,
      },
    ],
  })
  .meta({ ref: 'contactdb_recipient_response' })

export type ContactdbRecipientResponse = z.infer<typeof ContactdbRecipientResponseSchema>

export const ContactdbSegmentsConditionsSchema = z
  .object({
    and_or: z.enum(['and', 'or', '']).exactOptional(),
    field: z.string(),
    operator: z.enum(['eq', 'ne', 'lt', 'gt', 'contains']),
    value: z.string(),
  })
  .meta({ ref: 'contactdb_segments_conditions' })

export type ContactdbSegmentsConditions = z.infer<typeof ContactdbSegmentsConditionsSchema>

export const ContactdbSegmentsSchema = z
  .object({
    conditions: z
      .array(ContactdbSegmentsConditionsSchema)
      .meta({ description: 'The conditions for a recipient to be included in this segment.' }),
    list_id: z
      .int()
      .meta({
        description:
          'The list id from which to make this segment. Not including this ID will mean your segment is created from the main contactdb rather than a list.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of this segment.' }),
    recipient_count: z
      .number()
      .meta({
        description:
          'The count of recipients in this list. This is not included on creation of segments.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        conditions: [
          { and_or: '', field: 'last_name', operator: 'eq', value: 'Miller' },
          { and_or: 'and', field: 'last_clicked', operator: 'gt', value: '01/02/2015' },
          { and_or: 'or', field: 'clicks.campaign_identifier', operator: 'eq', value: '513' },
        ],
        list_id: 4,
        name: 'Last Name Miller',
        recipient_count: 1234,
      },
    ],
  })
  .meta({ ref: 'contactdb_segments' })

export type ContactdbSegments = z.infer<typeof ContactdbSegmentsSchema>

export const ContactdbSegmentsWithIdSchema = z
  .intersection(
    z.object({ id: z.number().meta({ description: 'The ID of the segment.' }) }),
    ContactdbSegmentsSchema,
  )
  .meta({ ref: 'contactdb_segments_with_id' })

export type ContactdbSegmentsWithId = z.infer<typeof ContactdbSegmentsWithIdSchema>

export const ContactsSchema = z
  .object({
    address: z.string().exactOptional(),
    address2: z.object({}).exactOptional(),
    city: z.string().exactOptional(),
    company: z.string().exactOptional(),
    country: z.string().exactOptional(),
    email: z.string().exactOptional(),
    first_name: z.string().exactOptional(),
    last_name: z.string().exactOptional(),
    phone: z.string().exactOptional(),
    state: z.string().exactOptional(),
    zip: z.string().exactOptional(),
  })
  .meta({ ref: 'contacts' })

export type Contacts = z.infer<typeof ContactsSchema>

export const CreateIntegrationRequestSchema = z
  .object({
    completed_integration: z
      .boolean()
      .meta({ description: 'Indicates if the integration is complete.' })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'Indicates if the integration is enabled.' }),
    entity_id: z
      .string()
      .meta({
        description:
          'An identifier provided by your IdP to identify Twilio SendGrid in the SAML interaction. This is called the "SAML Issuer ID" in the Twilio SendGrid UI.',
      }),
    name: z
      .string()
      .meta({
        description:
          'The name of your integration. This name can be anything that makes sense for your organization (eg. Twilio SendGrid)',
      }),
    signin_url: z
      .string()
      .meta({
        description:
          'The IdP\'s SAML POST endpoint. This endpoint should receive requests and initiate an SSO login flow. This is called the "Embed Link" in the Twilio SendGrid UI.',
      }),
    signout_url: z
      .string()
      .meta({
        description:
          'This URL is relevant only for an IdP-initiated authentication flow. If a user authenticates from their IdP, this URL will return them to their IdP when logging out.',
      }),
  })
  .meta({ ref: 'create-integration-request' })

export type CreateIntegrationRequest = z.infer<typeof CreateIntegrationRequestSchema>

export const CredentialsSchema = z
  .object({
    permissions: z
      .object({
        api: z.string().exactOptional(),
        mail: z.string().exactOptional(),
        web: z.string().exactOptional(),
      })
      .exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        address: '1234 example street',
        address2: null,
        city: 'Denver',
        company: 'Company name',
        country: 'US',
        email: 'example@example.com',
        first_name: 'Example',
        last_name: 'User',
        phone: '(555) 555-5555',
        state: 'CO',
        zip: '55555',
      },
    ],
  })
  .meta({ ref: 'credentials' })

export type Credentials = z.infer<typeof CredentialsSchema>

export const CustomFieldDefinitionsResponseSchema = z
  .object({
    field_type: z.enum(['Text', 'Number', 'Date']),
    id: z.string(),
    name: z.string().min(1).max(100),
  })
  .meta({ examples: [{ field_type: 'Date', id: 'a1_D', name: 'custom_field_name' }] })
  .meta({ ref: 'custom_field_definitions_response' })

export type CustomFieldDefinitionsResponse = z.infer<typeof CustomFieldDefinitionsResponseSchema>

export const DesignDuplicateInputSchema = z
  .object({
    editor: z
      .enum(['code', 'design'])
      .meta({ description: 'The editor used in the UI.' })
      .exactOptional(),
    name: z
      .string()
      .default('Duplicate: <original design name>')
      .meta({ description: 'The name of the new design.' })
      .exactOptional(),
  })
  .meta({ examples: [{ editor: 'design', name: 'Ahoy, Cake or Pie Cafe!' }] })
  .meta({ ref: 'design-duplicate-input' })

export type DesignDuplicateInput = z.infer<typeof DesignDuplicateInputSchema>

export const DesignCommonFieldsSchema = z
  .intersection(
    DesignDuplicateInputSchema,
    z.object({
      categories: z
        .array(z.string().max(255))
        .max(10)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'The list of categories applied to the design' })
        .exactOptional(),
      generate_plain_content: z
        .boolean()
        .default(true)
        .meta({
          description:
            'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
        })
        .exactOptional(),
      subject: z.string().max(5000).meta({ description: 'Subject of the Design.' }).exactOptional(),
    }),
  )
  .meta({ ref: 'design-common-fields' })

export type DesignCommonFields = z.infer<typeof DesignCommonFieldsSchema>

export const DesignInputSchema = z
  .intersection(
    z.intersection(DesignDuplicateInputSchema, DesignCommonFieldsSchema),
    z.object({
      html_content: z
        .string()
        .max(1048576)
        .meta({ description: 'The HTML content of the Design.' }),
      plain_content: z
        .string()
        .max(1048576)
        .default('<generated from html_content if left empty>')
        .meta({ description: 'Plain text content of the Design.' })
        .exactOptional(),
    }),
  )
  .meta({
    examples: [
      {
        editor: 'design',
        html_content:
          '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">\n<html data-editor-version="2" class="sg-campaigns" xmlns="http://www.w3.org/1999/xhtml">\n    <head>\n      <meta http-equiv="Content-Type" content="text/html; charset=utf-8">\n      <meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1">\n      <!--[if !mso]><!-->\n      <meta http-equiv="X-UA-Compatible" content="IE=Edge">\n      <!--<![endif]-->\n      <!--[if (gte mso 9)|(IE)]>\n      <xml>\n        <o:OfficeDocumentSettings>\n          <o:AllowPNG/>\n          <o:PixelsPerInch>96</o:PixelsPerInch>\n        </o:OfficeDocumentSettings>\n      </xml>\n      <![endif]-->\n      <!--[if (gte mso 9)|(IE)]>\n  <style type="text/css">\n    body {width: 600px;margin: 0 auto;}\n    table {border-collapse: collapse;}\n    table, td {mso-table-lspace: 0pt;mso-table-rspace: 0pt;}\n    img {-ms-interpolation-mode: bicubic;}\n  </style>\n<![endif]-->\n      <style type="text/css">\n    body, p, div {\n      font-family: arial,helvetica,sans-serif;\n      font-size: 14px;\n    }\n    body {\n      color: #000000;\n    }\n    body a {\n      color: #1188E6;\n      text-decoration: none;\n    }\n    p { margin: 0; padding: 0; }\n    table.wrapper {\n      width:100% !important;\n      table-layout: fixed;\n      -webkit-font-smoothing: antialiased;\n      -webkit-text-size-adjust: 100%;\n      -moz-text-size-adjust: 100%;\n      -ms-text-size-adjust: 100%;\n    }\n    img.max-width {\n      max-width: 100% !important;\n    }\n    .column.of-2 {\n      width: 50%;\n    }\n    .column.of-3 {\n      width: 33.333%;\n    }\n    .column.of-4 {\n      width: 25%;\n    }\n    ul ul ul ul  {\n      list-style-type: disc !important;\n    }\n    ol ol {\n      list-style-type: lower-roman !important;\n    }\n    ol ol ol {\n      list-style-type: lower-latin !important;\n    }\n    ol ol ol ol {\n      list-style-type: decimal !important;\n    }\n    @media screen and (max-width:480px) {\n      .preheader .rightColumnContent,\n      .footer .rightColumnContent {\n        text-align: left !important;\n      }\n      .preheader .rightColumnContent div,\n      .preheader .rightColumnContent span,\n      .footer .rightColumnContent div,\n      .footer .rightColumnContent span {\n        text-align: left !important;\n      }\n      .preheader .rightColumnContent,\n      .preheader .leftColumnContent {\n        font-size: 80% !important;\n        padding: 5px 0;\n      }\n      table.wrapper-mobile {\n        width: 100% !important;\n        table-layout: fixed;\n      }\n      img.max-width {\n        height: auto !important;\n        max-width: 100% !important;\n      }\n      a.bulletproof-button {\n        display: block !important;\n        width: auto !important;\n        font-size: 80%;\n        padding-left: 0 !important;\n        padding-right: 0 !important;\n      }\n      .columns {\n        width: 100% !important;\n      }\n      .column {\n        display: block !important;\n        width: 100% !important;\n        padding-left: 0 !important;\n        padding-right: 0 !important;\n        margin-left: 0 !important;\n        margin-right: 0 !important;\n      }\n      .social-icon-column {\n        display: inline-block !important;\n      }\n    }\n  </style>\n      <!--user entered Head Start--><!--End Head user entered-->\n    </head>\n    <body>\n      <center class="wrapper" data-link-color="#1188E6" data-body-style="font-size:14px; font-family:arial,helvetica,sans-serif; color:#000000; background-color:#FFFFFF;">\n        <div class="webkit">\n          <table cellpadding="0" cellspacing="0" border="0" width="100%" class="wrapper" bgcolor="#FFFFFF">\n            <tr>\n              <td valign="top" bgcolor="#FFFFFF" width="100%">\n                <table width="100%" role="content-container" class="outer" align="center" cellpadding="0" cellspacing="0" border="0">\n                  <tr>\n                    <td width="100%">\n                      <table width="100%" cellpadding="0" cellspacing="0" border="0">\n                        <tr>\n                          <td>\n                            <!--[if mso]>\n    <center>\n    <table><tr><td width="600">\n  <![endif]-->\n                                    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px;" align="center">\n                                      <tr>\n                                        <td role="modules-container" style="padding:0px 0px 0px 0px; color:#000000; text-align:left;" bgcolor="#FFFFFF" width="100%" align="left"><table class="module preheader preheader-hide" role="module" data-type="preheader" border="0" cellpadding="0" cellspacing="0" width="100%" style="display: none !important; mso-hide: all; visibility: hidden; opacity: 0; color: transparent; height: 0; width: 0;">\n    <tr>\n      <td role="module-content">\n        <p></p>\n      </td>\n    </tr>\n  </table><table class="module" role="module" data-type="text" border="0" cellpadding="0" cellspacing="0" width="100%" style="table-layout: fixed;" data-muid="41f90842-501c-4f08-96c9-17c0f74cb841" data-mc-module-version="2019-10-22">\n    <tbody>\n      <tr>\n        <td style="padding:18px 0px 18px 0px; line-height:22px; text-align:inherit;" height="100%" valign="top" bgcolor="" role="module-content"><div><div style="font-family: inherit; text-align: inherit">Ahoy, World!</div><div></div></div></td>\n      </tr>\n    </tbody>\n  </table><div data-role="module-unsubscribe" class="module" role="module" data-type="unsubscribe" style="color:#444444; font-size:12px; line-height:20px; padding:16px 16px 16px 16px; text-align:Center;" data-muid="4e838cf3-9892-4a6d-94d6-170e474d21e5"><div class="Unsubscribe--addressLine"><p class="Unsubscribe--senderName" style="font-size:12px; line-height:20px;">{{Sender_Name}}</p><p style="font-size:12px; line-height:20px;"><span class="Unsubscribe--senderAddress">{{Sender_Address}}</span>, <span class="Unsubscribe--senderCity">{{Sender_City}}</span>, <span class="Unsubscribe--senderState">{{Sender_State}}</span> <span class="Unsubscribe--senderZip">{{Sender_Zip}}</span></p></div><p style="font-size:12px; line-height:20px;"><a class="Unsubscribe--unsubscribeLink" href="{{{unsubscribe}}}" target="_blank" style="">Unsubscribe</a> - <a href="{{{unsubscribe_preferences}}}" target="_blank" class="Unsubscribe--unsubscribePreferences" style="">Unsubscribe Preferences</a></p></div></td>\n                                      </tr>\n                                    </table>\n                                    <!--[if mso]>\n                                  </td>\n                                </tr>\n                              </table>\n                            </center>\n                            <![endif]-->\n                          </td>\n                        </tr>\n                      </table>\n                    </td>\n                  </tr>\n                </table>\n              </td>\n            </tr>\n          </table>\n        </div>\n      </center>\n    </body>\n  </html>',
        name: 'Ahoy, World!',
        plain_content:
          'Ahoy, World!\n\n{{Sender_Name}}\n\n{{Sender_Address}} , {{Sender_City}} , {{Sender_State}} {{Sender_Zip}}\n\nUnsubscribe ( {{{unsubscribe}}} ) - Unsubscribe Preferences ( {{{unsubscribe_preferences}}} )',
        subject: 'Getting Started',
      },
    ],
  })
  .meta({ ref: 'design-input' })

export type DesignInput = z.infer<typeof DesignInputSchema>

export const DesignOutputSummarySchema = z
  .intersection(
    z.intersection(
      z.object({
        created_at: z
          .string()
          .meta({ description: 'Datetime that Design was created.' })
          .exactOptional(),
        id: z.uuid().meta({ description: 'ID of the Design.' }).exactOptional(),
        thumbnail_url: z
          .string()
          .meta({ description: "A Thumbnail preview of the template's html content." })
          .exactOptional(),
        updated_at: z
          .string()
          .meta({ description: 'Datetime that Design was last updated.' })
          .exactOptional(),
      }),
      DesignDuplicateInputSchema,
    ),
    DesignCommonFieldsSchema,
  )
  .meta({
    examples: [
      {
        _metadata: {
          count: 3,
          self: 'https://api.sendgrid.com/v3/designs?page_token=vHdvHCg0w1F-TmWJcPNpTEnFY2aPEmRBHONwOgZ6TgJbX2_I',
        },
        result: [
          {
            categories: ['welcome', 'new customer'],
            created_at: '2021-04-09T17:29:46Z',
            editor: 'code',
            generate_plain_content: true,
            id: '3247eaea-c912-42a3-b0bc-60bdaf210396',
            name: 'Welcome Email',
            subject: 'Welcom to the Cake or Pie Cafe',
            thumbnail_url:
              '//us-east-2-production-thumbnail-bucket.s3.amazonaws.com/llny8o5b3m636z92p7hbjnmq1jvpka39p370jwtin2s1wxv7x1sgm0y5fk518d0s.png',
            updated_at: '2021-04-09T17:29:55Z',
          },
          {
            categories: ['promo', 'coupon'],
            created_at: '2021-04-09T17:29:21Z',
            editor: 'design',
            generate_plain_content: true,
            id: '02dfd792-f31f-439a-a79e-5c47fbcfdbac',
            name: 'Monthly Promo',
            subject: 'Free Dozen Cupcakes',
            thumbnail_url:
              '//us-east-2-production-thumbnail-bucket.s3.amazonaws.com/hfyxahd7ues2ajuoeoqq2xe6ibdasl1q89ox0y9ncya2ftpoicssmtf9ddus4c39.png',
            updated_at: '2021-04-09T17:29:42Z',
          },
          {
            categories: [],
            created_at: '2020-10-09T17:33:46Z',
            editor: 'design',
            generate_plain_content: true,
            id: 'e54be823-19ef-4c6f-8b60-efd7514f492d',
            name: 'Duplicate: Ingrid & Anders',
            subject: 'Welcome to Ingrid & Anders!',
            thumbnail_url:
              '//us-east-2-production-thumbnail-bucket.s3.amazonaws.com/12kni9gjpyb9uxmwr9vk7unycjr70u95zoyhe9sg2zounul2zg7dih1s20k13q2z.png',
            updated_at: '2021-04-07T19:57:52Z',
          },
        ],
      },
    ],
  })
  .meta({ ref: 'design-output-summary' })

export type DesignOutputSummary = z.infer<typeof DesignOutputSummarySchema>

export const DesignOutputSchema = z
  .intersection(DesignOutputSummarySchema, DesignInputSchema)
  .meta({ ref: 'design-output' })

export type DesignOutput = z.infer<typeof DesignOutputSchema>

export const DomainAuthentication200ResponseSchema = z
  .array(
    z.intersection(
      AuthenticationDomainSchema,
      z.object({
        last_validation_attempt_at: z
          .int()
          .meta({
            description:
              'A Unix epoch timestamp representing the last time of a validation attempt.',
          })
          .exactOptional(),
        subusers: z
          .array(
            z.object({
              user_id: z
                .int()
                .meta({
                  description:
                    'The ID of the subuser that this authenticated domain will be associated with.',
                })
                .exactOptional(),
              username: z
                .string()
                .meta({
                  description:
                    'The username of the subuser that this authenticated domain is associated with.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  )
  .meta({
    examples: [
      [
        {
          automatic_security: true,
          custom_spf: true,
          default: true,
          dns: {
            dkim1: {
              data: 's1._domainkey.u7.wl.sendgrid.net',
              host: 's1._domainkey.example.com',
              type: 'cname',
              valid: true,
            },
            dkim2: {
              data: 's2._domainkey.u7.wl.sendgrid.net',
              host: 's2._domainkey.example.com',
              type: 'cname',
              valid: true,
            },
            mail_cname: {
              data: 'u7.wl.sendgrid.net',
              host: 'mail.example.com',
              type: 'cname',
              valid: true,
            },
          },
          domain: 'example.com',
          id: 1,
          ips: ['192.168.1.1', '192.168.1.2'],
          legacy: false,
          subdomain: 'mail',
          user_id: 7,
          username: 'jane@example.com',
          valid: true,
        },
        {
          automatic_security: true,
          custom_spf: false,
          default: true,
          dns: {
            dkim1: {
              data: 'k=rsa; t=s; p=publicKey',
              host: 'example2.com',
              type: 'txt',
              valid: false,
            },
            dkim2: {
              data: 'k=rsa; t=s p=publicKey',
              host: 'example2.com',
              type: 'txt',
              valid: false,
            },
            mail_cname: {
              data: 'sendgrid.net',
              host: 'news.example2.com',
              type: 'mx',
              valid: false,
            },
          },
          domain: 'example2.com',
          id: 2,
          ips: [],
          legacy: false,
          subdomain: 'new',
          user_id: 8,
          username: 'john@example2.com',
          valid: false,
        },
      ],
    ],
  })
  .meta({ ref: 'domain-authentication-200-response' })

export type DomainAuthentication200Response = z.infer<typeof DomainAuthentication200ResponseSchema>

export const DomainAuthenticationDomainSpfSchema = z
  .object({
    automatic_security: z
      .boolean()
      .meta({ description: 'Indicates if this authenticated domain uses automated security.' }),
    custom_spf: z
      .boolean()
      .meta({ description: 'Indicates if this authenticated domain uses custom SPF.' }),
    default: z.boolean().meta({ description: 'Indicates if this is the default domain.' }),
    dns: z
      .object({
        dkim: z
          .object({
            data: z.string().meta({ description: 'The DKIM record.' }),
            host: z.string().meta({ description: 'The DNS labels for the DKIM signature.' }),
            type: z.string().meta({ description: 'The type of data in the DKIM record.' }),
            valid: z.boolean().meta({ description: 'Indicates if the DKIM record is valid.' }),
          })
          .meta({
            description: 'The DKIM record for messages sent using this authenticated domain.',
          }),
        domain_spf: z
          .object({
            data: z.string().meta({ description: 'The SPF record.' }),
            host: z
              .string()
              .meta({
                description: 'The root domain that this SPF record will be used to authenticate.',
              }),
            type: z.string().meta({ description: 'The type of data in the SPF record.' }),
            valid: z.boolean().meta({ description: 'Indicates if the SPF record is valid.' }),
          })
          .meta({ description: 'The SPF record for the root domain.' }),
        mail_server: z
          .object({
            data: z
              .string()
              .meta({
                description:
                  'The mail server responsible for accepting messages from the sending domain.',
              }),
            host: z.string().meta({ description: 'The domain sending the messages.' }),
            type: z.string().meta({ description: 'They type of DNS record.' }),
            valid: z.boolean().meta({ description: 'Indicates if this is a valid DNS record.' }),
          })
          .meta({
            description:
              'Designates which mail server is responsible for accepting messages from a domain.',
          }),
        subdomain_spf: z
          .object({
            data: z.string().meta({ description: 'The SPF record.' }),
            host: z
              .string()
              .meta({
                description: 'The domain that this SPF record will be used to authenticate.',
              }),
            type: z.string().meta({ description: 'The type of data in the SPF record.' }),
            valid: z.boolean().meta({ description: 'Indicates if this is a valid SPF record.' }),
          })
          .meta({
            description:
              'The SPF record for the subdomain used to create this authenticated domain.',
          }),
      })
      .meta({ description: 'The DNS records for this authenticated domain.' }),
    domain: z.string().meta({ description: 'The domain authenticated.' }),
    id: z.int().meta({ description: 'The ID of the authenticated domain.' }),
    ips: z
      .array(z.any())
      .meta({
        description:
          'The IP addresses that are included in the SPF record for this authenticated domain.',
      }),
    legacy: z
      .boolean()
      .meta({
        description:
          "Indicates if this authenticated domain was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new authenticated domain if you need to update it.",
      }),
    subdomain: z
      .string()
      .meta({ description: 'The subdomain that was used to create this authenticated domain.' })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description:
          'The user_id of the account that this authenticated domain is associated with.',
      }),
    username: z
      .string()
      .meta({
        description:
          'The username of the account that this authenticated domain is associated with.',
      }),
    valid: z.boolean().meta({ description: 'Indicates if this is a valid authenticated domain .' }),
  })
  .meta({ ref: 'domain_authentication_domain_spf' })

export type DomainAuthenticationDomainSpf = z.infer<typeof DomainAuthenticationDomainSpfSchema>

export const EmailActivityResponseCommonFieldsSchema = z
  .object({
    from_email: z
      .email()
      .default('')
      .meta({
        description:
          "The 'From' email address used to deliver the message. This address should be a verified sender in your Twilio SendGrid account.",
      })
      .exactOptional(),
    msg_id: z
      .string()
      .meta({
        description:
          'A unique ID assigned to the message. This ID can be used to retrieve activity data for the specific message.',
      })
      .exactOptional(),
    status: z
      .enum(['processed', 'delivered', 'not delivered'])
      .meta({ description: "The message's status." })
      .exactOptional(),
    subject: z.string().meta({ description: "The email's subject line." }).exactOptional(),
    to_email: z
      .email()
      .meta({ description: "The intended recipient's email address." })
      .exactOptional(),
  })
  .meta({ ref: 'email-activity-response-common-fields' })

export type EmailActivityResponseCommonFields = z.infer<
  typeof EmailActivityResponseCommonFieldsSchema
>

export const EnforcedTlsRequestResponseSchema = z
  .object({
    require_tls: z
      .boolean()
      .meta({ description: 'Indicates if you want to require your recipients to support TLS. ' })
      .exactOptional(),
    require_valid_cert: z
      .boolean()
      .meta({
        description:
          'Indicates if you want to require your recipients to have a valid certificate.',
      })
      .exactOptional(),
  })
  .meta({ examples: [{ require_tls: true, require_valid_cert: true }] })
  .meta({ ref: 'enforced-tls-request-response' })

export type EnforcedTlsRequestResponse = z.infer<typeof EnforcedTlsRequestResponseSchema>

export const ErrorSchema = z
  .object({
    error_id: z.string().exactOptional(),
    field: z.string().exactOptional(),
    message: z.string(),
    parameter: z.string().exactOptional(),
  })
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorsSchema = z
  .object({
    errors: z.array(
      z.object({
        field: z.string().nullable().exactOptional(),
        message: z
          .string()
          .nullable()
          .meta({
            description: 'A description of what is wrong with the field passed in the request.',
          }),
        parameter: z
          .string()
          .meta({ description: 'The parameter in the request body that is incorrect.' }),
      }),
    ),
  })
  .meta({ description: 'If the request is incorrect, an array of errors will be returned.' })
  .meta({ ref: 'errors' })

export type Errors = z.infer<typeof ErrorsSchema>

export const ErrorsSegV2Schema = z
  .object({
    errors: z.array(
      z.object({
        field: z.string().meta({ description: 'the field in the request body that is incorrect' }),
        message: z
          .string()
          .meta({
            description:
              'a description of what is specifically wrong with the field passed in the request',
          }),
      }),
    ),
  })
  .meta({ description: 'If the request is incorrect, an array of errors will be returned.' })
  .meta({ ref: 'errors-seg-v2' })

export type ErrorsSegV2 = z.infer<typeof ErrorsSegV2Schema>

export const EventWebhookResponseSchema = z
  .object({
    bounce: z
      .boolean()
      .meta({ description: 'Receiving server could not or would not accept message.' }),
    click: z
      .boolean()
      .meta({
        description:
          'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
      }),
    deferred: z
      .boolean()
      .meta({ description: "Recipient's email server temporarily rejected message." }),
    delivered: z
      .boolean()
      .meta({ description: 'Message has been successfully delivered to the receiving server.' }),
    dropped: z
      .boolean()
      .meta({
        description:
          'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
      }),
    enabled: z.boolean().meta({ description: 'Indicates if the event webhook is enabled.' }),
    group_resubscribe: z
      .boolean()
      .meta({
        description:
          'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
      }),
    group_unsubscribe: z
      .boolean()
      .meta({
        description:
          'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
      }),
    oauth_client_id: z
      .string()
      .meta({
        description:
          'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token.',
      })
      .exactOptional(),
    oauth_token_url: z
      .string()
      .meta({
        description:
          'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.',
      })
      .exactOptional(),
    open: z
      .boolean()
      .meta({
        description:
          'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
      }),
    processed: z
      .boolean()
      .meta({ description: 'Message has been received and is ready to be delivered.' }),
    spam_report: z.boolean().meta({ description: 'Recipient marked a message as spam.' }),
    unsubscribe: z
      .boolean()
      .meta({
        description:
          "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
      }),
    url: z.string().meta({ description: 'The URL that you want the event webhook to POST to.' }),
  })
  .meta({ ref: 'event-webhook-response' })

export type EventWebhookResponse = z.infer<typeof EventWebhookResponseSchema>

export const EventWebhookUpdateOauthRequestSchema = z
  .object({
    bounce: z
      .boolean()
      .meta({ description: 'Receiving server could not or would not accept message.' }),
    click: z
      .boolean()
      .meta({
        description:
          'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
      }),
    deferred: z
      .boolean()
      .meta({ description: "Recipient's email server temporarily rejected message." }),
    delivered: z
      .boolean()
      .meta({ description: 'Message has been successfully delivered to the receiving server.' }),
    dropped: z
      .boolean()
      .meta({
        description:
          'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
      }),
    enabled: z.boolean().meta({ description: 'Indicates if the event webhook is enabled.' }),
    group_resubscribe: z
      .boolean()
      .meta({
        description:
          'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
      }),
    group_unsubscribe: z
      .boolean()
      .meta({
        description:
          'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
      }),
    oauth_client_id: z
      .string()
      .meta({
        description:
          'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_token_url field.',
      })
      .exactOptional(),
    oauth_client_secret: z
      .string()
      .meta({
        description:
          'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
      })
      .exactOptional(),
    oauth_token_url: z
      .string()
      .meta({
        description:
          'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider. When passing data in this field, you must also include the oauth_client_id field.',
      })
      .exactOptional(),
    open: z
      .boolean()
      .meta({
        description:
          'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
      }),
    processed: z
      .boolean()
      .meta({ description: 'Message has been received and is ready to be delivered.' }),
    spam_report: z.boolean().meta({ description: 'Recipient marked a message as spam.' }),
    unsubscribe: z
      .boolean()
      .meta({
        description:
          "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
      }),
    url: z.string().meta({ description: 'The URL that you want the event webhook to POST to.' }),
  })
  .meta({ ref: 'event-webhook-update-oauth-request' })

export type EventWebhookUpdateOauthRequest = z.infer<typeof EventWebhookUpdateOauthRequestSchema>

export const FromEmailObjectSchema = z
  .object({
    email: z
      .email()
      .meta({
        description:
          "The 'From' email address used to deliver the message. This address should be a verified sender in your Twilio SendGrid account.",
      }),
    name: z
      .string()
      .meta({ description: 'A name or title associated with the sending email address.' })
      .exactOptional(),
  })
  .meta({ examples: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }] })
  .meta({ ref: 'from_email_object' })

export type FromEmailObject = z.infer<typeof FromEmailObjectSchema>

export const SegmentSummarySchema = z
  .object({
    contacts_count: z.int(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO8601 of created timestamp\n' }),
    id: z.uuid().length(36),
    name: z.string().min(1).max(100).exactOptional(),
    next_sample_update: z
      .string()
      .meta({
        description:
          'ISO8601 string that is equal to `sample_updated_at` plus an internally calculated offset that depends on how often contacts enter or exit segments as the scheduled pipeline updates the samples.',
      })
      .exactOptional(),
    parent_list_id: z
      .uuid()
      .length(36)
      .meta({
        description:
          'The id of the list if this segment is a child of a list.  This implies the query `AND CONTAINS(list_ids, ${parent_list_id})`',
      })
      .exactOptional(),
    sample_updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO8601 timestamp the sample was last updated' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO8601 timestamp the object was last updated' }),
  })
  .meta({ ref: 'segment_summary' })

export type SegmentSummary = z.infer<typeof SegmentSummarySchema>

export const SegmentWriteV2Schema = z
  .object({
    name: z.string().min(1).max(100).meta({ description: 'Name of the segment.' }),
    parent_list_ids: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
      })
      .exactOptional(),
    query_dsl: z
      .string()
      .meta({
        description: 'SQL query which will filter contacts based on the conditions provided',
      }),
  })
  .meta({ ref: 'segment_write_v2' })

export type SegmentWriteV2 = z.infer<typeof SegmentWriteV2Schema>

export const FullSegmentSchema = z
  .intersection(
    z.intersection(
      SegmentSummarySchema,
      z.object({
        contacts_sample: z.array(ContactResponseSchema),
        query_json: z
          .object({})
          .meta({ description: 'AST representation of the query DSL' })
          .exactOptional(),
      }),
    ),
    SegmentWriteV2Schema,
  )
  .meta({
    examples: [
      {
        contacts_count: 9266921,
        contacts_sample: [
          {
            address_line_1: 'sunt aliqua',
            address_line_2: 'sit proident Lorem veniam labore',
            alternate_emails: [
              'yKDUP11FDch@QoU.vwy',
              'ZNSN5@czAMqPi.at',
              '7wr51kFVVKlcBSH@DWxOueOZepetzBrku.qosk',
              'iib-ObtO7Fxz5@vLJPRIFKPOqJGCEqcIDab.ypn',
            ],
            city: 'ȎţȸÛ\tč\u000bCŁ',
            contact_id: 'c1183ada-b784-49ac-9b1f-50e73578a6dc',
            country: 'do reprehenderit qui',
            custom_fields: {
              custom_field_name1: 'esse',
              custom_field_name2: 'in consectetur ut aliqua sint',
            },
            first_name: 'est',
            last_name: 'eiusmod in laboris velit cupidatat',
            postal_code: 30296612,
            primary_email: 'ft88@d.izxx',
            state_province_region: 'ut proident',
          },
        ],
        created_at: '2085-08-08T21:07:05.692Z',
        id: '58567a46-305e-48d1-b4f8-a006c906920e',
        name: 'culpa',
        next_sample_update: '',
        parent_list_id: '2357714d-3d82-4c80-826c-b44a4147f81c',
        query_dsl: 'cillum eiusmod',
        sample_updated_at: '3407-09-25T04:25:02.140Z',
        updated_at: '4431-05-07T22:23:22.352Z',
      },
    ],
  })
  .meta({ ref: 'full-segment' })

export type FullSegment = z.infer<typeof FullSegmentSchema>

export const GlobalEmptyRequestSchema = z.any().nullable().meta({ ref: 'global_empty_request' })

export type GlobalEmptyRequest = z.infer<typeof GlobalEmptyRequestSchema>

export const GlobalErrorResponseSchemaSchema = z
  .object({
    errors: z
      .array(
        z.object({
          field: z
            .string()
            .nullable()
            .meta({ description: 'the field that generated the error' })
            .exactOptional(),
          help: z
            .object({})
            .meta({ description: 'helper text or docs for troubleshooting' })
            .exactOptional(),
          message: z.string().meta({ description: 'the error message' }),
        }),
      )
      .exactOptional(),
    id: z.string().exactOptional(),
  })
  .meta({ examples: [{ errors: [{ field: 'field_name', message: 'error message' }] }] })
  .meta({ ref: 'global_error_response_schema' })

export type GlobalErrorResponseSchema = z.infer<typeof GlobalErrorResponseSchemaSchema>

export const GlobalIdSchema = z.int().meta({ ref: 'global_id' })

export type GlobalId = z.infer<typeof GlobalIdSchema>

export const GoogleAnalyticsSettingsSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Indicates if Google Analytics is enabled.' })
      .exactOptional(),
    utm_campaign: z.string().meta({ description: 'The name of the campaign.' }).exactOptional(),
    utm_content: z.string().meta({ description: 'Used to differentiate ads' }).exactOptional(),
    utm_medium: z
      .string()
      .meta({ description: 'Name of the marketing medium (e.g. "Email").' })
      .exactOptional(),
    utm_source: z.string().meta({ description: 'Name of the referrer source. ' }).exactOptional(),
    utm_term: z.string().meta({ description: 'Any paid keywords.' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        enabled: true,
        utm_campaign: 'website',
        utm_content: '',
        utm_medium: 'email',
        utm_source: 'sendgrid.com',
        utm_term: '',
      },
    ],
  })
  .meta({ ref: 'google_analytics_settings' })

export type GoogleAnalyticsSettings = z.infer<typeof GoogleAnalyticsSettingsSchema>

export const InvalidEmailSchema = z
  .object({
    created: z
      .int()
      .meta({
        description:
          'A Unix timestamp indicating when the email address was added to the invalid emails list.',
      })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'The email address that was marked as invalid.' })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: 'The reason that the email address was marked as invalid.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        created: 1620141015,
        email: 'invalid@example.com',
        reason: 'Mail domain mentioned in email address is unknown',
      },
    ],
  })
  .meta({ ref: 'invalid-email' })

export type InvalidEmail = z.infer<typeof InvalidEmailSchema>

export const IpAccessResponseSchema = z
  .object({
    result: z
      .array(
        z.object({
          created_at: z
            .int()
            .meta({
              description: 'A Unix timestamp indicating when the IP was added to the allow list.',
            })
            .exactOptional(),
          id: z.int().meta({ description: 'The ID of the allowed IP.' }).exactOptional(),
          ip: z.string().meta({ description: 'The allowed IP.' }).exactOptional(),
          updated_at: z
            .int()
            .meta({
              description:
                'A Unix timestamp indicating when the IPs allow status was most recently updated.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'An array listing all of your allowed IPs.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        result: [
          { created_at: 1441824715, id: 1, ip: '192.168.1.1/32', updated_at: 1441824715 },
          { created_at: 1441824715, id: 2, ip: '192.0.0.0/8', updated_at: 1441824715 },
          { created_at: 1441824715, id: 3, ip: '192.168.1.3/32', updated_at: 1441824715 },
        ],
      },
    ],
  })
  .meta({ ref: 'ip-access-response' })

export type IpAccessResponse = z.infer<typeof IpAccessResponseSchema>

export const IpPoolSchema = z
  .object({ name: z.string().max(64).meta({ description: 'The name of the IP pool.' }) })
  .meta({ ref: 'ip_pool' })

export type IpPool = z.infer<typeof IpPoolSchema>

export const IpPoolResponseSchema = z
  .object({ name: z.string().meta({ description: 'The name of the IP pool.' }).exactOptional() })
  .meta({ examples: [{ name: 'sunt sint enim' }] })
  .meta({ ref: 'ip_pool_response' })

export type IpPoolResponse = z.infer<typeof IpPoolResponseSchema>

export const IpWarmupResponseSchema = z
  .array(
    z.object({
      ip: z.string().meta({ description: 'The IP address.' }),
      start_date: z
        .int()
        .meta({
          description: 'A Unix timestamp indicating when the IP address entered warmup mode.',
        }),
    }),
  )
  .meta({ examples: [[{ ip: '0.0.0.0', start_date: 1409616000 }]] })
  .meta({ ref: 'ip_warmup_response' })

export type IpWarmupResponse = z.infer<typeof IpWarmupResponseSchema>

export const LinkSchema = z
  .object({ href: z.string().exactOptional(), rel: z.string().exactOptional() })
  .meta({ ref: 'link' })

export type Link = z.infer<typeof LinkSchema>

export const LinkBranding200ResponseSchema = z
  .object({
    default: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'Indicates if this is the default link branding.' }),
    dns: z
      .object({
        domain_cname: z
          .object({
            data: z.string().meta({ description: 'The domain that the DNS record points to.' }),
            host: z
              .string()
              .meta({
                description:
                  'The domain that this link branding will use for the links in your email.',
              }),
            type: z
              .enum(['cname', 'txt', 'mx'])
              .meta({ description: 'The type of DNS record that was generated.' }),
            valid: z
              .union([z.literal(true), z.literal(false)])
              .meta({ description: 'Indicates if the DNS record is valid.' }),
          })
          .meta({
            description: 'The DNS record generated to point to your link branding subdomain.',
          }),
        owner_cname: z
          .object({
            data: z.string().meta({ description: 'The domain that the DNS record points to.' }),
            host: z
              .string()
              .meta({
                description:
                  'Used to verify the link branding. The subdomain of this domain is the ID of the user who created the link branding.',
              }),
            type: z
              .enum(['cname', 'txt', 'mx'])
              .meta({ description: 'The type of DNS record generated.' })
              .exactOptional(),
            valid: z
              .union([z.literal(true), z.literal(false)])
              .meta({ description: 'Indicates if the DNS record is valid.' }),
          })
          .meta({
            description: 'The DNS record generated to verify who created the link branding.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The DNS records generated for this link branding.' }),
    domain: z.string().meta({ description: 'The root domain of the branded link.' }),
    id: z.int().meta({ description: 'The ID of the branded link.' }),
    legacy: z
      .union([z.literal(true), z.literal(false)])
      .meta({
        description:
          "Indicates if this link branding was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create new link branding if you need to update it.",
      }),
    subdomain: z
      .string()
      .meta({
        description:
          'The subdomain used to generate the DNS records for this link branding. This subdomain must be different from the subdomain used for your authenticated domain.',
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({ description: 'The ID of the user that this link branding is associated with.' }),
    username: z
      .string()
      .meta({
        description: 'The username of the account that this link branding is associated with.',
      }),
    valid: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'Indicates if this link branding is valid.' }),
  })
  .meta({ ref: 'link_branding_200_response' })

export type LinkBranding200Response = z.infer<typeof LinkBranding200ResponseSchema>

export const ListSchema = z
  .object({
    _metadata: SelfmetadataSchema.exactOptional(),
    contact_count: z
      .int()
      .meta({ description: 'The number of contacts currently stored on the list.' })
      .exactOptional(),
    id: z
      .string()
      .length(36)
      .meta({ description: 'The generated ID for your list.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name you gave your list.' }).exactOptional(),
  })
  .meta({ ref: 'list' })

export type List = z.infer<typeof ListSchema>

export const MailBatchIdSchema = z
  .object({ batch_id: z.string().regex(/^[a-zA-Z0-9\-\_]/) })
  .meta({ examples: [{ batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi' }] })
  .meta({ ref: 'mail_batch_id' })

export type MailBatchId = z.infer<typeof MailBatchIdSchema>

export const MailSettingsAddressWhitelabelSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Indicates if you have an email address whitelist enabled. ' })
      .exactOptional(),
    list: z
      .array(z.string())
      .meta({ description: 'All email addresses that are currently on the whitelist.' })
      .exactOptional(),
  })
  .meta({ examples: [{ enabled: true, list: ['email1@example.com', 'example.com'] }] })
  .meta({ ref: 'mail_settings_address_whitelabel' })

export type MailSettingsAddressWhitelabel = z.infer<typeof MailSettingsAddressWhitelabelSchema>

export const MailSettingsBouncePurgeSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Indicates if the bounce purge mail setting is enabled.' })
      .exactOptional(),
    hard_bounces: z
      .int()
      .nullable()
      .meta({
        description:
          'The number of days after which SendGrid will purge all contacts from your hard bounces suppression lists.',
      })
      .exactOptional(),
    soft_bounces: z
      .int()
      .nullable()
      .meta({
        description:
          'The number of days after which SendGrid will purge all contacts from your soft bounces suppression lists.',
      })
      .exactOptional(),
  })
  .meta({ examples: [{ enabled: false, hard_bounces: null, soft_bounces: 1234 }] })
  .meta({ ref: 'mail_settings_bounce_purge' })

export type MailSettingsBouncePurge = z.infer<typeof MailSettingsBouncePurgeSchema>

export const MailSettingsFooterSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Indicates if the Footer mail setting is currently enabled.' })
      .exactOptional(),
    html_content: z
      .string()
      .meta({ description: 'The custom HTML content of your email footer.' })
      .exactOptional(),
    plain_content: z
      .string()
      .meta({ description: 'The plain text content of your email footer.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        enabled: true,
        html_content: 'Example HTML content',
        plain_content: 'Example plain content',
      },
    ],
  })
  .meta({ ref: 'mail_settings_footer' })

export type MailSettingsFooter = z.infer<typeof MailSettingsFooterSchema>

export const MailSettingsForwardBounceSchema = z
  .object({
    email: z
      .string()
      .nullable()
      .meta({
        description: 'The email address that you would like your bounce reports forwarded to.',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Indicates if the bounce forwarding mail setting is enabled.' })
      .exactOptional(),
  })
  .meta({ examples: [{ email: null, enabled: false }] })
  .meta({ ref: 'mail_settings_forward_bounce' })

export type MailSettingsForwardBounce = z.infer<typeof MailSettingsForwardBounceSchema>

export const MailSettingsForwardSpamSchema = z
  .object({
    email: z
      .string()
      .meta({
        description: 'The email address where you would like the spam reports to be forwarded.',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Indicates if the Forward Spam setting is enabled.' })
      .exactOptional(),
  })
  .meta({ examples: [{ email: '', enabled: true }] })
  .meta({ ref: 'mail_settings_forward_spam' })

export type MailSettingsForwardSpam = z.infer<typeof MailSettingsForwardSpamSchema>

export const MailSettingsPatchSchema = z
  .object({
    email: z.string().meta({ description: 'The email address of the recipient.' }).exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Indicates if the mail setting is enabled.' })
      .exactOptional(),
  })
  .meta({ examples: [{ email: 'email@example.com', enabled: true }] })
  .meta({ ref: 'mail_settings_patch' })

export type MailSettingsPatch = z.infer<typeof MailSettingsPatchSchema>

export const MailSettingsTemplateSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Indicates if the legacy email template setting is enabled.' })
      .exactOptional(),
    html_content: z
      .string()
      .meta({
        description: 'The HTML content that you want to use for your legacy email template.',
      })
      .exactOptional(),
  })
  .meta({ examples: [{ enabled: false, html_content: '<p><% body %>Example</p>\n' }] })
  .meta({ ref: 'mail_settings_template' })

export type MailSettingsTemplate = z.infer<typeof MailSettingsTemplateSchema>

export const MakoEventSchema = z
  .object({
    attempt_num: z
      .int()
      .min(1)
      .max(10)
      .meta({
        description:
          'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
      })
      .exactOptional(),
    bounce_type: z
      .enum(['bounced', 'blocked', 'expired'])
      .meta({ description: 'Use to distinguish between types of bounces' }),
    event_name: z
      .enum([
        'bounced',
        'opened',
        'clicked',
        'processed',
        'dropped',
        'delivered',
        'deferred',
        'spam_report',
        'unsubscribe',
        'group_unsubscribe',
        'group_resubscribe',
      ])
      .meta({ description: 'Name of event' }),
    http_user_agent: z
      .string()
      .meta({ description: 'Client recipient used to click or open message' }),
    mx_server: z.string().meta({ description: 'For example mx.gmail.com' }),
    processed: z.string().meta({ description: 'Date of when event occurred' }),
    reason: z
      .string()
      .max(1024)
      .meta({
        description:
          'Explanation of what caused "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred',
      })
      .exactOptional(),
    url: z
      .string()
      .regex(/^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/)
      .meta({ description: 'Used with "clicked" event to indicate which url the user clicked.' }),
  })
  .meta({
    examples: [
      {
        bounce_type: 'blocked',
        event_name: 'bounced',
        http_user_agent: 'in tempor ex dolore est',
        mx_server: 'quis proident',
        processed: '2017-10-13T18:56:21Z',
        reason: 'some reason',
        url: 'http://3LX,MU}N=B8\'d,K}>bEma{l~!ad%peIF}y>qHfLPWQ$l9b\\!6.1H?$Z9H"il-_gZD>/JPYsGqH4x4_3v090TCtnFalXGFiAdooDxgrDAYNXShUywSxwYr8gKeyc/4sal4VJ3IxEWsG74V5MYQ0mz27jhy7n5DHsUtApQ6zXHS13uO5vYBlJHpJRfuT6/F5nIpkHre2w3eTtN7M6pg9V5stjnnsavKkzQxyTv15CMSDLFwR_BTZwofhWpyBU7B9ypYL79vT97N3LDZyoaM/fNsOLPIqfGBer_Mx9_StergbQYANyOmOSjR6pZof01ky/ZcNDhpu3CkSl4MTtQ3NMCX780pOKQ5SYIPigyvz9IC9WtrCNcOkTxdOPdY0_4MJU4EuTTPmGvO/14KaJCDjIjgrbIqpzuUEL5mET0t2VeVlwvtnOnlHaBE8sic20ze2E0Xt3ETqXyzVJRjLDKh/LWkW8OVp_xkLBCCW7LQngRukKcOiWjMXeCEhYI9HoZ0RsMEWZC8KzRaHc4OI0uXPD4M9pav1LGrI/_0t_RnBnfnqGKsBJr0kdQi/Y6QN_aeawIqX5hDNIU3MF/wWKVWLS0ZFbDfK6KVv5oAid83EpwKoazAMA8MTfEXvHQLO7k7XYWX1Il3eGXL6/wCA96I1SOabzJkZHo2HsFpIC/VBk52Lnpp0xtDH/OCdlQ5e4PpxXQeklp70LPOndr7QKSYEQNUc48n36ixvTjhgpgO8wHsFFYqGcuBMHg9oaCARppQomiQDWYuVPVDynJHdsM1_gWl4/NSs8Y9PL7DrQXOu0UiFRRE0TUsvgqyUgJzlGjUnRziyYeROO75D0K_3aTtbGbCmhaxecos40a1w0PDCNkFp1W/iHwY7922drhsoM6ShwqqwGpAh5HLuU6Q5gqyckeai6YN7HCh9DdHPhhJcatgtMHZDKfQUBVt9ecUlDgiCFF_OnRX/GpzttcsL8E2FoXL9_eAWvSqjodROqx7MZCA/ORdnR/IssPCYP1kTHTIL5mZxv4UGEpyNjUzt4GdSJJTm0nztltWDYX8_Ezl2JvpLVnGVTJxobb4yQIJhe3n64khbOFyFLKHWEniIolm/AxpZQYmseWlVqrIz3YXU59XaSbTTrdCHNhvwF1ogXiiggN6TZ2B3QY_mBEtAp/SD0ONPVqEUkTNAFWTgnnlv6ZIMdMbTw5uZwtFRlB7qDvQouml9kujGmRu6k7zZMTOwWowRNtpboLUcL2NzkVgK6N1Zi2vq/Nt4NJvM5_l1dpIIbwJv_CIcZQZOqPtRWULa2iVxfmJJQaqgLQPwSHQH1zuRJMhraEsPjqVQRC0pZpSt/24VBDN8y31Ye/y_ekWxMdZCvr978C/WrdcTi29kxjJLyT9BII7BsgT5vLuI2l7ntqRAhAUWMs/h9JR0i8RbX5OfB46q41/TfmSdgi97bCR2HfgflyypXwKhRfKYU2MVpu2Dd90WQUlm7hZV8dSfGusuMj/nPMpRVWcbnvlAdsehJCPbLv6n4qdLSPeoMBo32acAGgu1BwBG8JsBgbH43yYi5X7UdGRWKqm_ZbqaDEKH3ncU/uA8EOJb41VfGho4LUeOi1IeYwVAhFEyO6YbteYZecEubrNFZrWWjZUqhzouzY95TeWU8E4StCXVPKlYPiFiwUSX20kG0lVtDbAy/7u4f4x0cYlFOvI1UN1qoOExmNxnxzQQFeM5exWfW2JrRXq5e0UdAJr4q2o9Y_0WaGfhL/nP6Ei06YajDKr11dK5H0LX/9CGTC37HFZeopyopzP_7fvGFkqIRoGTS48pLaIFz3gwpQNlWXUFCsd/PnRlsqJ3SBQSgp_AQe2cP6iBNy2bJI8lkxwY5YVDDdjxusuCcafdjfs2aUa/4tr_iMnNBnd27GxjQI28_JGJlfbOaajVJOxuPMT4ELpYCfPiFjdSbJyE0/gCwtj0rgDKSLWJnOPJ5TAJ935gCqeIsBhOhfcZX413GdilBZRRYEjCVKfOuWzHZ3GW/8yjyk5e_WMNv5F6xggl07w90DBwpx/Q/iWfncqMuSfoeFeqHQkDL9F5W19j1cGuAcyfIYMAXztHXpgTKh9vZcsLYC7LcgKr4FQj3JjEvtnDG2PjcMjGF/MnbCRCz22Ho410_vE9M1Hpq0wdk_i5DbZKNoSwlPgey9URkpuX146TcDdsx_VWDenCepY5HwMr9CPOY9hzUs/c5AWeUMXk/gvsI81Jkv5rHpEnNBUZXYzfqkwQfffhmrc/StLCtzRRlja8dpsEWdkzoKR9Kdxq1qAs5f0sdrGjVRLTT_s1Q2P59zhA/QmS4bubi64cYot3gSIgdNnkjA2GjCp1ETVa548_U9B6boTKDVmaKJlVIDvqL84RC3WI7Er/8opi2lZ48W83Ur47BRh38oOnI0agrCyZz8bp1w_gfVRlSO8PS0i/l_/qxq5xpLbhPkdxVoyZVsNAZchfnmkIHyIk5IK6EUDXdMR21y6OvKW50ZbooAtk9ymynBj4dAYMsd25RV7FE1I1vRTsiDw52/.E5WC0Ymo2zn.qelSbhzr-4laArYiWP.dwJB6qm_6rs0Rm5UXYaYtUNbh76_jJp_X1xQUCDSgbr2KOkDU0"Q/-4dV"Yk3QGg[(O86=Pf"e17K4\'r{)kicofHSXcMmP@>VF^`~4j4F*L/1]tD+Lw!WI!@]*OZm6C`M$u96}*O<U;_cZ84k.|nIqpAaeiroItOenDBL',
      },
    ],
  })
  .meta({ ref: 'mako_event' })

export type MakoEvent = z.infer<typeof MakoEventSchema>

export const MessageSchema = z
  .object({
    api_key_id: z
      .string()
      .regex(/^[A-Za-z0-9]+/)
      .min(3)
      .max(50),
    asm_group_id: z.int().min(1),
    categories: z
      .array(z.string())
      .meta({ description: 'Categories users associated to the message' }),
    events: z
      .array(
        z
          .object({
            attempt_num: z
              .int()
              .min(1)
              .max(10)
              .meta({
                description:
                  'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
              })
              .exactOptional(),
            bounce_type: z
              .enum(['bounced', 'blocked', 'expired'])
              .meta({ description: 'Use to distinguish between types of bounces' }),
            event_name: z
              .enum([
                'bounced',
                'opened',
                'clicked',
                'processed',
                'dropped',
                'delivered',
                'deferred',
                'spam_report',
                'unsubscribe',
                'group_unsubscribe',
                'group_resubscribe',
              ])
              .meta({ description: 'Name of event' }),
            http_user_agent: z
              .string()
              .meta({ description: 'Client recipient used to click or open message' }),
            mx_server: z.string().meta({ description: 'For example mx.gmail.com' }),
            processed: z.string().meta({ description: 'Date of when event occurred' }),
            reason: z
              .string()
              .max(1024)
              .meta({
                description:
                  'Explanation of what caused "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred',
              })
              .exactOptional(),
            url: z
              .string()
              .regex(
                /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
              )
              .meta({
                description: 'Used with "clicked" event to indicate which url the user clicked.',
              }),
          })
          .meta({
            examples: [
              {
                bounce_type: 'blocked',
                event_name: 'bounced',
                http_user_agent: 'in tempor ex dolore est',
                mx_server: 'quis proident',
                processed: '2017-10-13T18:56:21Z',
                reason: 'some reason',
                url: 'http://3LX,MU}N=B8\'d,K}>bEma{l~!ad%peIF}y>qHfLPWQ$l9b\\!6.1H?$Z9H"il-_gZD>/JPYsGqH4x4_3v090TCtnFalXGFiAdooDxgrDAYNXShUywSxwYr8gKeyc/4sal4VJ3IxEWsG74V5MYQ0mz27jhy7n5DHsUtApQ6zXHS13uO5vYBlJHpJRfuT6/F5nIpkHre2w3eTtN7M6pg9V5stjnnsavKkzQxyTv15CMSDLFwR_BTZwofhWpyBU7B9ypYL79vT97N3LDZyoaM/fNsOLPIqfGBer_Mx9_StergbQYANyOmOSjR6pZof01ky/ZcNDhpu3CkSl4MTtQ3NMCX780pOKQ5SYIPigyvz9IC9WtrCNcOkTxdOPdY0_4MJU4EuTTPmGvO/14KaJCDjIjgrbIqpzuUEL5mET0t2VeVlwvtnOnlHaBE8sic20ze2E0Xt3ETqXyzVJRjLDKh/LWkW8OVp_xkLBCCW7LQngRukKcOiWjMXeCEhYI9HoZ0RsMEWZC8KzRaHc4OI0uXPD4M9pav1LGrI/_0t_RnBnfnqGKsBJr0kdQi/Y6QN_aeawIqX5hDNIU3MF/wWKVWLS0ZFbDfK6KVv5oAid83EpwKoazAMA8MTfEXvHQLO7k7XYWX1Il3eGXL6/wCA96I1SOabzJkZHo2HsFpIC/VBk52Lnpp0xtDH/OCdlQ5e4PpxXQeklp70LPOndr7QKSYEQNUc48n36ixvTjhgpgO8wHsFFYqGcuBMHg9oaCARppQomiQDWYuVPVDynJHdsM1_gWl4/NSs8Y9PL7DrQXOu0UiFRRE0TUsvgqyUgJzlGjUnRziyYeROO75D0K_3aTtbGbCmhaxecos40a1w0PDCNkFp1W/iHwY7922drhsoM6ShwqqwGpAh5HLuU6Q5gqyckeai6YN7HCh9DdHPhhJcatgtMHZDKfQUBVt9ecUlDgiCFF_OnRX/GpzttcsL8E2FoXL9_eAWvSqjodROqx7MZCA/ORdnR/IssPCYP1kTHTIL5mZxv4UGEpyNjUzt4GdSJJTm0nztltWDYX8_Ezl2JvpLVnGVTJxobb4yQIJhe3n64khbOFyFLKHWEniIolm/AxpZQYmseWlVqrIz3YXU59XaSbTTrdCHNhvwF1ogXiiggN6TZ2B3QY_mBEtAp/SD0ONPVqEUkTNAFWTgnnlv6ZIMdMbTw5uZwtFRlB7qDvQouml9kujGmRu6k7zZMTOwWowRNtpboLUcL2NzkVgK6N1Zi2vq/Nt4NJvM5_l1dpIIbwJv_CIcZQZOqPtRWULa2iVxfmJJQaqgLQPwSHQH1zuRJMhraEsPjqVQRC0pZpSt/24VBDN8y31Ye/y_ekWxMdZCvr978C/WrdcTi29kxjJLyT9BII7BsgT5vLuI2l7ntqRAhAUWMs/h9JR0i8RbX5OfB46q41/TfmSdgi97bCR2HfgflyypXwKhRfKYU2MVpu2Dd90WQUlm7hZV8dSfGusuMj/nPMpRVWcbnvlAdsehJCPbLv6n4qdLSPeoMBo32acAGgu1BwBG8JsBgbH43yYi5X7UdGRWKqm_ZbqaDEKH3ncU/uA8EOJb41VfGho4LUeOi1IeYwVAhFEyO6YbteYZecEubrNFZrWWjZUqhzouzY95TeWU8E4StCXVPKlYPiFiwUSX20kG0lVtDbAy/7u4f4x0cYlFOvI1UN1qoOExmNxnxzQQFeM5exWfW2JrRXq5e0UdAJr4q2o9Y_0WaGfhL/nP6Ei06YajDKr11dK5H0LX/9CGTC37HFZeopyopzP_7fvGFkqIRoGTS48pLaIFz3gwpQNlWXUFCsd/PnRlsqJ3SBQSgp_AQe2cP6iBNy2bJI8lkxwY5YVDDdjxusuCcafdjfs2aUa/4tr_iMnNBnd27GxjQI28_JGJlfbOaajVJOxuPMT4ELpYCfPiFjdSbJyE0/gCwtj0rgDKSLWJnOPJ5TAJ935gCqeIsBhOhfcZX413GdilBZRRYEjCVKfOuWzHZ3GW/8yjyk5e_WMNv5F6xggl07w90DBwpx/Q/iWfncqMuSfoeFeqHQkDL9F5W19j1cGuAcyfIYMAXztHXpgTKh9vZcsLYC7LcgKr4FQj3JjEvtnDG2PjcMjGF/MnbCRCz22Ho410_vE9M1Hpq0wdk_i5DbZKNoSwlPgey9URkpuX146TcDdsx_VWDenCepY5HwMr9CPOY9hzUs/c5AWeUMXk/gvsI81Jkv5rHpEnNBUZXYzfqkwQfffhmrc/StLCtzRRlja8dpsEWdkzoKR9Kdxq1qAs5f0sdrGjVRLTT_s1Q2P59zhA/QmS4bubi64cYot3gSIgdNnkjA2GjCp1ETVa548_U9B6boTKDVmaKJlVIDvqL84RC3WI7Er/8opi2lZ48W83Ur47BRh38oOnI0agrCyZz8bp1w_gfVRlSO8PS0i/l_/qxq5xpLbhPkdxVoyZVsNAZchfnmkIHyIk5IK6EUDXdMR21y6OvKW50ZbooAtk9ymynBj4dAYMsd25RV7FE1I1vRTsiDw52/.E5WC0Ymo2zn.qelSbhzr-4laArYiWP.dwJB6qm_6rs0Rm5UXYaYtUNbh76_jJp_X1xQUCDSgbr2KOkDU0"Q/-4dV"Yk3QGg[(O86=Pf"e17K4\'r{)kicofHSXcMmP@>VF^`~4j4F*L/1]tD+Lw!WI!@]*OZm6C`M$u96}*O<U;_cZ84k.|nIqpAaeiroItOenDBL',
              },
            ],
          }),
      )
      .meta({ description: 'List of events related to email message' }),
    from_email: z.string().regex(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/),
    msg_id: z
      .string()
      .regex(/^[A-Za-z0-9]+/)
      .min(5)
      .max(50),
    originating_ip: z
      .ipv4()
      .meta({ description: 'This is the IP of the user who sent the message.' }),
    outbound_ip: z
      .ipv4()
      .meta({
        description: 'IP used to send to the remote MTA. Used by UI to display IP in detailed view',
      }),
    outbound_ip_type: z
      .enum(['dedicated', 'shared'])
      .meta({ description: 'Whether or not the outbound IP is dedicated vs shared' }),
    status: z
      .enum(['processed', 'not delivered', 'delivered'])
      .meta({ description: 'Quick summary of the status of a message' }),
    subject: z.string().min(3).max(255),
    teammate: z
      .string()
      .regex(/^$|^[A-Za-z0-9]+/)
      .min(0)
      .max(64)
      .meta({ description: "Teammate's username" }),
    template_id: z.uuid(),
    to_email: z.string().regex(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/),
    unique_args: z
      .string()
      .default('Null')
      .meta({ description: 'JSON hash of arbitrary key-value pairs' }),
  })
  .meta({
    examples: [
      {
        api_key_id: 'sdfsdfsdf123',
        asm_group_id: 11376349,
        categories: ['hi', 'bye'],
        events: [
          { event_name: 'bounced', processed: 1492453589, server_response: 'some error message' },
        ],
        from_email: 'test@test.com',
        msg_id: 'in aliquip id aliqua',
        originating_ip: '2.3.4.5',
        outbound_ip: '1.2.3.4',
        outbound_ip_type: 'dedicated',
        status: 'not delivered',
        subject: 'est incididunt adipisicing pariatur',
        teammate: '',
        template_id: '123e4567-e89b-12d3-a456-426655440000',
        to_email: 'send@test.com',
        unique_args: "{'key': 'value'}",
      },
    ],
  })
  .meta({ ref: 'message' })

export type Message = z.infer<typeof MessageSchema>

export const MonitorSchema = z
  .object({
    email: z
      .email()
      .meta({
        description: 'The email address to which Sendgrid should send emails for monitoring.',
      }),
    frequency: z
      .number()
      .meta({
        description:
          'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
      }),
  })
  .meta({ examples: [{ email: 'example@example.com', frequency: 50000 }] })
  .meta({ ref: 'monitor' })

export type Monitor = z.infer<typeof MonitorSchema>

export const ParseSettingSchema = z
  .object({
    hostname: z
      .string()
      .meta({
        description:
          'A specific and unique domain or subdomain that you have created to use exclusively to parse your incoming email. For example, `parse.yourdomain.com`.',
      })
      .exactOptional(),
    send_raw: z
      .boolean()
      .meta({
        description:
          'Indicates if you would like SendGrid to post the original MIME-type content of your parsed email. When this parameter is set to `true`, SendGrid will send a JSON payload of the content of your email.',
      })
      .exactOptional(),
    spam_check: z
      .boolean()
      .meta({
        description:
          'Indicates if you would like SendGrid to check the content parsed from your emails for spam before POSTing them to your domain.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The public URL where you would like SendGrid to POST the data parsed from your email. Any emails sent with the given hostname provided (whose MX records have been updated to point to SendGrid) will be parsed and POSTed to this URL.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        hostname: 'myhostname.com',
        send_raw: true,
        spam_check: false,
        url: 'http://email.myhostname.com',
      },
    ],
  })
  .meta({ ref: 'parse-setting' })

export type ParseSetting = z.infer<typeof ParseSettingSchema>

export const PartnerSettingsNewRelicSchema = z
  .object({
    enable_subuser_statistics: z
      .boolean()
      .meta({
        description:
          'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
      })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'Indicates if this setting is enabled. ' }),
    license_key: z
      .string()
      .meta({ description: 'The license key provided with your New Relic account.' }),
  })
  .meta({ ref: 'partner_settings_new_relic' })

export type PartnerSettingsNewRelic = z.infer<typeof PartnerSettingsNewRelicSchema>

export const ReplyToEmailObjectSchema = z
  .object({
    email: z
      .email()
      .meta({ description: 'The email address where any replies or bounces will be returned.' }),
    name: z
      .string()
      .meta({ description: 'A name or title associated with the `reply_to` email address.' })
      .exactOptional(),
  })
  .meta({ examples: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }] })
  .meta({ ref: 'reply_to_email_object' })

export type ReplyToEmailObject = z.infer<typeof ReplyToEmailObjectSchema>

export const ReservedFieldDefinitionsResponseSchema = z
  .array(
    z.object({
      field_type: z.enum(['Text', 'Number', 'Date']).exactOptional(),
      name: z.string().min(1).max(100).exactOptional(),
      read_only: z
        .boolean()
        .default(false)
        .meta({
          description:
            'When `true` this means API consumers are unable to set the value of this field on contacts.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    examples: [[{ field_type: 'Text', id: '_rf20_T', name: 'automation_id', read_only: true }]],
  })
  .meta({ ref: 'reserved_field_definitions_response' })

export type ReservedFieldDefinitionsResponse = z.infer<
  typeof ReservedFieldDefinitionsResponseSchema
>

export const ReverseDnsSchema = z
  .object({
    a_record: z.object({
      data: z.string().meta({ description: 'The IP address being set up with Reverse DNS.' }),
      host: z
        .string()
        .meta({ description: 'This is the web address that will be mapped to the IP address.' }),
      type: z.string().meta({ description: 'The type of DNS record.' }),
      valid: z.boolean().meta({ description: 'Indicates if the a_record is valid.' }),
    }),
    domain: z.string().meta({ description: 'The root, or sending, domain.' }),
    id: z.int().meta({ description: 'The ID of the Reverse DNS.' }),
    ip: z.string().meta({ description: 'The IP address that this Reverse DNS was created for.' }),
    last_validation_attempt_at: z
      .int()
      .meta({
        description: 'A Unix epoch timestamp representing the last time of a validation attempt.',
      })
      .exactOptional(),
    legacy: z
      .boolean()
      .meta({
        description:
          "Indicates if this Reverse DNS was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new Reverse DNS if you need to update it.",
      }),
    rdns: z
      .string()
      .meta({
        description:
          'The reverse DNS record for the IP address. This points to the Reverse DNS subdomain.',
      }),
    subdomain: z
      .string()
      .meta({
        description:
          'The subdomain created for this reverse DNS. This is where the rDNS record points.',
      })
      .exactOptional(),
    users: z
      .array(
        z.object({
          user_id: z
            .int()
            .meta({ description: 'The ID of a user who can send mail from the IP address.' }),
          username: z
            .string()
            .meta({ description: 'The username of a user who can send mail from the IP address.' }),
        }),
      )
      .meta({ description: 'The users who are able to send mail from the IP address.' }),
    valid: z.boolean().meta({ description: 'Indicates if this is a valid Reverse DNS.' }),
  })
  .meta({
    examples: [
      {
        a_record: { data: '192.168.1.1', host: 'o1.email.example.com', type: 'a', valid: true },
        domain: 'example.com',
        id: 1,
        ip: '192.168.1.1',
        legacy: false,
        rdns: 'o1.email.example.com',
        subdomain: 'email',
        users: [
          { user_id: 7, username: 'john@example.com' },
          { user_id: 8, username: 'jane@example.com' },
        ],
        valid: true,
      },
    ],
  })
  .meta({ ref: 'reverse_dns' })

export type ReverseDns = z.infer<typeof ReverseDnsSchema>

export const SegmentQueryJsonSchema = z
  .object({
    contacts: z
      .object({
        l: z
          .object({
            l: z
              .object({
                l: z
                  .object({ t: z.string().exactOptional(), v: z.string().exactOptional() })
                  .exactOptional(),
                op: z.string().exactOptional(),
                r: z
                  .object({ t: z.string().exactOptional(), v: z.string().exactOptional() })
                  .exactOptional(),
              })
              .exactOptional(),
            op: z.string().exactOptional(),
            r: z
              .object({
                l: z
                  .object({
                    args: z
                      .array(
                        z.object({ t: z.string().exactOptional(), v: z.string().exactOptional() }),
                      )
                      .exactOptional(),
                    t: z.string().exactOptional(),
                    v: z.string().exactOptional(),
                  })
                  .exactOptional(),
                op: z.string().exactOptional(),
                r: z
                  .object({ t: z.string().exactOptional(), v: z.string().exactOptional() })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        op: z.string().exactOptional(),
        r: z
          .object({
            l: z
              .object({ t: z.string().exactOptional(), v: z.string().exactOptional() })
              .exactOptional(),
            op: z.string().exactOptional(),
            r: z
              .object({ t: z.string().exactOptional(), v: z.array(z.string()).exactOptional() })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'segment_query_json' })

export type SegmentQueryJson = z.infer<typeof SegmentQueryJsonSchema>

export const SegmentResponseSchema = z
  .object({
    contacts_count: z
      .int()
      .meta({ description: 'Total number of contacts present in the segment' }),
    contacts_sample: z
      .array(ContactResponseSchema)
      .meta({ description: 'A subset of all contacts that are in this segment' }),
    created_at: z
      .string()
      .meta({ description: 'ISO8601 timestamp of when the object was created' }),
    id: z.uuid().length(36).meta({ description: 'ID assigned to the segment when created.' }),
    name: z.string().min(1).max(100).meta({ description: 'Name of the segment.' }),
    next_sample_update: z
      .string()
      .meta({ description: 'ISO8601 timestamp of when the samples will be next updated' }),
    parent_list_ids: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
      }),
    query_dsl: z
      .string()
      .meta({
        description: 'SQL query which will filter contacts based on the conditions provided',
      }),
    query_version: z
      .string()
      .meta({
        description:
          "If not set, segment contains a Query for use with Segment v1 APIs. If set to '2', segment contains a SQL query for use in v2.",
      }),
    sample_updated_at: z
      .string()
      .meta({ description: 'ISO8601 timestamp of when the samples were last updated' }),
    status: SegmentStatusResponseSchema,
    updated_at: z
      .string()
      .meta({ description: 'ISO8601 timestamp of when the object was last updated' }),
  })
  .meta({ ref: 'segment_response' })

export type SegmentResponse = z.infer<typeof SegmentResponseSchema>

export const SegmentSummaryV2Schema = z
  .object({ results: z.array(SegmentSummarySchema).exactOptional() })
  .meta({ description: '' })
  .meta({ ref: 'segment_summary_v2' })

export type SegmentSummaryV2 = z.infer<typeof SegmentSummaryV2Schema>

export const SegmentUpdateSchema = z
  .object({
    name: z.string().min(1).max(100).meta({ description: 'Name of the segment.' }).exactOptional(),
    query_dsl: z
      .string()
      .meta({
        description: 'SQL query which will filter contacts based on the conditions provided',
      })
      .exactOptional(),
  })
  .meta({ ref: 'segment_update' })

export type SegmentUpdate = z.infer<typeof SegmentUpdateSchema>

export const SegmentWriteSchema = z
  .object({
    name: z.string().min(1).max(100),
    query_dsl: z.string().meta({ description: 'Use this field for adding your query string.' }),
  })
  .meta({ ref: 'segment_write' })

export type SegmentWrite = z.infer<typeof SegmentWriteSchema>

export const SenderIdRequestSchema = z
  .object({
    address: z
      .string()
      .meta({ description: 'The physical address of the sender identity.' })
      .exactOptional(),
    address_2: z
      .string()
      .meta({ description: 'Additional sender identity address information.' })
      .exactOptional(),
    city: z.string().meta({ description: 'The city of the sender identity.' }).exactOptional(),
    country: z
      .string()
      .meta({ description: 'The country of the sender identity.' })
      .exactOptional(),
    from: z
      .object({
        email: z
          .string()
          .meta({ description: 'The email address from which your recipient will receive emails.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name appended to the from email field. Typically your name or company name.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    nickname: z
      .string()
      .meta({ description: 'A nickname for the sender identity. Not used for sending.' })
      .exactOptional(),
    reply_to: z
      .object({
        email: z
          .string()
          .meta({ description: 'The email address to which your recipient will reply.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name appended to the reply to email field. Typically your name or company name.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    state: z.string().meta({ description: 'The state of the sender identity.' }).exactOptional(),
    zip: z.string().meta({ description: 'The zipcode of the sender identity.' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        address: '123 Elm St.',
        address_2: 'Apt. 456',
        city: 'Denver',
        country: 'United States',
        from: { email: 'from@example.com', name: 'Example INC' },
        nickname: 'My Sender ID',
        reply_to: { email: 'replyto@example.com', name: 'Example INC' },
        state: 'Colorado',
        zip: '80202',
      },
    ],
  })
  .meta({ ref: 'sender-id-request' })

export type SenderIdRequest = z.infer<typeof SenderIdRequestSchema>

export const SenderIDSchema = z
  .intersection(
    z.intersection(
      SenderIdRequestSchema,
      z.object({
        created_at: z
          .int()
          .meta({ description: 'The time the sender identity was created.' })
          .exactOptional(),
        id: z
          .int()
          .meta({ description: 'The unique identifier of the sender identity.' })
          .exactOptional(),
        locked: z
          .boolean()
          .meta({
            description:
              'True when the sender id is associated to a campaign in the Draft, Scheduled, or In Progress status. You cannot update or delete a locked sender identity.',
          })
          .exactOptional(),
        updated_at: z
          .int()
          .meta({ description: 'The time the sender identity was last updated.' })
          .exactOptional(),
        verified: z
          .boolean()
          .meta({
            description:
              'If the sender identity is verified or not. Only verified sender identities can be used to send email.',
          })
          .exactOptional(),
      }),
    ),
    z
      .looseObject({})
      .refine((val) => ['nickname', 'address', 'city', 'country'].every((key) => key in val)),
  )
  .meta({
    examples: [
      {
        address: '123 Elm St.',
        address_2: 'Apt. 456',
        city: 'Denver',
        country: 'United States',
        created_at: 1449872165,
        from: { email: 'from@example.com', name: 'Example INC' },
        id: 1,
        locked: false,
        nickname: 'My Sender ID',
        reply_to: { email: 'replyto@example.com', name: 'Example INC' },
        state: 'Colorado',
        updated_at: 1449872165,
        verified: true,
        zip: '80202',
      },
    ],
  })
  .meta({ ref: 'senderID' })

export type SenderID = z.infer<typeof SenderIDSchema>

export const SingleContactRequestSchema = z
  .object({
    contact: z
      .object({
        address_line_1: z.string().exactOptional(),
        address_line_2: z.string().exactOptional(),
        alternate_emails: z.string().exactOptional(),
        city: z.string().exactOptional(),
        country: z.string().exactOptional(),
        custom_fields: z
          .object({
            custom_field_name1: z.string().exactOptional(),
            custom_field_name2: z.string().exactOptional(),
          })
          .exactOptional(),
        first_name: z.string().exactOptional(),
        last_name: z.string().exactOptional(),
        postal_code: z.string().exactOptional(),
        primary_email: z.string().exactOptional(),
        state_province_region: z.string().exactOptional(),
      })
      .exactOptional(),
    list_ids: z
      .array(z.uuid())
      .min(0)
      .max(100)
      .meta({ description: "The contact's list IDs." })
      .exactOptional(),
  })
  .meta({ ref: 'single-contact-request' })

export type SingleContactRequest = z.infer<typeof SingleContactRequestSchema>

export const SinglesendRequestSchema = z
  .object({
    categories: z
      .array(z.string())
      .max(10)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The categories to associate with this Single Send.' })
      .exactOptional(),
    email_config: z
      .object({
        custom_unsubscribe_url: z
          .url()
          .nullable()
          .meta({
            description:
              'The URL allowing recipients to unsubscribe — you must provide this or the `suppression_group_id`.',
          })
          .exactOptional(),
        design_id: z
          .string()
          .meta({
            description:
              'A `design_id` can be used in place of `html_content`, `plain_content`, and/or `subject`. You can retrieve a design\'s ID from the ["List Designs" endpoint](https://sendgrid.api-docs.io/v3.0/designs-api/list-designs) or by pulling it from the design\'s detail page URL in the Marketing Campaigns App.',
          })
          .exactOptional(),
        editor: z
          .enum(['code', 'design'])
          .default('code')
          .meta({
            description:
              'The editor — `"design"` or `"code"` — used to modify the Single Send\'s design in the Marketing Campaigns App.',
          })
          .exactOptional(),
        generate_plain_content: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If set to `true`, `plain_content` is always generated from `html_content`. If set to false, `plain_content` is not altered.',
          })
          .exactOptional(),
        html_content: z
          .string()
          .meta({
            description:
              'The HTML content of the Single Send. Do not include this field when using a `design_id`.',
          })
          .exactOptional(),
        ip_pool: z
          .string()
          .nullable()
          .meta({
            description: 'The name of the IP Pool from which the Single Send emails are sent.',
          })
          .exactOptional(),
        plain_content: z
          .string()
          .meta({
            description:
              'The plain text content of the Single Send. Do not include this field when using a `design_id`.',
          })
          .exactOptional(),
        sender_id: z
          .int()
          .nullable()
          .meta({
            description:
              'The ID of the verified Sender. You can retrieve a verified Sender\'s ID from the ["Get Verified Senders" endpoint](https://sendgrid.api-docs.io/v3.0/sender-verification/get-verified-senders) or by pulling it from the Sender\'s detail page URL in the SendGrid App.',
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({
            description:
              'The subject line of the Single Send. Do not include this field when using a `design_id`.',
          })
          .exactOptional(),
        suppression_group_id: z
          .int()
          .nullable()
          .meta({
            description:
              'The ID of the Suppression Group to allow recipients to unsubscribe — you must provide this or the `custom_unsubscribe_url`.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    name: z.string().min(1).max(100).meta({ description: 'The name of the Single Send.' }),
    send_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The ISO 8601 time at which to send the Single Send — this must be set for a future time.',
      })
      .exactOptional(),
    send_to: z
      .object({
        all: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Set to `true` to send to All Contacts. If set to `false`, at least one `list_ids` or `segment_ids` value must be provided before the Single Send is scheduled to be sent to recipients.',
          })
          .exactOptional(),
        list_ids: z
          .array(z.uuid())
          .max(10)
          .meta({ description: 'The recipient List IDs that will receive the Single Send.' })
          .exactOptional(),
        segment_ids: z
          .array(z.uuid())
          .max(10)
          .meta({ description: 'The recipient Segment IDs that will receive the Single Send.' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'singlesend_request' })

export type SinglesendRequest = z.infer<typeof SinglesendRequestSchema>

export const SinglesendResponseSchema = z
  .intersection(
    SinglesendRequestSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'the ISO 8601 time at which the Single Send was created' }),
      id: z.uuid(),
      status: z
        .enum(['draft', 'scheduled', 'triggered'])
        .meta({ description: 'current status of the Single Send' }),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'the ISO 8601 time at which the Single Send was last updated' })
        .exactOptional(),
      warnings: z
        .array(
          z.object({
            field: z.string().exactOptional(),
            message: z.string().exactOptional(),
            warning_id: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .meta({
    examples: [
      {
        categories: ['unique opens'],
        created_at: '2020-05-18T17:28:27.272Z',
        email_config: {
          custom_unsubscribe_url: null,
          editor: 'code',
          generate_plain_content: true,
          html_content: '',
          ip_pool: null,
          plain_content: '',
          sender_id: null,
          subject: '',
          suppression_group_id: null,
        },
        id: '27c21bbf-a12c-440b-b8bf-c526975328ca',
        name: 'Example API Created Single Send',
        send_at: '2020-06-16T00:19:55.106Z',
        send_to: { list_ids: ['f2fe66a1-43f3-4e3a-87b1-c6a600d805f0'] },
        status: 'scheduled',
      },
    ],
  })
  .meta({ ref: 'singlesend_response' })

export type SinglesendResponse = z.infer<typeof SinglesendResponseSchema>

export const SinglesendResponseShortSchema = z
  .object({
    abtest: AbtestSummarySchema,
    categories: z
      .array(z.string())
      .max(10)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'categories to associate with this Single Send' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'the ISO 8601 time at which the Single Send was created' }),
    id: z.uuid(),
    is_abtest: z
      .boolean()
      .meta({ description: "true if the Single Send's AB Test functionality has been toggled on" }),
    name: z.string().min(1).max(100).meta({ description: 'name of the Single Send' }),
    send_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'the ISO 8601 time at which to send the Single Send; must be in future',
      })
      .exactOptional(),
    status: z
      .enum(['draft', 'scheduled', 'triggered'])
      .meta({ description: 'current status of the Single Send' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'the ISO 8601 time at which the Single Send was last updated' }),
  })
  .meta({ ref: 'singlesend_response_short' })

export type SinglesendResponseShort = z.infer<typeof SinglesendResponseShortSchema>

export const SinglesendScheduleSchema = z
  .object({
    send_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
      }),
    status: z.enum(['draft', 'scheduled', 'triggered']).exactOptional(),
  })
  .meta({ ref: 'singlesend_schedule' })

export type SinglesendSchedule = z.infer<typeof SinglesendScheduleSchema>

export const SinglesendSearchSchema = z
  .object({
    categories: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'categories to associate with this Single Send, match any single send that has at least one of the categories',
      })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(100)
      .meta({ description: 'leading and trailing wildcard search on name of the Single Send' })
      .exactOptional(),
    status: z
      .array(z.enum(['draft', 'scheduled', 'triggered']))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'current status of the Single Send' })
      .exactOptional(),
  })
  .meta({ ref: 'singlesend_search' })

export type SinglesendSearch = z.infer<typeof SinglesendSearchSchema>

export const SinglesendWarningSchema = z
  .object({
    warnings: z
      .array(
        z.object({
          field: z.string().exactOptional(),
          message: z.string().exactOptional(),
          warning_id: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'singlesend_warning' })

export type SinglesendWarning = z.infer<typeof SinglesendWarningSchema>

export const SinglesendsLinkStatsResponseSchema = z
  .object({
    _metadata: LinkTrackingMetadataSchema,
    results: z
      .array(
        z.object({
          ab_phase: z
            .enum(['send', 'test', 'all'])
            .meta({
              description:
                'This is the A/B phase of the Single Send stat returned. If the `ab_phase` query parameter was not provided, it will return `"all"`.',
            }),
          ab_variation: z
            .uuid()
            .meta({
              description:
                'This is the A/B variation of the Single Send stat returned. It is set to `"all"` if the `ab_variation` query parameter was not set in the request and `group_by` doesn\'t contain `ab_variation`.',
            }),
          clicks: z
            .int()
            .min(1)
            .meta({ description: 'the number of clicks on this particular link' }),
          url: z
            .url()
            .meta({
              description:
                'This is the URL of the link clicked. If `{{custom_fields}}` are part of the URL, they will be included.',
            }),
          url_location: z
            .int()
            .min(0)
            .meta({
              description:
                'This is the location of the link clicked in each Single Send A/B variation, or in the Single Send itself if there are no variations. Links are numbered from the top down; the topmost link is index `0`.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: "This is the index of the link's location in the email contents." }),
    total_clicks: z.int().exactOptional(),
  })
  .meta({ ref: 'singlesends-link-stats-response' })

export type SinglesendsLinkStatsResponse = z.infer<typeof SinglesendsLinkStatsResponseSchema>

export const SinglesendsResponseSchema = z
  .object({
    _metadata: Metadata2Schema,
    results: z.array(
      z.object({
        ab_phase: z
          .enum(['send', 'test', 'all'])
          .default('all')
          .meta({
            description:
              'This is the A/B phase of the Single Send stat returned. If the `group_by` parameter doesn\'t include `ab_phase` in the request, then the value is "all".',
          }),
        ab_variation: z
          .uuid()
          .default('all')
          .meta({
            description:
              'This is the A/B variation of the Single Send stat returned. If the `group_by` parameter doesn\'t include `ab_variation` in the request, then the value is "all".',
          }),
        aggregation: z
          .string()
          .default('total')
          .meta({
            description:
              'This describes the time unit to which the stat is rolled up. It is based on the `aggregated_by` parameter included in the request. It can be "total" or the date (in YYYY-MM-DD format) the stats are for.',
          })
          .exactOptional(),
        id: z
          .uuid()
          .meta({ description: 'This is the ID of the Single Dend you require stats for.' }),
        stats: MetricsSchema.exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'singlesends-response' })

export type SinglesendsResponse = z.infer<typeof SinglesendsResponseSchema>

export const SpamReportsResponseSchema = z
  .array(
    z.object({
      created: z
        .int()
        .meta({
          description:
            'A Unix timestamp that indicates when the recipient marked your message as spam.',
        }),
      email: z
        .email()
        .meta({
          description: 'The email address of the recipient that marked your message as spam.',
        }),
      ip: z.string().meta({ description: 'The IP address that the message was sent from.' }),
    }),
  )
  .meta({
    examples: [
      [
        { created: 1443651141, email: 'user1@example.com', ip: '10.63.202.100' },
        { created: 1443651154, email: 'user2@example.com', ip: '10.63.202.100' },
      ],
    ],
  })
  .meta({ ref: 'spam-reports-response' })

export type SpamReportsResponse = z.infer<typeof SpamReportsResponseSchema>

export const SsoCertificateBodySchema = z
  .object({
    id: z
      .number()
      .meta({ description: 'A unique ID assigned to the certificate by SendGrid.' })
      .exactOptional(),
    intergration_id: z
      .string()
      .meta({ description: 'An ID that matches a certificate to a specific IdP integration.' })
      .exactOptional(),
    not_after: z
      .number()
      .meta({
        description:
          'A unix timestamp (e.g., 1603915954) that indicates the time after which the certificate is no longer valid.',
      })
      .exactOptional(),
    not_before: z
      .number()
      .meta({
        description:
          'A unix timestamp (e.g., 1603915954) that indicates the time before which the certificate is not valid.',
      })
      .exactOptional(),
    public_certificate: z
      .string()
      .meta({
        description:
          'This certificate is used by Twilio SendGrid to verify that SAML requests are coming from Okta. This is called the X509 certificate in the Twilio SendGrid UI.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        id: 66138975,
        intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
        not_after: 1621289880,
        not_before: 1621289880,
        public_certificate: '<your x509 certificate>',
      },
    ],
  })
  .meta({ ref: 'sso-certificate-body' })

export type SsoCertificateBody = z.infer<typeof SsoCertificateBodySchema>

export const SsoErrorResponseSchema = z
  .array(
    z.object({
      error_id: z.string().exactOptional(),
      field: z.string().nullable().exactOptional(),
      message: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'sso-error-response' })

export type SsoErrorResponse = z.infer<typeof SsoErrorResponseSchema>

export const SsoIntegrationSchema = z
  .intersection(
    CreateIntegrationRequestSchema,
    z.object({
      audience_url: z
        .string()
        .meta({
          description:
            'The URL where your IdP should POST its SAML response. This is the Twilio SendGrid URL that is responsible for receiving and parsing a SAML assertion. This is the same URL as the Single Sign-On URL when using SendGrid.',
        })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'A unique ID assigned to the configuration by SendGrid.' })
        .exactOptional(),
      last_updated: z
        .number()
        .meta({
          description: 'A timestamp representing the last time the configuration was modified.',
        }),
      single_signon_url: z
        .string()
        .meta({
          description:
            'The URL where your IdP should POST its SAML response. This is the Twilio SendGrid URL that is responsible for receiving and parsing a SAML assertion. This is the same URL as the Audience URL when using SendGrid.',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'sso-integration' })

export type SsoIntegration = z.infer<typeof SsoIntegrationSchema>

export const SsoTeammateCommonFieldsSchema = z
  .object({
    email: z
      .email()
      .meta({
        description:
          'The Teammate’s email address. This email address will also function as the Teammate’s username and must match the address assigned to the user in your IdP. This address cannot be changed after the Teammate is created.',
      }),
    first_name: z.string().meta({ description: 'The Teammate’s first name.' }),
    is_admin: z
      .boolean()
      .meta({ description: 'Indicates if the Teammate has admin permissions.' })
      .exactOptional(),
    is_read_only: z
      .boolean()
      .meta({ description: 'Indicates if the Teammate has read_only permissions.' })
      .exactOptional(),
    last_name: z.string().meta({ description: 'The Teammate’s last name.' }),
  })
  .meta({ ref: 'sso-teammate-common-fields' })

export type SsoTeammateCommonFields = z.infer<typeof SsoTeammateCommonFieldsSchema>

export const SsoTeammateRequestSchema = z
  .intersection(
    SsoTeammateCommonFieldsSchema,
    z.object({
      scopes: z
        .array(z.string())
        .meta({ description: 'The permission scopes assigned to the Teammate.' }),
    }),
  )
  .meta({ ref: 'sso-teammate-request' })

export type SsoTeammateRequest = z.infer<typeof SsoTeammateRequestSchema>

export const SsoTeammateResponseSchema = z
  .intersection(
    SsoTeammateCommonFieldsSchema,
    z.object({
      is_sso: z
        .boolean()
        .meta({
          description:
            'Indicates if the Teammate authenticates with SendGrid using SSO or with a username and password.',
        })
        .exactOptional(),
      username: z
        .string()
        .meta({ description: "This should be set to the Teammate's email address." })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'sso-teammate-response' })

export type SsoTeammateResponse = z.infer<typeof SsoTeammateResponseSchema>

export const SsoTeammatesPatchResponseSchema = z
  .intersection(
    SsoTeammateResponseSchema,
    z.object({
      address: z.string().meta({ description: 'The Teammate’s street address.' }).exactOptional(),
      address2: z
        .string()
        .meta({
          description:
            'The Teammate’s apartment number, suite number, or other secondary address information that is not part of the physical street address.',
        })
        .exactOptional(),
      city: z.string().meta({ description: "The Teammate's city." }).exactOptional(),
      company: z.string().meta({ description: 'The Teammate’s company name.' }).exactOptional(),
      country: z
        .string()
        .meta({ description: 'The Teammate’s country of residence.' })
        .exactOptional(),
      email: z.email().exactOptional(),
      phone: z
        .string()
        .meta({ description: 'The Teammate’s stored phone number.' })
        .exactOptional(),
      scopes: z
        .array(z.string())
        .meta({ description: 'The permission scopes assigned to the Teammate.' })
        .exactOptional(),
      state: z.string().meta({ description: 'The Teammate’s state or province.' }).exactOptional(),
      user_type: z
        .enum(['admin', 'owner', 'teammate'])
        .meta({
          description:
            'A Teammate can be an “admin,” “owner,” or “teammate.” Each role is associated with the scope of the Teammate’s permissions.',
        })
        .exactOptional(),
      website: z
        .string()
        .meta({ description: 'A website associated with the Teammate' })
        .exactOptional(),
      zip: z.string().meta({ description: 'The Teammate’s zip code.' }).exactOptional(),
    }),
  )
  .meta({ ref: 'sso-teammates-patch-response' })

export type SsoTeammatesPatchResponse = z.infer<typeof SsoTeammatesPatchResponseSchema>

export const StatsAdvancedGlobalStatsSchema = z
  .intersection(
    AdvancedStatsClicksOpensSchema,
    z.object({
      blocks: z
        .int()
        .meta({
          description: 'The number of emails that were not allowed to be delivered by ISPs.',
        })
        .exactOptional(),
      bounce_drops: z
        .int()
        .meta({ description: 'The number of emails that were dropped because of a bounce.' })
        .exactOptional(),
      bounces: z
        .int()
        .meta({ description: 'The number of emails that bounced instead of being delivered.' })
        .exactOptional(),
      deferred: z
        .int()
        .meta({ description: 'The number of emails that temporarily could not be delivered. ' })
        .exactOptional(),
      delivered: z
        .int()
        .meta({
          description:
            'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
        })
        .exactOptional(),
      invalid_emails: z
        .int()
        .meta({
          description:
            'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
        })
        .exactOptional(),
      processed: z
        .int()
        .meta({
          description:
            'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
        })
        .exactOptional(),
      requests: z
        .int()
        .meta({ description: 'The number of emails that were requested to be delivered.' })
        .exactOptional(),
      spam_report_drops: z
        .int()
        .meta({
          description:
            'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
        })
        .exactOptional(),
      spam_reports: z
        .int()
        .meta({ description: 'The number of recipients who marked your email as spam.' })
        .exactOptional(),
      unsubscribe_drops: z
        .int()
        .meta({
          description:
            'The number of emails dropped due to a recipient unsubscribing from your emails.',
        })
        .exactOptional(),
      unsubscribes: z
        .int()
        .meta({ description: 'The number of recipients who unsubscribed from your emails.' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'stats-advanced-global-stats' })

export type StatsAdvancedGlobalStats = z.infer<typeof StatsAdvancedGlobalStatsSchema>

export const StatsAdvancedStatsBaseSchemaSchema = z
  .array(
    z.object({
      date: z.string().meta({ description: 'The date the stats were gathered.' }).exactOptional(),
      stats: z
        .array(z.object({ metrics: z.object({}).exactOptional() }))
        .meta({ description: 'The individual email activity stats.' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'stats-advanced-stats-base-schema' })

export type StatsAdvancedStatsBaseSchema = z.infer<typeof StatsAdvancedStatsBaseSchemaSchema>

export const SubscriptionTrackingSettingsSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Indicates if subscription tracking is enabled.' })
      .exactOptional(),
    html_content: z
      .string()
      .meta({ description: 'The information and HTML for your unsubscribe link. ' })
      .exactOptional(),
    landing: z
      .string()
      .meta({
        description:
          'The HTML that will be displayed on the page that your customers will see after clicking unsubscribe, hosted on SendGrid’s server.',
      })
      .exactOptional(),
    plain_content: z
      .string()
      .meta({
        description:
          'The information in plain text for your unsubscribe link. You should have the “<% %>” tag in your content, otherwise the user will have no URL for unsubscribing.',
      })
      .exactOptional(),
    replace: z
      .string()
      .meta({
        description:
          'Your custom defined replacement tag for your templates. Use this tag to place your unsubscribe content anywhere in your emailtemplate.',
      })
      .exactOptional(),
    url: z
      .url()
      .meta({ description: 'The URL where you would like your users sent to unsubscribe.' })
      .exactOptional(),
  })
  .meta({ ref: 'subscription_tracking_settings' })

export type SubscriptionTrackingSettings = z.infer<typeof SubscriptionTrackingSettingsSchema>

export const SubuserSchema = z
  .object({
    disabled: z.boolean().meta({ description: 'Whether or not the user is enabled or disabled.' }),
    email: z.email().meta({ description: 'The email address to contact this subuser.' }),
    id: z.number().meta({ description: 'The ID of this subuser.' }),
    username: z.string().meta({ description: 'The name by which this subuser will be referred.' }),
  })
  .meta({
    examples: [
      { disabled: false, email: 'example@example.com', id: 1234, username: 'example_subuser' },
    ],
  })
  .meta({ ref: 'subuser' })

export type Subuser = z.infer<typeof SubuserSchema>

export const SubuserPostSchema = z
  .object({
    authorization_token: z.string().exactOptional(),
    credit_allocation: z.object({ type: z.string().exactOptional() }).exactOptional(),
    email: z.email().meta({ description: 'The email address for this subuser.' }),
    signup_session_token: z.string().exactOptional(),
    user_id: z.number().meta({ description: 'The user ID for this subuser.' }),
    username: z.string().meta({ description: 'The username of the subuser.' }),
  })
  .meta({
    examples: [
      {
        authorization_token: '',
        credit_allocation: { type: 'unlimited' },
        email: 'example@example.com',
        signup_session_token: '',
        user_id: 1234,
        username: 'example_subuser',
      },
    ],
  })
  .meta({ ref: 'subuser_post' })

export type SubuserPost = z.infer<typeof SubuserPostSchema>

export const SubuserStatsSchema = z
  .object({
    date: z
      .string()
      .meta({ description: 'The date the statistics were gathered.' })
      .exactOptional(),
    stats: z
      .array(
        z.object({
          first_name: z
            .string()
            .meta({ description: 'The first name of the subuser.' })
            .exactOptional(),
          last_name: z
            .string()
            .meta({ description: 'The last name of the subuser.' })
            .exactOptional(),
          metrics: z
            .object({
              blocks: z
                .int()
                .meta({
                  description:
                    'The number of emails that were not allowed to be delivered by ISPs.',
                })
                .exactOptional(),
              bounce_drops: z
                .int()
                .meta({
                  description: 'The number of emails that were dropped because of a bounce.',
                })
                .exactOptional(),
              bounces: z
                .int()
                .meta({
                  description: 'The number of emails that bounced instead of being delivered.',
                })
                .exactOptional(),
              clicks: z
                .int()
                .meta({ description: 'The number of links that were clicked in your emails.' })
                .exactOptional(),
              deferred: z
                .int()
                .meta({
                  description: 'The number of emails that temporarily could not be delivered.',
                })
                .exactOptional(),
              delivered: z
                .int()
                .meta({
                  description:
                    'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
                })
                .exactOptional(),
              invalid_emails: z
                .int()
                .meta({
                  description:
                    'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
                })
                .exactOptional(),
              opens: z
                .int()
                .meta({
                  description: 'The total number of times your emails were opened by recipients.',
                })
                .exactOptional(),
              processed: z
                .int()
                .meta({
                  description:
                    'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
                })
                .exactOptional(),
              requests: z
                .int()
                .meta({ description: 'The number of emails that were requested to be delivered.' })
                .exactOptional(),
              spam_report_drops: z
                .int()
                .meta({
                  description:
                    'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
                })
                .exactOptional(),
              spam_reports: z
                .int()
                .meta({ description: 'The number of recipients who marked your email as spam.' })
                .exactOptional(),
              unique_clicks: z
                .int()
                .meta({
                  description: 'The number of unique recipients who clicked links in your emails.',
                })
                .exactOptional(),
              unique_opens: z
                .int()
                .meta({ description: 'The number of unique recipients who opened your emails.' })
                .exactOptional(),
              unsubscribe_drops: z
                .int()
                .meta({
                  description:
                    'The number of emails dropped due to a recipient unsubscribing from your emails.',
                })
                .exactOptional(),
              unsubscribes: z
                .int()
                .meta({
                  description: 'The number of recipients who unsubscribed from your emails.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The username of the subuser.' }).exactOptional(),
          type: z.string().meta({ description: 'The type of account.' }).exactOptional(),
        }),
      )
      .meta({ description: 'The list of statistics.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        date: '2016-02-01',
        stats: [
          {
            first_name: 'John',
            last_name: 'Doe',
            metrics: {
              blocks: 0,
              bounce_drops: 0,
              bounces: 0,
              clicks: 5,
              deferred: 0,
              delivered: 0,
              invalid_emails: 0,
              opens: 10,
              processed: 10,
              requests: 10,
              spam_report_drops: 0,
              spam_reports: 0,
              unique_clicks: 0,
              unique_opens: 0,
              unsubscribe_drops: 0,
              unsubscribes: 0,
            },
            name: 'user1',
            type: 'subuser',
          },
        ],
      },
    ],
  })
  .meta({ ref: 'subuser_stats' })

export type SubuserStats = z.infer<typeof SubuserStatsSchema>

export const SuppressionGroupRequestBaseSchema = z
  .object({
    description: z
      .string()
      .max(100)
      .meta({
        description:
          'A brief description of your suppression group. Required when creating a group.',
      })
      .exactOptional(),
    is_default: z
      .boolean()
      .meta({
        description: 'Indicates if you would like this to be your default suppression group.',
      })
      .exactOptional(),
    name: z
      .string()
      .max(30)
      .meta({ description: 'The name of your suppression group. Required when creating a group.' })
      .exactOptional(),
  })
  .meta({ ref: 'suppression-group-request-base' })

export type SuppressionGroupRequestBase = z.infer<typeof SuppressionGroupRequestBaseSchema>

export const SuppressionGroupSchema = z
  .object({
    description: z
      .string()
      .max(100)
      .meta({ description: 'A description of the suppression group.' }),
    id: z.number().meta({ description: 'The id of the suppression group.' }),
    is_default: z
      .boolean()
      .default(false)
      .meta({ description: 'Indicates if this is the default suppression group.' })
      .exactOptional(),
    last_email_sent_at: z.any().nullable().exactOptional(),
    name: z
      .string()
      .max(30)
      .meta({
        description:
          'The name of the suppression group. Each group created by a user must have a unique name.',
      }),
    unsubscribes: z
      .int()
      .meta({ description: 'The unsubscribes associated with this group.' })
      .exactOptional(),
  })
  .meta({ ref: 'suppression_group' })

export type SuppressionGroup = z.infer<typeof SuppressionGroupSchema>

export const SuppressionsRequestSchema = z
  .object({
    recipient_emails: z
      .array(z.email())
      .meta({ description: 'The array of email addresses to add or find.' }),
  })
  .meta({ examples: [{ recipient_emails: ['test1@example.com', 'test2@example.com'] }] })
  .meta({ ref: 'suppressions-request' })

export type SuppressionsRequest = z.infer<typeof SuppressionsRequestSchema>

export const ToEmailArraySchema = z
  .array(
    z.object({
      email: z.email().meta({ description: "The intended recipient's email address." }),
      name: z.string().meta({ description: "The intended recipient's name." }).exactOptional(),
    }),
  )
  .meta({ examples: [[{ email: 'john_doe@example.com', name: 'John Doe' }]] })
  .meta({ ref: 'to_email_array' })

export type ToEmailArray = z.infer<typeof ToEmailArraySchema>

export const TransactionalTemplateWarningSchema = z
  .object({
    message: z.string().meta({ description: 'Warning message for the user' }).exactOptional(),
  })
  .meta({ examples: [{ message: 'A sample warning message.' }] })
  .meta({ ref: 'transactional-template-warning' })

export type TransactionalTemplateWarning = z.infer<typeof TransactionalTemplateWarningSchema>

export const TransactionalTemplatesVersionOutputLeanSchema = z
  .object({
    active: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'Set the version as the active version associated with the template. Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
      })
      .exactOptional(),
    editor: z
      .enum(['code', 'design'])
      .meta({ description: 'The editor used in the UI.' })
      .exactOptional(),
    generate_plain_content: z
      .boolean()
      .default(true)
      .meta({
        description:
          'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
      })
      .exactOptional(),
    id: z.uuid().meta({ description: 'ID of the transactional template version.' }).exactOptional(),
    name: z
      .string()
      .max(100)
      .meta({ description: 'Name of the transactional template version.' })
      .exactOptional(),
    subject: z
      .string()
      .max(255)
      .meta({ description: 'Subject of the new transactional template version.' })
      .exactOptional(),
    template_id: z
      .string()
      .meta({ description: 'ID of the transactional template.' })
      .exactOptional(),
    thumbnail_url: z
      .string()
      .meta({ description: "A Thumbnail preview of the template's html content." })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'The date and time that this transactional template version was updated.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'transactional-templates-version-output-lean' })

export type TransactionalTemplatesVersionOutputLean = z.infer<
  typeof TransactionalTemplatesVersionOutputLeanSchema
>

export const TransactionalTemplatesTemplateLeanSchema = z
  .object({
    generation: z
      .enum(['legacy', 'dynamic'])
      .meta({ description: 'Defines the generation of the template.' }),
    id: z.uuid().length(36).meta({ description: 'The ID of the transactional template.' }),
    name: z.string().max(100).meta({ description: 'The name for the transactional template.' }),
    'updated_at ': z
      .string()
      .regex(/^(\d{4}-\d{2}-\d{2}) ((\d{2}):(\d{2}):(\d{2}))$/)
      .meta({
        description: 'The date and time that this transactional template version was updated.',
      }),
    versions: z
      .array(TransactionalTemplatesVersionOutputLeanSchema)
      .meta({ description: 'The different versions of this transactional template.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        generation: 'legacy',
        id: '0c314114-a2b7-4523-8cbc-a293d7d19007',
        name: 'example_name',
        'updated_at ': '2021-04-28 13:12:46',
        versions: [],
      },
    ],
  })
  .meta({ ref: 'transactional-templates-template-lean' })

export type TransactionalTemplatesTemplateLean = z.infer<
  typeof TransactionalTemplatesTemplateLeanSchema
>

export const TransactionalTemplateSchema = z
  .intersection(
    TransactionalTemplatesTemplateLeanSchema,
    z.object({ warning: TransactionalTemplateWarningSchema.exactOptional() }),
  )
  .meta({
    examples: [
      {
        generation: 'legacy',
        id: '33feeff2-5069-43fe-8853-428651e5be79',
        name: 'example_name',
        'updated_at ': '2021-04-28 13:12:46',
        warning: { message: 'Sample warning message' },
      },
    ],
  })
  .meta({ ref: 'transactional_template' })

export type TransactionalTemplate = z.infer<typeof TransactionalTemplateSchema>

export const TransactionalTemplateVersionCreateSchema = z
  .object({
    active: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
      })
      .exactOptional(),
    editor: z
      .enum(['code', 'design'])
      .meta({ description: 'The editor used in the UI.' })
      .exactOptional(),
    generate_plain_content: z
      .boolean()
      .default(true)
      .meta({
        description:
          'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
      })
      .exactOptional(),
    html_content: z
      .string()
      .max(1048576)
      .meta({ description: 'The HTML content of the version. Maximum of 1048576 bytes allowed.' })
      .exactOptional(),
    name: z.string().max(100).meta({ description: 'Name of the transactional template version.' }),
    plain_content: z
      .string()
      .max(1048576)
      .default('<generated from html_content if left empty>')
      .meta({
        description:
          'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
      })
      .exactOptional(),
    subject: z
      .string()
      .max(255)
      .meta({ description: 'Subject of the new transactional template version.' }),
    test_data: z
      .string()
      .meta({
        description:
          'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        active: 1,
        editor: 'design',
        generate_plain_content: false,
        html_content: 'dolor',
        name: 'pariatur non incididunt commodo',
        plain_content: 'labore dolore',
        subject: 'aliquip nulla Ut',
        template_id: 'Excepteur Ut qui',
      },
    ],
  })
  .meta({ ref: 'transactional_template_version_create' })

export type TransactionalTemplateVersionCreate = z.infer<
  typeof TransactionalTemplateVersionCreateSchema
>

export const TransactionalTemplateVersionOutputSchema = z
  .intersection(
    z.intersection(
      z.object({ warnings: z.array(TransactionalTemplateWarningSchema).exactOptional() }),
      TransactionalTemplateVersionCreateSchema,
    ),
    TransactionalTemplatesVersionOutputLeanSchema,
  )
  .meta({ ref: 'transactional_template_version_output' })

export type TransactionalTemplateVersionOutput = z.infer<
  typeof TransactionalTemplateVersionOutputSchema
>

export const UserProfileSchema = z
  .object({
    address: z
      .string()
      .meta({ description: 'The street address for this user profile.' })
      .exactOptional(),
    address2: z
      .string()
      .meta({ description: 'An optional second line for the street address of this user profile.' })
      .exactOptional(),
    city: z.string().meta({ description: 'The city for the user profile.' }).exactOptional(),
    company: z
      .string()
      .meta({ description: 'That company that this user profile is associated with.' })
      .exactOptional(),
    country: z.string().meta({ description: 'Th country of this user profile.' }).exactOptional(),
    first_name: z.string().meta({ description: 'The first name of the user.' }).exactOptional(),
    last_name: z.string().meta({ description: 'The last name of the user.' }).exactOptional(),
    phone: z.string().meta({ description: 'The phone number for the user.' }).exactOptional(),
    state: z.string().meta({ description: 'The state for this user.' }).exactOptional(),
    website: z
      .string()
      .meta({ description: 'The website associated with this user.' })
      .exactOptional(),
    zip: z.string().meta({ description: 'The zip code for this user.' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        address: '1451 Larimer Street, 3rd floor',
        address2: '',
        city: 'Denver, CO',
        company: 'SendGrid',
        country: 'US',
        first_name: 'Matthew',
        last_name: 'Bernier',
        phone: '7208788003',
        state: 'CO',
        website: 'http://sendgrid.com',
        zip: '80202',
      },
    ],
  })
  .meta({ ref: 'user_profile' })

export type UserProfile = z.infer<typeof UserProfileSchema>

export const UserScheduledSendStatusSchema = z
  .intersection(
    MailBatchIdSchema,
    z
      .object({
        status: z
          .enum(['cancel', 'pause'])
          .meta({ description: 'The status of the scheduled send.' }),
      })
      .meta({ description: 'The status of the scheduled send.' }),
  )
  .meta({ examples: [{ batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi', status: 'pause' }] })
  .meta({ ref: 'user_scheduled_send_status' })

export type UserScheduledSendStatus = z.infer<typeof UserScheduledSendStatusSchema>

export const VerifiedSenderRequestSchemaSchema = z
  .object({
    address: z.string().max(100).exactOptional(),
    address2: z.string().max(100).exactOptional(),
    city: z.string().max(150).exactOptional(),
    country: z.string().max(100).exactOptional(),
    from_email: z.email().max(256),
    from_name: z.string().max(256).exactOptional(),
    nickname: z.string().max(100),
    reply_to: z.email().max(256),
    reply_to_name: z.string().max(256).exactOptional(),
    state: z.string().max(2).exactOptional(),
    zip: z.string().max(10).exactOptional(),
  })
  .meta({
    examples: [
      {
        address: '1234 Fake St',
        address2: 'PO Box 1234',
        city: 'San Francisco',
        country: 'USA',
        from_email: 'orders@example.com',
        from_name: 'Example Orders',
        nickname: 'Orders',
        reply_to: 'orders@example.com',
        reply_to_name: 'Example Orders',
        state: 'CA',
        zip: '94105',
      },
    ],
  })
  .meta({ ref: 'verified-sender-request-schema' })

export type VerifiedSenderRequestSchema = z.infer<typeof VerifiedSenderRequestSchemaSchema>

export const VerifiedSenderResponseSchemaSchema = z
  .object({
    address: z.string().exactOptional(),
    address2: z.string().exactOptional(),
    city: z.string().exactOptional(),
    country: z.string().exactOptional(),
    from_email: z.string().exactOptional(),
    from_name: z.string().exactOptional(),
    id: z.int().exactOptional(),
    locked: z.boolean().exactOptional(),
    nickname: z.string().exactOptional(),
    reply_to: z.string().exactOptional(),
    reply_to_name: z.string().exactOptional(),
    state: z.string().exactOptional(),
    verified: z.boolean().exactOptional(),
    zip: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        address: '1234 Fake St.',
        address2: 'PO Box 1234',
        city: 'San Francisco',
        country: 'USA',
        from_email: 'orders@example.com',
        from_name: 'Example Orders',
        id: 1234,
        locked: false,
        nickname: 'Example Orders',
        reply_to: 'orders@example.com',
        reply_to_name: 'Example Orders',
        state: 'CA',
        verified: true,
        zip: '94105',
      },
    ],
  })
  .meta({ ref: 'verified-sender-response-schema' })

export type VerifiedSenderResponseSchema = z.infer<typeof VerifiedSenderResponseSchemaSchema>

export const WebhookSchema = z
  .object({
    nonce: z
      .string()
      .min(8)
      .max(32)
      .meta({ description: 'The one time nonce to use when "signature" is "hmac-sha1"' }),
    url: z.string().meta({ description: 'The URL to invoke in the webhook' }),
  })
  .meta({ ref: 'webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhooksEventWebhookRequestSchema = z
  .object({
    bounce: z
      .boolean()
      .meta({ description: 'Receiving server could not or would not accept message.' }),
    click: z
      .boolean()
      .meta({
        description:
          'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
      }),
    deferred: z
      .boolean()
      .meta({ description: "Recipient's email server temporarily rejected message." }),
    delivered: z
      .boolean()
      .meta({ description: 'Message has been successfully delivered to the receiving server.' }),
    dropped: z
      .boolean()
      .meta({
        description:
          'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
      }),
    enabled: z.boolean().meta({ description: 'Indicates if the event webhook is enabled.' }),
    group_resubscribe: z
      .boolean()
      .meta({
        description:
          'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
      }),
    group_unsubscribe: z
      .boolean()
      .meta({
        description:
          'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
      }),
    oauth_client_id: z
      .string()
      .meta({
        description:
          'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_token_url field.',
      })
      .exactOptional(),
    oauth_token_url: z
      .string()
      .meta({
        description:
          'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider. When passing data in this field, you must also include the oauth_client_id field.',
      })
      .exactOptional(),
    open: z
      .boolean()
      .meta({
        description:
          'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
      }),
    processed: z
      .boolean()
      .meta({ description: 'Message has been received and is ready to be delivered.' }),
    spam_report: z.boolean().meta({ description: 'Recipient marked a message as spam.' }),
    unsubscribe: z
      .boolean()
      .meta({
        description:
          "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
      }),
    url: z.string().meta({ description: 'The URL that you want the event webhook to POST to.' }),
  })
  .meta({ ref: 'webhooks-event-webhook-request' })

export type WebhooksEventWebhookRequest = z.infer<typeof WebhooksEventWebhookRequestSchema>

export const TraitAuthorizationHeaderAuthorizationParamsSchema = resolver(
  z.string().default('Bearer <<YOUR_API_KEY_HERE>>'),
)
export const TraitAutomationQueryParamsGroupByParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.literal('step_id')),
    ),
  ),
)
export const TraitAutomationQueryParamsStepIdsParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
    ),
  ),
)
export const TraitBaseParamsAggregatedByParamsSchema = resolver(
  z.enum(['day', 'total']).default('total'),
)
export const TraitBaseParamsEndDateParamsSchema = resolver(z.iso.date().default(''))
export const TraitBaseParamsStartDateParamsSchema = resolver(z.iso.date().default(''))
export const TraitBaseParamsTimezoneParamsSchema = resolver(z.string().default('UTC'))
export const TraitDesignsQueryStringsPageSizeParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    )
    .default(100),
)
export const TraitDesignsQueryStringsPageTokenParamsSchema = resolver(z.string())
export const TraitDesignsQueryStringsSummaryParamsSchema = resolver(z.stringbool().default(true))
export const TraitOnBehalfOfSubuserOnBehalfOfParamsSchema = resolver(
  z
    .string()
    .default(
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
)
export const TraitPaginationPageSizeParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100),
    )
    .default(50),
)
export const TraitPaginationPageTokenParamsSchema = resolver(z.string())
export const TraitSinglesendQueryParams2AbPhaseIdParamsSchema = resolver(z.enum(['test', 'send']))
export const TraitSinglesendQueryParams2AbVariationIdParamsSchema = resolver(z.uuid())
export const TraitSinglesendQueryParams2GroupByParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.enum(['ab_variation', 'ab_phase'])),
    ),
  ),
)
export const TraitSinglesendQueryParamsGroupByParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.enum(['ab_variation', 'ab_phase'])),
    ),
  ),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetAggregatedByParamsSchema = resolver(
  z.enum(['day', 'week', 'month']),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetEndDateParamsSchema = resolver(z.string())
export const TraitStatsAdvancedQueryStringsLimitOffsetLimitParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetOffsetParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetStartDateParamsSchema = resolver(z.string())
export const TraitStatsAdvancedStatsBaseQueryStringsAggregatedByParamsSchema = resolver(
  z.enum(['day', 'week', 'month']),
)
export const TraitStatsAdvancedStatsBaseQueryStringsEndDateParamsSchema = resolver(z.string())
export const TraitStatsAdvancedStatsBaseQueryStringsStartDateParamsSchema = resolver(z.string())

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const DELETEContactdbListsListIdBodyRequestBody = {
  content: { 'application/json': { schema: { nullable: true } } },
}
export const CreateIntegrationRequestRequestBody = {
  content: { 'application/json': { schema: resolver(CreateIntegrationRequestSchema) } },
}
export const DesignDuplicateInputRequestBody = {
  content: { 'application/json': { schema: resolver(DesignDuplicateInputSchema) } },
}
export const MonitorRequestBody = {
  content: { 'application/json': { schema: resolver(MonitorSchema) } },
}
export const ParseSettingRequestBody = {
  content: { 'application/json': { schema: resolver(ParseSettingSchema) } },
}
export const SegmentWriteV2RequestBody = {
  content: { 'application/json': { schema: resolver(SegmentWriteV2Schema) } },
}
export const SinglesendRequestRequestBody = {
  content: { 'application/json': { schema: resolver(SinglesendRequestSchema) } },
}
export const SuppressionsRequestRequestBody = {
  content: { 'application/json': { schema: resolver(SuppressionsRequestSchema) } },
}
export const TransactionalTemplateVersionCreateRequestBody = {
  content: { 'application/json': { schema: resolver(TransactionalTemplateVersionCreateSchema) } },
}
export const VerifiedSenderRequestSchemaRequestBody = {
  content: { 'application/json': { schema: resolver(VerifiedSenderRequestSchemaSchema) } },
}

export const TraitApiKeysErrors400Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitApiKeysErrors403Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitApiKeysErrors404Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitCancelScheduledSendsErrors400Response = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          errors: z
            .array(
              z.object({
                field: z.string().exactOptional(),
                help: z.object({}).exactOptional(),
                message: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          id: z.string().exactOptional(),
        }),
      ),
    },
  },
  description: '',
}
export const TraitErrorResponse400Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitErrors400Response = {
  content: { 'application/json': { schema: resolver(ErrorsSegV2Schema) } },
  description: '',
}
export const TraitErrors404Response = { description: '' }
export const TraitErrors500Response = { description: '' }
export const TraitGlobalErrors401Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitGlobalErrors403Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitGlobalErrors404Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitGlobalErrors500Response = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          errors: z.array(z.object({ message: z.string().exactOptional() })).exactOptional(),
        }),
      ),
    },
  },
  description: '',
}
export const TraitMailSendErrors400Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitMailSendErrors413Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitMakoErrorResponse400Response = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          errors: z
            .array(
              z.object({
                error_id: z
                  .string()
                  .meta({ description: 'The ID associated with the error.' })
                  .exactOptional(),
                field: z
                  .string()
                  .nullable()
                  .meta({ description: 'The field that generated the error.' })
                  .exactOptional(),
                message: z.string().meta({ description: 'The error message.' }),
                parameter: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse401Response = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          errors: z
            .array(
              z.object({
                error_id: z
                  .string()
                  .meta({ description: 'The ID associated with the error.' })
                  .exactOptional(),
                field: z
                  .string()
                  .nullable()
                  .meta({ description: 'The field that generated the error.' })
                  .exactOptional(),
                message: z.string().meta({ description: 'The error message.' }),
                parameter: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse403Response = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          errors: z
            .array(
              z.object({
                error_id: z
                  .string()
                  .meta({ description: 'The ID associated with the error.' })
                  .exactOptional(),
                field: z
                  .string()
                  .nullable()
                  .meta({ description: 'The field that generated the error.' })
                  .exactOptional(),
                message: z.string().meta({ description: 'The error message.' }),
                parameter: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse404Response = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          errors: z
            .array(
              z.object({
                error_id: z
                  .string()
                  .meta({ description: 'The ID associated with the error.' })
                  .exactOptional(),
                field: z
                  .string()
                  .nullable()
                  .meta({ description: 'The field that generated the error.' })
                  .exactOptional(),
                message: z.string().meta({ description: 'The error message.' }),
                parameter: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse500Response = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          errors: z
            .array(
              z.object({
                error_id: z
                  .string()
                  .meta({ description: 'The ID associated with the error.' })
                  .exactOptional(),
                field: z
                  .string()
                  .nullable()
                  .meta({ description: 'The field that generated the error.' })
                  .exactOptional(),
                message: z.string().meta({ description: 'The error message.' }),
                parameter: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    },
  },
  description: '',
}
export const TraitPagination200Response = {
  content: {
    'application/json': {
      schema: resolver(z.object({ _metadata: MetadataSchema.exactOptional() })),
    },
  },
  description: '',
}
export const TraitSingleSignOnErrorsTrait400Response = {
  content: { 'application/json': { schema: resolver(SsoErrorResponseSchema) } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait401Response = {
  content: { 'application/json': { schema: resolver(SsoErrorResponseSchema) } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait403Response = {
  content: { 'application/json': { schema: resolver(SsoErrorResponseSchema) } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait429Response = {
  content: { 'application/json': { schema: resolver(SsoErrorResponseSchema) } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait500Response = {
  content: { 'application/json': { schema: resolver(SsoErrorResponseSchema) } },
  description: '',
}
