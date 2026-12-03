import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SendersIdRequestBodySchema = z.object({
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

export type SendersIdRequestBody = z.infer<typeof SendersIdRequestBodySchema>

export const TNESenderIDSchema = z.intersection(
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

export type TNESenderID = z.infer<typeof TNESenderIDSchema>

export const MetadataSchema = z.object({
  count: z.int().min(0).exactOptional(),
  next: z.url().exactOptional(),
  prev: z.url().exactOptional(),
  self: z.url().exactOptional(),
})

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

export type AdvancedStatsOpens = z.infer<typeof AdvancedStatsOpensSchema>

export const AdvancedStatsClicksOpensSchema = z
  .intersection(AdvancedStatsClicksSchema, AdvancedStatsOpensSchema)
  .meta({ description: 'The individual events and their stats.' })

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

export type SegmentStatusResponse = z.infer<typeof SegmentStatusResponseSchema>

export const AllSegmentsResponseSchema = z.object({
  _metadata: MetadataSchema.exactOptional(),
  contacts_count: z.int().meta({ description: 'Total number of contacts present in the segment' }),
  created_at: z.string().meta({ description: 'ISO8601 timestamp of when the object was created' }),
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

export type AllSegmentsResponse = z.infer<typeof AllSegmentsResponseSchema>

export const ApiErrorSchema = z.object({
  error_id: z.string(),
  field: z.string(),
  message: z.string(),
})

export type ApiError = z.infer<typeof ApiErrorSchema>

export const ApiErrorsSchema = z.object({ errors: z.array(ApiErrorSchema).exactOptional() })

export type ApiErrors = z.infer<typeof ApiErrorsSchema>

export const ApiKeyNameIdSchema = z
  .object({
    api_key_id: z.string().meta({ description: 'The ID of your API Key. ' }).exactOptional(),
    name: z.string().meta({ description: 'The name of your API Key.' }).exactOptional(),
  })
  .meta({ examples: [{ api_key_id: 'qfTQ6KG0QBiwWdJ0-pCLCA', name: 'Mail Send' }] })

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

export type AuthenticationDomain = z.infer<typeof AuthenticationDomainSchema>

export const LinkTrackingMetadataSchema = z.object({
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

export type LinkTrackingMetadata = z.infer<typeof LinkTrackingMetadataSchema>

export const AutomationsLinkStatsResponseSchema = z.object({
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

export type AutomationsLinkStatsResponse = z.infer<typeof AutomationsLinkStatsResponseSchema>

export const Metadata2Schema = z.object({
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

export type Metadata2 = z.infer<typeof Metadata2Schema>

export const MetricsSchema = z.object({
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

export type Metrics = z.infer<typeof MetricsSchema>

export const AutomationsResponseSchema = z.object({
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

export type CampaignRequest = z.infer<typeof CampaignRequestSchema>

export const CampaignResponseSchema = z.intersection(
  CampaignRequestSchema,
  z.object({
    id: z.int().exactOptional(),
    status: z.string().meta({ description: 'The status of your campaign.' }),
  }),
)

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

export type CategoryStats = z.infer<typeof CategoryStatsSchema>

export const CcBccEmailObjectSchema = z
  .object({
    email: z.email().meta({ description: "The intended recipient's email address." }),
    name: z.string().meta({ description: "The intended recipient's name." }).exactOptional(),
  })
  .meta({ examples: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }] })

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

export type ClickTracking = z.infer<typeof ClickTrackingSchema>

export const SelfmetadataSchema = z.object({
  self: z.string().meta({ description: 'A link to this object.' }).exactOptional(),
})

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

export type CustomFieldsByName = z.infer<typeof CustomFieldsByNameSchema>

export const ContactDetailsSchema = z.object({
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

export type ContactDetails = z.infer<typeof ContactDetailsSchema>

export const ContactDetails2Schema = z.object({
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

export type ContactDetails2 = z.infer<typeof ContactDetails2Schema>

export const ContactDetails3Schema = z.object({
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

export type ContactDetails3 = z.infer<typeof ContactDetails3Schema>

export const ContactExportSchema = z.object({
  _metadata: Metadata2Schema.exactOptional(),
  completed_at: z
    .string()
    .meta({ description: 'The ISO8601 timestamp when the export was completed.' })
    .exactOptional(),
  contact_count: z
    .int()
    .meta({ description: 'The total number of exported contacts.' })
    .exactOptional(),
  created_at: z.string().meta({ description: 'The ISO8601 timestamp when the export was begun.' }),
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

export type ContactExport = z.infer<typeof ContactExportSchema>

export const ContactImportSchema = z.object({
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
          description: 'The download URL of the file which provides information about any errors.',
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
      description: 'The job state. Allowed values: `pending`, `completed`, `errored`, or `failed`.',
    })
    .exactOptional(),
})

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

export type CustomFieldsById = z.infer<typeof CustomFieldsByIdSchema>

export const ContactRequestSchema = z.object({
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
  last_name: z.string().max(50).meta({ description: "The contact's family name." }).exactOptional(),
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

export type ContactRequest = z.infer<typeof ContactRequestSchema>

export const ContactSummarySchema = z.object({
  _metadata: SelfmetadataSchema.exactOptional(),
  created_at: z.number().meta({ description: 'Unix Epoch Timestamp.' }),
  email: z.string().meta({ description: 'Primary email address.' }).exactOptional(),
  first_name: z.string().exactOptional(),
  id: z.string().meta({ description: 'Contact UUID.' }),
  last_name: z.string().exactOptional(),
  list_ids: z.array(z.string()).meta({ description: 'List UUID linked with this contact.' }),
  updated_at: z.number().meta({ description: 'Unix Epoch Timestamp.' }),
})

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

export type ContactdbCustomField = z.infer<typeof ContactdbCustomFieldSchema>

export const ContactdbCustomFieldWithIdSchema = z.intersection(
  ContactdbCustomFieldSchema,
  z.object({ id: z.number().meta({ description: 'The ID of the custom field.' }).exactOptional() }),
)

export type ContactdbCustomFieldWithId = z.infer<typeof ContactdbCustomFieldWithIdSchema>

export const ContactdbCustomFieldWithIdValueSchema = z.intersection(
  ContactdbCustomFieldWithIdSchema,
  z.object({
    value: z
      .string()
      .nullable()
      .meta({ description: "The value of this recipient's custom field" })
      .exactOptional(),
  }),
)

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

export type ContactdbList = z.infer<typeof ContactdbListSchema>

export const ContactdbRecipientSchema = z.object({
  recipients: z
    .array(
      z.object({
        created_at: z
          .number()
          .meta({ description: 'The time this record was created in your contactdb, in unixtime.' })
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

export type ContactdbRecipient = z.infer<typeof ContactdbRecipientSchema>

export const ContactdbRecipientCountSchema = z
  .object({ recipient_count: z.number().meta({ description: 'The count of recipients.' }) })
  .meta({ examples: [{ recipient_count: 1234 }] })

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

export type ContactdbRecipientResponse = z.infer<typeof ContactdbRecipientResponseSchema>

export const ContactdbSegmentsConditionsSchema = z.object({
  and_or: z.enum(['and', 'or', '']).exactOptional(),
  field: z.string(),
  operator: z.enum(['eq', 'ne', 'lt', 'gt', 'contains']),
  value: z.string(),
})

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

export type ContactdbSegments = z.infer<typeof ContactdbSegmentsSchema>

export const ContactdbSegmentsWithIdSchema = z.intersection(
  z.object({ id: z.number().meta({ description: 'The ID of the segment.' }) }),
  ContactdbSegmentsSchema,
)

export type ContactdbSegmentsWithId = z.infer<typeof ContactdbSegmentsWithIdSchema>

export const ContactsSchema = z.object({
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

export type Contacts = z.infer<typeof ContactsSchema>

export const CreateIntegrationRequestSchema = z.object({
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

export type Credentials = z.infer<typeof CredentialsSchema>

export const CustomFieldDefinitionsResponseSchema = z
  .object({
    field_type: z.enum(['Text', 'Number', 'Date']),
    id: z.string(),
    name: z.string().min(1).max(100),
  })
  .meta({ examples: [{ field_type: 'Date', id: 'a1_D', name: 'custom_field_name' }] })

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

export type DesignDuplicateInput = z.infer<typeof DesignDuplicateInputSchema>

export const DesignCommonFieldsSchema = z.intersection(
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

export type DesignOutputSummary = z.infer<typeof DesignOutputSummarySchema>

export const DesignOutputSchema = z.intersection(DesignOutputSummarySchema, DesignInputSchema)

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

export type DomainAuthentication200Response = z.infer<typeof DomainAuthentication200ResponseSchema>

export const DomainAuthenticationDomainSpfSchema = z.object({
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
            .meta({ description: 'The domain that this SPF record will be used to authenticate.' }),
          type: z.string().meta({ description: 'The type of data in the SPF record.' }),
          valid: z.boolean().meta({ description: 'Indicates if this is a valid SPF record.' }),
        })
        .meta({
          description: 'The SPF record for the subdomain used to create this authenticated domain.',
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
      description: 'The user_id of the account that this authenticated domain is associated with.',
    }),
  username: z
    .string()
    .meta({
      description: 'The username of the account that this authenticated domain is associated with.',
    }),
  valid: z.boolean().meta({ description: 'Indicates if this is a valid authenticated domain .' }),
})

export type DomainAuthenticationDomainSpf = z.infer<typeof DomainAuthenticationDomainSpfSchema>

export const EmailActivityResponseCommonFieldsSchema = z.object({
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

export type EnforcedTlsRequestResponse = z.infer<typeof EnforcedTlsRequestResponseSchema>

export const ErrorSchema = z.object({
  error_id: z.string().exactOptional(),
  field: z.string().exactOptional(),
  message: z.string(),
  parameter: z.string().exactOptional(),
})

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

export type ErrorsSegV2 = z.infer<typeof ErrorsSegV2Schema>

export const EventWebhookResponseSchema = z.object({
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

export type EventWebhookResponse = z.infer<typeof EventWebhookResponseSchema>

export const EventWebhookUpdateOauthRequestSchema = z.object({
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

export type FromEmailObject = z.infer<typeof FromEmailObjectSchema>

export const SegmentSummarySchema = z.object({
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

export type SegmentSummary = z.infer<typeof SegmentSummarySchema>

export const SegmentWriteV2Schema = z.object({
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
    .meta({ description: 'SQL query which will filter contacts based on the conditions provided' }),
})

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

export type FullSegment = z.infer<typeof FullSegmentSchema>

export const GlobalEmptyRequestSchema = z.any().nullable()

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

export type GlobalErrorResponseSchema = z.infer<typeof GlobalErrorResponseSchemaSchema>

export const GlobalIdSchema = z.int()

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

export type IpAccessResponse = z.infer<typeof IpAccessResponseSchema>

export const IpPoolSchema = z.object({
  name: z.string().max(64).meta({ description: 'The name of the IP pool.' }),
})

export type IpPool = z.infer<typeof IpPoolSchema>

export const IpPoolResponseSchema = z
  .object({ name: z.string().meta({ description: 'The name of the IP pool.' }).exactOptional() })
  .meta({ examples: [{ name: 'sunt sint enim' }] })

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

export type IpWarmupResponse = z.infer<typeof IpWarmupResponseSchema>

export const LinkSchema = z.object({
  href: z.string().exactOptional(),
  rel: z.string().exactOptional(),
})

export type Link = z.infer<typeof LinkSchema>

export const LinkBranding200ResponseSchema = z.object({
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
        .meta({ description: 'The DNS record generated to verify who created the link branding.' })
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

export type LinkBranding200Response = z.infer<typeof LinkBranding200ResponseSchema>

export const ListSchema = z.object({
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

export type List = z.infer<typeof ListSchema>

export const MailBatchIdSchema = z
  .object({ batch_id: z.string().regex(/^[a-zA-Z0-9\-\_]/) })
  .meta({ examples: [{ batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi' }] })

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

export type ParseSetting = z.infer<typeof ParseSettingSchema>

export const PartnerSettingsNewRelicSchema = z.object({
  enable_subuser_statistics: z
    .boolean()
    .meta({
      description: 'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
    })
    .exactOptional(),
  enabled: z.boolean().meta({ description: 'Indicates if this setting is enabled. ' }),
  license_key: z
    .string()
    .meta({ description: 'The license key provided with your New Relic account.' }),
})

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

export type ReverseDns = z.infer<typeof ReverseDnsSchema>

export const SegmentQueryJsonSchema = z.object({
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

export type SegmentQueryJson = z.infer<typeof SegmentQueryJsonSchema>

export const SegmentResponseSchema = z.object({
  contacts_count: z.int().meta({ description: 'Total number of contacts present in the segment' }),
  contacts_sample: z
    .array(ContactResponseSchema)
    .meta({ description: 'A subset of all contacts that are in this segment' }),
  created_at: z.string().meta({ description: 'ISO8601 timestamp of when the object was created' }),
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
    .meta({ description: 'SQL query which will filter contacts based on the conditions provided' }),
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

export type SegmentResponse = z.infer<typeof SegmentResponseSchema>

export const SegmentSummaryV2Schema = z
  .object({ results: z.array(SegmentSummarySchema).exactOptional() })
  .meta({ description: '' })

export type SegmentSummaryV2 = z.infer<typeof SegmentSummaryV2Schema>

export const SegmentUpdateSchema = z.object({
  name: z.string().min(1).max(100).meta({ description: 'Name of the segment.' }).exactOptional(),
  query_dsl: z
    .string()
    .meta({ description: 'SQL query which will filter contacts based on the conditions provided' })
    .exactOptional(),
})

export type SegmentUpdate = z.infer<typeof SegmentUpdateSchema>

export const SegmentWriteSchema = z.object({
  name: z.string().min(1).max(100),
  query_dsl: z.string().meta({ description: 'Use this field for adding your query string.' }),
})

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

export type SenderID = z.infer<typeof SenderIDSchema>

export const SingleContactRequestSchema = z.object({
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

export type SingleContactRequest = z.infer<typeof SingleContactRequestSchema>

export const SinglesendRequestSchema = z.object({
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

export type SinglesendResponse = z.infer<typeof SinglesendResponseSchema>

export const SinglesendResponseShortSchema = z.object({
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
    .meta({ description: 'the ISO 8601 time at which to send the Single Send; must be in future' })
    .exactOptional(),
  status: z
    .enum(['draft', 'scheduled', 'triggered'])
    .meta({ description: 'current status of the Single Send' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'the ISO 8601 time at which the Single Send was last updated' }),
})

export type SinglesendResponseShort = z.infer<typeof SinglesendResponseShortSchema>

export const SinglesendScheduleSchema = z.object({
  send_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
    }),
  status: z.enum(['draft', 'scheduled', 'triggered']).exactOptional(),
})

export type SinglesendSchedule = z.infer<typeof SinglesendScheduleSchema>

export const SinglesendSearchSchema = z.object({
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

export type SinglesendSearch = z.infer<typeof SinglesendSearchSchema>

export const SinglesendWarningSchema = z.object({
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

export type SinglesendWarning = z.infer<typeof SinglesendWarningSchema>

export const SinglesendsLinkStatsResponseSchema = z.object({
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

export type SinglesendsLinkStatsResponse = z.infer<typeof SinglesendsLinkStatsResponseSchema>

export const SinglesendsResponseSchema = z.object({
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

export type SsoCertificateBody = z.infer<typeof SsoCertificateBodySchema>

export const SsoErrorResponseSchema = z.array(
  z.object({
    error_id: z.string().exactOptional(),
    field: z.string().nullable().exactOptional(),
    message: z.string().exactOptional(),
  }),
)

export type SsoErrorResponse = z.infer<typeof SsoErrorResponseSchema>

export const SsoIntegrationSchema = z.intersection(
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

export type SsoIntegration = z.infer<typeof SsoIntegrationSchema>

export const SsoTeammateCommonFieldsSchema = z.object({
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

export type SsoTeammateCommonFields = z.infer<typeof SsoTeammateCommonFieldsSchema>

export const SsoTeammateRequestSchema = z.intersection(
  SsoTeammateCommonFieldsSchema,
  z.object({
    scopes: z
      .array(z.string())
      .meta({ description: 'The permission scopes assigned to the Teammate.' }),
  }),
)

export type SsoTeammateRequest = z.infer<typeof SsoTeammateRequestSchema>

export const SsoTeammateResponseSchema = z.intersection(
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

export type SsoTeammateResponse = z.infer<typeof SsoTeammateResponseSchema>

export const SsoTeammatesPatchResponseSchema = z.intersection(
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
    phone: z.string().meta({ description: 'The Teammate’s stored phone number.' }).exactOptional(),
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

export type SsoTeammatesPatchResponse = z.infer<typeof SsoTeammatesPatchResponseSchema>

export const StatsAdvancedGlobalStatsSchema = z.intersection(
  AdvancedStatsClicksOpensSchema,
  z.object({
    blocks: z
      .int()
      .meta({ description: 'The number of emails that were not allowed to be delivered by ISPs.' })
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

export type StatsAdvancedGlobalStats = z.infer<typeof StatsAdvancedGlobalStatsSchema>

export const StatsAdvancedStatsBaseSchemaSchema = z.array(
  z.object({
    date: z.string().meta({ description: 'The date the stats were gathered.' }).exactOptional(),
    stats: z
      .array(z.object({ metrics: z.object({}).exactOptional() }))
      .meta({ description: 'The individual email activity stats.' })
      .exactOptional(),
  }),
)

export type StatsAdvancedStatsBaseSchema = z.infer<typeof StatsAdvancedStatsBaseSchemaSchema>

export const SubscriptionTrackingSettingsSchema = z.object({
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

export type SubuserStats = z.infer<typeof SubuserStatsSchema>

export const SuppressionGroupRequestBaseSchema = z.object({
  description: z
    .string()
    .max(100)
    .meta({
      description: 'A brief description of your suppression group. Required when creating a group.',
    })
    .exactOptional(),
  is_default: z
    .boolean()
    .meta({ description: 'Indicates if you would like this to be your default suppression group.' })
    .exactOptional(),
  name: z
    .string()
    .max(30)
    .meta({ description: 'The name of your suppression group. Required when creating a group.' })
    .exactOptional(),
})

export type SuppressionGroupRequestBase = z.infer<typeof SuppressionGroupRequestBaseSchema>

export const SuppressionGroupSchema = z.object({
  description: z.string().max(100).meta({ description: 'A description of the suppression group.' }),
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

export type SuppressionGroup = z.infer<typeof SuppressionGroupSchema>

export const SuppressionsRequestSchema = z
  .object({
    recipient_emails: z
      .array(z.email())
      .meta({ description: 'The array of email addresses to add or find.' }),
  })
  .meta({ examples: [{ recipient_emails: ['test1@example.com', 'test2@example.com'] }] })

export type SuppressionsRequest = z.infer<typeof SuppressionsRequestSchema>

export const ToEmailArraySchema = z
  .array(
    z.object({
      email: z.email().meta({ description: "The intended recipient's email address." }),
      name: z.string().meta({ description: "The intended recipient's name." }).exactOptional(),
    }),
  )
  .meta({ examples: [[{ email: 'john_doe@example.com', name: 'John Doe' }]] })

export type ToEmailArray = z.infer<typeof ToEmailArraySchema>

export const TransactionalTemplateWarningSchema = z
  .object({
    message: z.string().meta({ description: 'Warning message for the user' }).exactOptional(),
  })
  .meta({ examples: [{ message: 'A sample warning message.' }] })

export type TransactionalTemplateWarning = z.infer<typeof TransactionalTemplateWarningSchema>

export const TransactionalTemplatesVersionOutputLeanSchema = z.object({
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

export type TransactionalTemplateVersionCreate = z.infer<
  typeof TransactionalTemplateVersionCreateSchema
>

export const TransactionalTemplateVersionOutputSchema = z.intersection(
  z.intersection(
    z.object({ warnings: z.array(TransactionalTemplateWarningSchema).exactOptional() }),
    TransactionalTemplateVersionCreateSchema,
  ),
  TransactionalTemplatesVersionOutputLeanSchema,
)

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

export type VerifiedSenderResponseSchema = z.infer<typeof VerifiedSenderResponseSchemaSchema>

export const WebhookSchema = z.object({
  nonce: z
    .string()
    .min(8)
    .max(32)
    .meta({ description: 'The one time nonce to use when "signature" is "hmac-sha1"' }),
  url: z.string().meta({ description: 'The URL to invoke in the webhook' }),
})

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhooksEventWebhookRequestSchema = z.object({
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

export type WebhooksEventWebhookRequest = z.infer<typeof WebhooksEventWebhookRequestSchema>

export const TraitAuthorizationHeaderAuthorizationParamsSchema = z
  .string()
  .default('Bearer <<YOUR_API_KEY_HERE>>')
export const TraitAutomationQueryParamsGroupByParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.literal('step_id')),
  ),
)
export const TraitAutomationQueryParamsStepIdsParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
  ),
)
export const TraitBaseParamsAggregatedByParamsSchema = z.enum(['day', 'total']).default('total')
export const TraitBaseParamsEndDateParamsSchema = z.iso.date().default('')
export const TraitBaseParamsStartDateParamsSchema = z.iso.date().default('')
export const TraitBaseParamsTimezoneParamsSchema = z.string().default('UTC')
export const TraitDesignsQueryStringsPageSizeParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0),
  )
  .default(100)
export const TraitDesignsQueryStringsPageTokenParamsSchema = z.string()
export const TraitDesignsQueryStringsSummaryParamsSchema = z.stringbool().default(true)
export const TraitOnBehalfOfSubuserOnBehalfOfParamsSchema = z
  .string()
  .default(
    "The subuser's username. This header generates the API call as if the subuser account was making the call.",
  )
export const TraitPaginationPageSizeParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(100),
  )
  .default(50)
export const TraitPaginationPageTokenParamsSchema = z.string()
export const TraitSinglesendQueryParams2AbPhaseIdParamsSchema = z.enum(['test', 'send'])
export const TraitSinglesendQueryParams2AbVariationIdParamsSchema = z.uuid()
export const TraitSinglesendQueryParams2GroupByParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.enum(['ab_variation', 'ab_phase'])),
  ),
)
export const TraitSinglesendQueryParamsGroupByParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.enum(['ab_variation', 'ab_phase'])),
  ),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetAggregatedByParamsSchema = z.enum([
  'day',
  'week',
  'month',
])
export const TraitStatsAdvancedQueryStringsLimitOffsetEndDateParamsSchema = z.string()
export const TraitStatsAdvancedQueryStringsLimitOffsetLimitParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetOffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetStartDateParamsSchema = z.string()
export const TraitStatsAdvancedStatsBaseQueryStringsAggregatedByParamsSchema = z.enum([
  'day',
  'week',
  'month',
])
export const TraitStatsAdvancedStatsBaseQueryStringsEndDateParamsSchema = z.string()
export const TraitStatsAdvancedStatsBaseQueryStringsStartDateParamsSchema = z.string()

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const DELETEContactdbListsListIdBodyRequestBody = {
  content: { 'application/json': { schema: { nullable: true } } },
}
export const CreateIntegrationRequestRequestBody = {
  content: { 'application/json': { schema: CreateIntegrationRequestSchema } },
}
export const DesignDuplicateInputRequestBody = {
  content: { 'application/json': { schema: DesignDuplicateInputSchema } },
}
export const MonitorRequestBody = { content: { 'application/json': { schema: MonitorSchema } } }
export const ParseSettingRequestBody = {
  content: { 'application/json': { schema: ParseSettingSchema } },
}
export const SegmentWriteV2RequestBody = {
  content: { 'application/json': { schema: SegmentWriteV2Schema } },
}
export const SinglesendRequestRequestBody = {
  content: { 'application/json': { schema: SinglesendRequestSchema } },
}
export const SuppressionsRequestRequestBody = {
  content: { 'application/json': { schema: SuppressionsRequestSchema } },
}
export const TransactionalTemplateVersionCreateRequestBody = {
  content: { 'application/json': { schema: TransactionalTemplateVersionCreateSchema } },
}
export const VerifiedSenderRequestSchemaRequestBody = {
  content: { 'application/json': { schema: VerifiedSenderRequestSchemaSchema } },
}

export const TraitApiKeysErrors400Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitApiKeysErrors403Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitApiKeysErrors404Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitCancelScheduledSendsErrors400Response = {
  content: {
    'application/json': {
      schema: z.object({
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
    },
  },
  description: '',
}
export const TraitErrorResponse400Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitErrors400Response = {
  content: { 'application/json': { schema: ErrorsSegV2Schema } },
  description: '',
}
export const TraitErrors404Response = { description: '' }
export const TraitErrors500Response = { description: '' }
export const TraitGlobalErrors401Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitGlobalErrors403Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitGlobalErrors404Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitGlobalErrors500Response = {
  content: {
    'application/json': {
      schema: z.object({
        errors: z.array(z.object({ message: z.string().exactOptional() })).exactOptional(),
      }),
    },
  },
  description: '',
}
export const TraitMailSendErrors400Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitMailSendErrors413Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitMakoErrorResponse400Response = {
  content: {
    'application/json': {
      schema: z.object({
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
    },
  },
  description: '',
}
export const TraitMakoErrorResponse401Response = {
  content: {
    'application/json': {
      schema: z.object({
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
    },
  },
  description: '',
}
export const TraitMakoErrorResponse403Response = {
  content: {
    'application/json': {
      schema: z.object({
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
    },
  },
  description: '',
}
export const TraitMakoErrorResponse404Response = {
  content: {
    'application/json': {
      schema: z.object({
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
    },
  },
  description: '',
}
export const TraitMakoErrorResponse500Response = {
  content: {
    'application/json': {
      schema: z.object({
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
    },
  },
  description: '',
}
export const TraitPagination200Response = {
  content: {
    'application/json': { schema: z.object({ _metadata: MetadataSchema.exactOptional() }) },
  },
  description: '',
}
export const TraitSingleSignOnErrorsTrait400Response = {
  content: { 'application/json': { schema: SsoErrorResponseSchema } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait401Response = {
  content: { 'application/json': { schema: SsoErrorResponseSchema } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait403Response = {
  content: { 'application/json': { schema: SsoErrorResponseSchema } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait429Response = {
  content: { 'application/json': { schema: SsoErrorResponseSchema } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait500Response = {
  content: { 'application/json': { schema: SsoErrorResponseSchema } },
  description: '',
}

export const getAccessSettingsActivityHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    result: z
      .array(
        z.object({
          allowed: z
            .boolean()
            .meta({
              description: 'Indicates if the IP address was granted access to the account.',
            }),
          auth_method: z
            .string()
            .meta({ description: 'The authentication method used when attempting access.' }),
          first_at: z
            .int()
            .meta({
              description: 'A Unix timestamp indicating when the first access attempt was made.',
            }),
          ip: z.string().meta({ description: 'The IP addressed used during the access attempt.' }),
          last_at: z
            .int()
            .meta({
              description:
                'A Unix timestamp indicating when the most recent access attempt was made',
            }),
          location: z
            .string()
            .meta({
              description: 'The geographic location from which the access attempt originated.',
            }),
        }),
      )
      .meta({
        description: 'An array containing the IPs that recently attempted to access your account.',
      }),
  }),
})

export const getAccessSettingsWhitelistHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: IpAccessResponseSchema,
})

export const postAccessSettingsWhitelistHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      ips: z
        .array(
          z.object({
            ip: z.string().meta({ description: 'An IP address that you want to allow.' }),
          }),
        )
        .meta({ description: 'An array containing the IP(s) you want to allow.' }),
    })
    .meta({
      examples: [{ ips: [{ ip: '192.168.1.1' }, { ip: '192.*.*.*' }, { ip: '192.168.1.3/32' }] }],
    }),
  response: IpAccessResponseSchema,
})

export const deleteAccessSettingsWhitelistHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      ids: z
        .array(z.int())
        .meta({
          description:
            'An array of the IDs of the IP address that you want to remove from your allow list.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ ids: [1, 2, 3] }] }),
  response: z.object({}),
})

export const getAccessSettingsWhitelistRuleIdHandler = defineHandler({
  param: z.object({ rule_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: IpAccessResponseSchema,
})

export const deleteAccessSettingsWhitelistRuleIdHandler = defineHandler({
  param: z.object({ rule_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getAlertsHandler = defineHandler({
  header: z.object({
    authorization: z.string().exactOptional(),
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z
    .array(
      z.object({
        created_at: z
          .int()
          .meta({ description: 'A Unix timestamp indicating when the alert was created.' }),
        email_to: z
          .string()
          .meta({ description: 'The email address that the alert will be sent to.' }),
        frequency: z
          .string()
          .meta({
            description:
              'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
          })
          .exactOptional(),
        id: z.int().meta({ description: 'The ID of the alert.' }),
        percentage: z
          .int()
          .meta({
            description:
              'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
          })
          .exactOptional(),
        type: z
          .enum(['usage_limit', 'stats_notification'])
          .meta({ description: 'The type of alert.' }),
        updated_at: z
          .int()
          .meta({ description: 'A Unix timestamp indicating when the alert was last modified.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'The list of alerts.' }),
})

export const postAlertsHandler = defineHandler({
  header: z.object({
    authorization: z.string().exactOptional(),
    'on-behalf-of': z.string().exactOptional(),
  }),
  json: z
    .object({
      email_to: z
        .email()
        .nullable()
        .meta({
          description: 'The email address the alert will be sent to.\nExample: test@example.com',
        }),
      frequency: z
        .string()
        .meta({
          description:
            'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
        })
        .exactOptional(),
      percentage: z
        .int()
        .meta({
          description:
            'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
        })
        .exactOptional(),
      type: z
        .enum(['stats_notification', 'usage_limit'])
        .meta({
          description:
            'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
        }),
    })
    .meta({
      examples: [
        { email_to: 'example@example.com', frequency: 'daily', type: 'stats_notification' },
      ],
    }),
  response: z.object({
    created_at: z
      .int()
      .meta({ description: 'A Unix timestamp indicating when the alert was created.' }),
    email_to: z.email().meta({ description: 'The email address that the alert will be sent to.' }),
    frequency: z
      .string()
      .meta({
        description:
          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
      })
      .exactOptional(),
    id: z.int().meta({ description: 'The ID of the alert.' }),
    percentage: z
      .int()
      .meta({
        description:
          '"If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
      })
      .exactOptional(),
    type: z.string().meta({ description: 'The type of alert.' }),
    updated_at: z
      .int()
      .meta({ description: 'A Unix timestamp indicating when the alert was last modified.' }),
  }),
})

export const getAlertsAlertIdHandler = defineHandler({
  param: z.object({
    alert_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    authorization: z.string().exactOptional(),
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    created_at: z
      .int()
      .meta({ description: 'A Unix timestamp indicating when the alert was created.' }),
    email_to: z.string().meta({ description: 'The email address that the alert will be sent to.' }),
    frequency: z
      .string()
      .meta({
        description:
          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
      })
      .exactOptional(),
    id: z.int().meta({ description: 'The ID of the alert.' }),
    percentage: z
      .int()
      .meta({
        description:
          'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
      })
      .exactOptional(),
    type: z.enum(['usage_alert', 'stats_notification']).meta({ description: 'The type of alert.' }),
    updated_at: z
      .int()
      .meta({ description: 'A Unix timestamp indicating when the alert was last modified.' }),
  }),
})

export const deleteAlertsAlertIdHandler = defineHandler({
  param: z.object({
    alert_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const patchAlertsAlertIdHandler = defineHandler({
  param: z.object({
    alert_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      email_to: z
        .string()
        .meta({
          description:
            'The new email address you want your alert to be sent to.\nExample: test@example.com',
        })
        .exactOptional(),
      frequency: z
        .string()
        .meta({
          description:
            'The new frequency at which to send the stats_notification alert.\nExample: monthly',
        })
        .exactOptional(),
      percentage: z
        .int()
        .meta({
          description:
            'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ email_to: 'example@example.com' }] }),
  response: z.object({
    created_at: z
      .int()
      .meta({ description: 'A Unix timestamp indicating when the alert was created.' }),
    email_to: z.string().meta({ description: 'The email address that the alert will be sent to.' }),
    frequency: z
      .string()
      .meta({
        description:
          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
      })
      .exactOptional(),
    id: z.int().meta({ description: 'The ID of the alert.' }),
    percentage: z
      .int()
      .meta({
        description:
          'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
      })
      .exactOptional(),
    type: z.enum(['usage_alert', 'stats_notification']).meta({ description: 'The type of alert.' }),
    updated_at: z
      .int()
      .meta({ description: 'A Unix timestamp indicating when the alert was last modified.' }),
  }),
})

export const getApiKeysHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({ result: z.array(ApiKeyNameIdSchema).exactOptional() }),
})

export const postApiKeysHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      name: z.string().meta({ description: 'The name you will use to describe this API Key.' }),
      scopes: z
        .array(z.string())
        .meta({ description: 'The individual permissions that you are giving to this API Key.' })
        .exactOptional(),
    })
    .meta({
      examples: [{ name: 'My API Key', scopes: ['mail.send', 'alerts.create', 'alerts.read'] }],
    }),
  response: z.object({
    api_key: z.string().exactOptional(),
    api_key_id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    scopes: z.array(z.string()).exactOptional(),
  }),
})

export const getApiKeysApiKeyIdHandler = defineHandler({
  param: z.object({ api_key_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({ result: z.array(ApiKeyNameIdScopesSchema).exactOptional() }),
})

export const putApiKeysApiKeyIdHandler = defineHandler({
  param: z.object({ api_key_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({ name: z.string(), scopes: z.array(z.string()).exactOptional() })
    .meta({
      examples: [{ name: 'Profiles key', scopes: ['user.profile.read', 'user.profile.update'] }],
    }),
  response: ApiKeyNameIdScopesSchema,
})

export const deleteApiKeysApiKeyIdHandler = defineHandler({
  param: z.object({ api_key_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
})

export const patchApiKeysApiKeyIdHandler = defineHandler({
  param: z.object({ api_key_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({ name: z.string().meta({ description: 'The new name of the API Key.' }) })
    .meta({ examples: [{ name: 'A New Hope' }] }),
  response: ApiKeyNameIdSchema,
})

export const getAsmGroupsHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(SuppressionGroupSchema),
})

export const postAsmGroupsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: SuppressionGroupRequestBaseSchema,
  response: z.object({
    description: z.string().meta({ description: 'A brief description of the suppression group.' }),
    id: z.int().meta({ description: 'The ID of the suppression group.' }),
    is_default: z
      .boolean()
      .meta({ description: 'Indicates if this is the default suppression group.' }),
    name: z.string().meta({ description: 'The name of the suppression group.' }),
  }),
})

export const getAsmGroupsGroupIdHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.intersection(
    SuppressionGroupRequestBaseSchema,
    z.object({
      id: z.int().meta({ description: 'The ID of the suppression group.' }),
      last_email_sent_at: z.string().nullable().exactOptional(),
      unsubscribes: z
        .int()
        .meta({ description: 'The number of unsubscribes, or suppressions, in this group.' })
        .exactOptional(),
    }),
  ),
})

export const deleteAsmGroupsGroupIdHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const patchAsmGroupsGroupIdHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: SuppressionGroupRequestBaseSchema.meta({
    examples: [
      {
        description: 'Suggestions for items our users might like.',
        id: 103,
        name: 'Item Suggestions',
      },
    ],
  }),
  response: SuppressionGroupSchema,
})

export const getAsmGroupsGroupIdSuppressionsHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z
    .array(z.email())
    .meta({ description: 'The list of email addresses belonging to the given suppression group.' }),
})

export const postAsmGroupsGroupIdSuppressionsHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: SuppressionsRequestSchema,
  response: z.object({
    recipient_emails: z
      .array(z.email())
      .meta({ description: 'The email addresses you added to the unsubscribe group' })
      .exactOptional(),
  }),
})

export const postAsmGroupsGroupIdSuppressionsSearchHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: SuppressionsRequestSchema,
  response: z
    .array(z.email())
    .meta({
      description: 'The email address from your search that do exist in the suppression group.',
    }),
})

export const deleteAsmGroupsGroupIdSuppressionsEmailHandler = defineHandler({
  param: z.object({ group_id: z.string(), email: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.any().nullable(),
})

export const getAsmSuppressionsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      created_at: z
        .int()
        .meta({ description: 'A UNIX timestamp indicating when the suppression was created.' }),
      email: z.string().meta({ description: 'The email address that was suppressed.' }),
      group_id: z
        .int()
        .meta({
          description: 'The id of the suppression group that this email address belongs to.',
        }),
      group_name: z
        .string()
        .meta({
          description: 'The name of the suppression group that this email address belongs to.',
        }),
    }),
  ),
})

export const postAsmSuppressionsGlobalHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: SuppressionsRequestSchema,
  response: z.object({
    recipient_emails: z
      .array(z.email())
      .meta({ description: 'The email addresses that are globally suppressed' }),
  }),
})

export const getAsmSuppressionsGlobalEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    recipient_email: z
      .email()
      .meta({
        description:
          'The email address that is globally suppressed. This will be an empty object if the email address you included in your call is not globally suppressed.',
      }),
  }),
})

export const deleteAsmSuppressionsGlobalEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getAsmSuppressionsEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    suppressions: z
      .array(
        z.object({
          description: z
            .string()
            .meta({ description: 'The description of the suppression group.' }),
          id: z.int().meta({ description: 'The id of the suppression group.' }),
          is_default: z
            .boolean()
            .meta({ description: 'Indicates if the suppression group  is set as the default.' }),
          name: z.string().meta({ description: 'The name of the suppression group.' }),
          suppressed: z
            .boolean()
            .meta({
              description: 'Indicates if the given email address is suppressed for this group.',
            }),
        }),
      )
      .meta({ description: 'The array of suppression groups.' }),
  }),
})

export const getBrowsersStatsHandler = defineHandler({
  query: z.object({
    browsers: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
    start_date: z.string(),
    end_date: z.string().exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      date: z
        .string()
        .meta({ description: 'The date that the statistics were gathered.' })
        .exactOptional(),
      stats: z
        .array(
          z.object({
            metrics: AdvancedStatsClicksSchema.exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the specific segmentation.' })
              .exactOptional(),
            type: z.string().meta({ description: 'The type of segmentation.' }).exactOptional(),
          }),
        )
        .meta({ description: 'The list of statistics.' })
        .exactOptional(),
    }),
  ),
})

export const getCampaignsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({ result: z.array(CampaignResponseSchema).exactOptional() }),
})

export const postCampaignsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: CampaignRequestSchema,
  response: CampaignResponseSchema,
})

export const getCampaignsCampaignIdHandler = defineHandler({
  param: z.object({
    campaign_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    categories: z.array(z.string()).exactOptional(),
    custom_unsubscribe_url: z.string().exactOptional(),
    html_content: z.string().exactOptional(),
    id: z.int().exactOptional(),
    ip_pool: z.string().exactOptional(),
    list_ids: z.array(z.int()).exactOptional(),
    plain_content: z.string().exactOptional(),
    segment_ids: z.array(z.int()).exactOptional(),
    sender_id: z.int().exactOptional(),
    status: z.string().exactOptional(),
    subject: z.string().exactOptional(),
    suppression_group_id: z.int().exactOptional(),
    title: z.string().exactOptional(),
  }),
})

export const deleteCampaignsCampaignIdHandler = defineHandler({
  param: z.object({
    campaign_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.any().nullable(),
})

export const patchCampaignsCampaignIdHandler = defineHandler({
  param: z.object({
    campaign_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      categories: z
        .array(z.string())
        .meta({ description: 'The categories you want to tag on this campaign.' }),
      html_content: z.string().meta({ description: 'The HTML content of this campaign.' }),
      plain_content: z.string().meta({ description: 'The plain content of this campaign.' }),
      subject: z.string().meta({ description: 'The subject line for your campaign.' }),
      title: z.string().meta({ description: 'The title of the campaign.' }),
    })
    .meta({
      examples: [
        {
          categories: ['summer line'],
          html_content:
            '<html><head><title></title></head><body><p>Check out our summer line!</p></body></html>',
          plain_content: 'Check out our summer line!',
          subject: 'New Products for Summer!',
          title: 'May Newsletter',
        },
      ],
    }),
  response: CampaignResponseSchema,
})

export const getCampaignsCampaignIdSchedulesHandler = defineHandler({
  param: z.object({
    campaign_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    send_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  }),
})

export const postCampaignsCampaignIdSchedulesHandler = defineHandler({
  param: z.object({
    campaign_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      send_at: z
        .int()
        .meta({
          description:
            'The unix timestamp for the date and time you would like your campaign to be sent out.',
        }),
    })
    .meta({ examples: [{ send_at: 1489771528 }] }),
  response: z.object({
    id: z.int().meta({ description: 'The campaign ID.' }),
    send_at: z.int().meta({ description: 'The date time you scheduled your campaign to be sent.' }),
    status: z.literal('Scheduled').meta({ description: 'The status of your campaign.' }),
  }),
})

export const deleteCampaignsCampaignIdSchedulesHandler = defineHandler({
  param: z.object({
    campaign_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.any().nullable(),
})

export const patchCampaignsCampaignIdSchedulesHandler = defineHandler({
  param: z.object({
    campaign_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      send_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    })
    .meta({ examples: [{ send_at: 1489451436 }] }),
  response: z.object({
    id: z.int().meta({ description: 'The campaign ID' }),
    send_at: z.int().meta({ description: 'The unix timestamp to send the campaign.' }),
    status: z.string().meta({ description: 'The status of the schedule.' }),
  }),
})

export const postCampaignsCampaignIdSchedulesNowHandler = defineHandler({
  param: z.object({
    campaign_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    status: z.string(),
  }),
})

export const postCampaignsCampaignIdSchedulesTestHandler = defineHandler({
  param: z.object({
    campaign_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      to: z
        .email()
        .meta({ description: 'The email address that should receive the test campaign.' }),
    })
    .meta({ examples: [{ to: 'your.email@example.com' }] }),
  response: z.object({ to: z.string() }),
})

export const getCategoriesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
    category: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      category: z.string().meta({ description: 'A category used to group emails by broad topic.' }),
    }),
  ),
})

export const getCategoriesStatsHandler = defineHandler({
  query: z.object({
    start_date: z.string(),
    end_date: z.string().exactOptional(),
    categories: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(500),
      )
      .default(500)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(CategoryStatsSchema),
})

export const getCategoriesStatsSumsHandler = defineHandler({
  query: z.object({
    sort_by_metric: z.string().default('delivered').exactOptional(),
    sort_by_direction: z.enum(['desc', 'asc']).default('desc').exactOptional(),
    start_date: z.string(),
    end_date: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(5)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: CategoryStatsSchema,
})

export const getClientsStatsHandler = defineHandler({
  query: z.object({
    start_date: z.string(),
    end_date: z.string().exactOptional(),
    aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      date: z
        .string()
        .meta({ description: 'The date that the statistics were gathered.' })
        .exactOptional(),
      stats: z
        .array(
          z.object({
            metrics: AdvancedStatsOpensSchema.exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the specific segmentation.' })
              .exactOptional(),
            type: z.string().meta({ description: 'The type of segmentation.' }).exactOptional(),
          }),
        )
        .meta({ description: 'The list of statistics.' })
        .exactOptional(),
    }),
  ),
})

export const getClientsClientTypeStatsHandler = defineHandler({
  param: z.object({ client_type: z.enum(['phone', 'tablet', 'webmail', 'desktop']) }),
  query: z.object({
    start_date: z.string(),
    end_date: z.string().exactOptional(),
    aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      date: z
        .string()
        .meta({ description: 'The date that the statistics were gathered.' })
        .exactOptional(),
      stats: z
        .array(
          z.object({
            metrics: AdvancedStatsOpensSchema.exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the specific segmentation.' })
              .exactOptional(),
            type: z.string().meta({ description: 'The type of segmentation.' }).exactOptional(),
          }),
        )
        .meta({ description: 'The list of statistics.' })
        .exactOptional(),
    }),
  ),
})

export const getContactdbCustomFieldsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({ custom_fields: z.array(ContactdbCustomFieldWithIdSchema) }),
})

export const postContactdbCustomFieldsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({ name: z.string().exactOptional(), type: z.string().exactOptional() })
    .meta({ examples: [{ name: 'pet', type: 'text' }] }),
  response: ContactdbCustomFieldWithIdSchema,
})

export const getContactdbCustomFieldsCustomFieldIdHandler = defineHandler({
  param: z.object({
    custom_field_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: ContactdbCustomFieldWithIdSchema,
})

export const deleteContactdbCustomFieldsCustomFieldIdHandler = defineHandler({
  param: z.object({
    custom_field_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: GlobalErrorResponseSchemaSchema,
})

export const getContactdbListsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({ lists: z.array(ContactdbListSchema) }),
})

export const postContactdbListsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z.object({ name: z.string() }).meta({ examples: [{ name: 'your list name' }] }),
  response: ContactdbListSchema,
})

export const deleteContactdbListsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z.array(z.int()).meta({ examples: [[1, 2, 3, 4]] }),
  response: z.any().nullable(),
})

export const getContactdbListsListIdHandler = defineHandler({
  param: z.object({ list_id: z.string() }),
  query: z.object({
    list_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: ContactdbListSchema,
})

export const deleteContactdbListsListIdHandler = defineHandler({
  param: z.object({ list_id: z.string() }),
  query: z.object({
    delete_contacts: z
      .stringbool()
      .pipe(z.union([z.literal(true), z.literal(false)]))
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z.any().nullable(),
  response: z.any().nullable(),
})

export const patchContactdbListsListIdHandler = defineHandler({
  param: z.object({ list_id: z.string() }),
  query: z.object({
    list_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({ name: z.string().meta({ description: 'The new name for your list. ' }) })
    .meta({ examples: [{ name: 'newlistname' }] }),
  response: z.object({
    id: z.int().meta({ description: 'The ID of the list' }).exactOptional(),
    name: z.string().meta({ description: 'The new name for the list' }).exactOptional(),
    recipient_count: z
      .int()
      .meta({ description: 'The number of recipients on the list' })
      .exactOptional(),
  }),
})

export const getContactdbListsListIdRecipientsHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    list_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({ recipients: z.array(ContactdbRecipientSchema).exactOptional() }),
})

export const postContactdbListsListIdRecipientsHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z.array(z.int()).meta({ examples: [['recipient_id1', 'recipient_id2']] }),
  response: z.any().nullable(),
})

export const postContactdbListsListIdRecipientsRecipientIdHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    recipient_id: z.string(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.any().nullable(),
})

export const deleteContactdbListsListIdRecipientsRecipientIdHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    recipient_id: z.string(),
  }),
  query: z.object({
    list_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    recipient_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z.any().nullable(),
  response: z.any().nullable(),
})

export const getContactdbRecipientsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({ recipients: z.array(z.object({})) }),
})

export const postContactdbRecipientsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .array(
      z.object({
        age: z.int().exactOptional(),
        email: z.email().meta({ description: 'The email address of the recipient.' }),
        first_name: z
          .string()
          .meta({ description: 'The first name of the recipient.' })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: 'The last name of the recipient.' })
          .exactOptional(),
      }),
    )
    .meta({
      examples: [
        [
          { age: 25, email: 'example@example.com', first_name: '', last_name: 'User' },
          { age: 25, email: 'example2@example.com', first_name: 'Example', last_name: 'User' },
        ],
      ],
    }),
  response: ContactdbRecipientResponseSchema,
})

export const deleteContactdbRecipientsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z.array(z.string()).meta({ examples: [['recipient_id1', 'recipient_id2']] }),
  response: z.object({}),
})

export const patchContactdbRecipientsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .array(
      z.object({
        email: z.email(),
        first_name: z
          .string()
          .meta({
            description:
              'The first name of the recipient. This is one of the default custom fields.',
          })
          .exactOptional(),
        last_name: z
          .string()
          .meta({
            description:
              'The last name of the recipient. This is one of the default custom fields.',
          })
          .exactOptional(),
      }),
    )
    .meta({ examples: [[{ email: 'jones@example.com', first_name: 'Guy', last_name: 'Jones' }]] }),
  response: ContactdbRecipientResponseSchema,
})

export const getContactdbRecipientsBillableCountHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: ContactdbRecipientCountSchema,
})

export const getContactdbRecipientsCountHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: ContactdbRecipientCountSchema,
})

export const getContactdbRecipientsSearchHandler = defineHandler({
  query: z.object({ '{field_name}': z.string().exactOptional() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({ recipients: z.array(ContactdbRecipientSchema).exactOptional() }),
})

export const postContactdbRecipientsSearchHandler = defineHandler({
  json: z.object({ conditions: z.array(z.any()), list_id: z.int32() }).meta({
    examples: [
      {
        conditions: [
          { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
          { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
          { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
          { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
        ],
        list_id: -27497588,
      },
    ],
  }),
  response: z.object({
    recipient_count: z.int().exactOptional(),
    recipients: z
      .array(
        z.object({
          created_at: z.int().exactOptional(),
          custom_fields: z
            .array(
              z.object({
                id: z.int().exactOptional(),
                name: z.string().exactOptional(),
                type: z.string().exactOptional(),
                value: z.union([z.int(), z.string()]).exactOptional(),
              }),
            )
            .exactOptional(),
          email: z.string().exactOptional(),
          first_name: z.string().exactOptional(),
          id: z.string().exactOptional(),
          last_clicked: z.int().exactOptional(),
          last_emailed: z.int().exactOptional(),
          last_opened: z.int().exactOptional(),
          updated_at: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getContactdbRecipientsRecipientIdHandler = defineHandler({
  param: z.object({ recipient_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: ContactdbRecipientSchema,
})

export const deleteContactdbRecipientsRecipientIdHandler = defineHandler({
  param: z.object({ recipient_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getContactdbRecipientsRecipientIdListsHandler = defineHandler({
  param: z.object({ recipient_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({ lists: z.array(ContactdbListSchema).exactOptional() }),
})

export const getContactdbReservedFieldsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    reserved_fields: z
      .array(z.object({ name: z.string().exactOptional(), type: z.string().exactOptional() }))
      .exactOptional(),
  }),
})

export const getContactdbSegmentsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({ segments: z.array(ContactdbSegmentsSchema) }),
})

export const postContactdbSegmentsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: ContactdbSegmentsSchema,
  response: ContactdbSegmentsWithIdSchema,
})

export const getContactdbSegmentsSegmentIdHandler = defineHandler({
  param: z.object({ segment_id: z.string() }),
  query: z.object({
    segment_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: ContactdbSegmentsSchema,
})

export const deleteContactdbSegmentsSegmentIdHandler = defineHandler({
  param: z.object({ segment_id: z.string() }),
  query: z.object({ delete_contacts: z.stringbool().exactOptional() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z.any().nullable(),
  response: z.any().nullable(),
})

export const patchContactdbSegmentsSegmentIdHandler = defineHandler({
  param: z.object({ segment_id: z.string() }),
  query: z.object({ segment_id: z.string().exactOptional() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      conditions: z
        .array(ContactdbSegmentsConditionsSchema)
        .meta({ description: 'The conditions by which this segment should be created.' })
        .exactOptional(),
      list_id: z
        .number()
        .meta({ description: 'The list ID you would like this segment to be built from.' })
        .exactOptional(),
      name: z.string(),
    })
    .meta({
      examples: [
        {
          conditions: [{ and_or: '', field: 'last_name', operator: 'eq', value: 'Miller' }],
          list_id: 5,
          name: 'The Millers',
        },
      ],
    }),
  response: ContactdbSegmentsSchema,
})

export const getContactdbSegmentsSegmentIdRecipientsHandler = defineHandler({
  param: z.object({
    segment_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({ recipients: z.array(ContactdbRecipientSchema) }),
})

export const getContactdbStatusHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    status: z
      .array(
        z.object({
          '': z.string().exactOptional(),
          id: z
            .string()
            .default('')
            .meta({
              description:
                'Valid values are "worker_delay" and "worker_delay_seconds" (the second value appears only if "worker_delay" has a value of "delayed").',
            })
            .exactOptional(),
          value: z
            .string()
            .default('')
            .meta({
              description:
                'Valid values for the ID "worker_delay" are "OK" or "Delayed". Valid values for the ID "worker_delay_seconds" is the time of delay to upload.',
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getDesignsHandler = defineHandler({
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(100)
      .exactOptional(),
    page_token: z.string().exactOptional(),
    summary: z.stringbool().default(true).exactOptional(),
  }),
  response: z.object({
    _metadata: MetadataSchema.exactOptional(),
    result: z.array(DesignOutputSummarySchema).exactOptional(),
  }),
})

export const postDesignsHandler = defineHandler({
  json: DesignInputSchema,
  response: DesignOutputSchema,
})

export const getDesignsPreBuiltsHandler = defineHandler({
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(100)
      .exactOptional(),
    page_token: z.string().exactOptional(),
    summary: z.stringbool().default(true).exactOptional(),
  }),
  response: z.object({
    _metadata: MetadataSchema.exactOptional(),
    result: z.array(DesignOutputSummarySchema).exactOptional(),
  }),
})

export const getDesignsPreBuiltsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: DesignOutputSchema,
})

export const postDesignsPreBuiltsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: DesignDuplicateInputSchema,
  response: DesignOutputSchema,
})

export const getDesignsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: DesignOutputSchema,
})

export const postDesignsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: DesignDuplicateInputSchema,
  response: DesignOutputSchema,
})

export const deleteDesignsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({}),
})

export const patchDesignsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z
    .object({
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
      html_content: z
        .string()
        .max(1048576)
        .meta({ description: 'The HTML content of the Design.' })
        .exactOptional(),
      name: z
        .string()
        .max(100)
        .default('My Design')
        .meta({ description: 'Name of the Design.' })
        .exactOptional(),
      plain_content: z
        .string()
        .max(1048576)
        .default('<generated from html_content if left empty>')
        .meta({ description: 'Plain text content of the Design.' })
        .exactOptional(),
      subject: z.string().max(5000).meta({ description: 'Subject of the Design.' }).exactOptional(),
    })
    .meta({
      examples: [
        {
          categories: ['promotions'],
          generate_plain_content: false,
          html_content:
            '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">\n<html data-editor-version="2" class="sg-campaigns" xmlns="http://www.w3.org/1999/xhtml">\n    <head>\n      <meta http-equiv="Content-Type" content="text/html; charset=utf-8">\n      <meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1">\n      <!--[if !mso]><!-->\n      <meta http-equiv="X-UA-Compatible" content="IE=Edge">\n      <!--<![endif]-->\n      <!--[if (gte mso 9)|(IE)]>\n      <xml>\n        <o:OfficeDocumentSettings>\n          <o:AllowPNG/>\n          <o:PixelsPerInch>96</o:PixelsPerInch>\n        </o:OfficeDocumentSettings>\n      </xml>\n      <![endif]-->\n      <!--[if (gte mso 9)|(IE)]>\n  <style type="text/css">\n    body {width: 600px;margin: 0 auto;}\n    table {border-collapse: collapse;}\n    table, td {mso-table-lspace: 0pt;mso-table-rspace: 0pt;}\n    img {-ms-interpolation-mode: bicubic;}\n  </style>\n<![endif]-->\n      <style type="text/css">\n    body, p, div {\n      font-family: arial,helvetica,sans-serif;\n      font-size: 14px;\n    }\n    body {\n      color: #000000;\n    }\n    body a {\n      color: #1188E6;\n      text-decoration: none;\n    }\n    p { margin: 0; padding: 0; }\n    table.wrapper {\n      width:100% !important;\n      table-layout: fixed;\n      -webkit-font-smoothing: antialiased;\n      -webkit-text-size-adjust: 100%;\n      -moz-text-size-adjust: 100%;\n      -ms-text-size-adjust: 100%;\n    }\n    img.max-width {\n      max-width: 100% !important;\n    }\n    .column.of-2 {\n      width: 50%;\n    }\n    .column.of-3 {\n      width: 33.333%;\n    }\n    .column.of-4 {\n      width: 25%;\n    }\n    ul ul ul ul  {\n      list-style-type: disc !important;\n    }\n    ol ol {\n      list-style-type: lower-roman !important;\n    }\n    ol ol ol {\n      list-style-type: lower-latin !important;\n    }\n    ol ol ol ol {\n      list-style-type: decimal !important;\n    }\n    @media screen and (max-width:480px) {\n      .preheader .rightColumnContent,\n      .footer .rightColumnContent {\n        text-align: left !important;\n      }\n      .preheader .rightColumnContent div,\n      .preheader .rightColumnContent span,\n      .footer .rightColumnContent div,\n      .footer .rightColumnContent span {\n        text-align: left !important;\n      }\n      .preheader .rightColumnContent,\n      .preheader .leftColumnContent {\n        font-size: 80% !important;\n        padding: 5px 0;\n      }\n      table.wrapper-mobile {\n        width: 100% !important;\n        table-layout: fixed;\n      }\n      img.max-width {\n        height: auto !important;\n        max-width: 100% !important;\n      }\n      a.bulletproof-button {\n        display: block !important;\n        width: auto !important;\n        font-size: 80%;\n        padding-left: 0 !important;\n        padding-right: 0 !important;\n      }\n      .columns {\n        width: 100% !important;\n      }\n      .column {\n        display: block !important;\n        width: 100% !important;\n        padding-left: 0 !important;\n        padding-right: 0 !important;\n        margin-left: 0 !important;\n        margin-right: 0 !important;\n      }\n      .social-icon-column {\n        display: inline-block !important;\n      }\n    }\n  </style>\n      <!--user entered Head Start--><!--End Head user entered-->\n    </head>\n    <body>\n      <center class="wrapper" data-link-color="#1188E6" data-body-style="font-size:14px; font-family:arial,helvetica,sans-serif; color:#000000; background-color:#FFFFFF;">\n        <div class="webkit">\n          <table cellpadding="0" cellspacing="0" border="0" width="100%" class="wrapper" bgcolor="#FFFFFF">\n            <tr>\n              <td valign="top" bgcolor="#FFFFFF" width="100%">\n                <table width="100%" role="content-container" class="outer" align="center" cellpadding="0" cellspacing="0" border="0">\n                  <tr>\n                    <td width="100%">\n                      <table width="100%" cellpadding="0" cellspacing="0" border="0">\n                        <tr>\n                          <td>\n                            <!--[if mso]>\n    <center>\n    <table><tr><td width="600">\n  <![endif]-->\n                                    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px;" align="center">\n                                      <tr>\n                                        <td role="modules-container" style="padding:0px 0px 0px 0px; color:#000000; text-align:left;" bgcolor="#FFFFFF" width="100%" align="left"><table class="module preheader preheader-hide" role="module" data-type="preheader" border="0" cellpadding="0" cellspacing="0" width="100%" style="display: none !important; mso-hide: all; visibility: hidden; opacity: 0; color: transparent; height: 0; width: 0;">\n    <tr>\n      <td role="module-content">\n        <p></p>\n      </td>\n    </tr>\n  </table><table class="module" role="module" data-type="text" border="0" cellpadding="0" cellspacing="0" width="100%" style="table-layout: fixed;" data-muid="41f90842-501c-4f08-96c9-17c0f74cb841" data-mc-module-version="2019-10-22">\n    <tbody>\n      <tr>\n        <td style="padding:18px 0px 18px 0px; line-height:22px; text-align:inherit;" height="100%" valign="top" bgcolor="" role="module-content"><div><div style="font-family: inherit; text-align: inherit">Ahoy, World!</div><div></div></div></td>\n      </tr>\n    </tbody>\n  </table><div data-role="module-unsubscribe" class="module" role="module" data-type="unsubscribe" style="color:#444444; font-size:12px; line-height:20px; padding:16px 16px 16px 16px; text-align:Center;" data-muid="4e838cf3-9892-4a6d-94d6-170e474d21e5"><div class="Unsubscribe--addressLine"><p class="Unsubscribe--senderName" style="font-size:12px; line-height:20px;">{{Sender_Name}}</p><p style="font-size:12px; line-height:20px;"><span class="Unsubscribe--senderAddress">{{Sender_Address}}</span>, <span class="Unsubscribe--senderCity">{{Sender_City}}</span>, <span class="Unsubscribe--senderState">{{Sender_State}}</span> <span class="Unsubscribe--senderZip">{{Sender_Zip}}</span></p></div><p style="font-size:12px; line-height:20px;"><a class="Unsubscribe--unsubscribeLink" href="{{{unsubscribe}}}" target="_blank" style="">Unsubscribe</a> - <a href="{{{unsubscribe_preferences}}}" target="_blank" class="Unsubscribe--unsubscribePreferences" style="">Unsubscribe Preferences</a></p></div></td>\n                                      </tr>\n                                    </table>\n                                    <!--[if mso]>\n                                  </td>\n                                </tr>\n                              </table>\n                            </center>\n                            <![endif]-->\n                          </td>\n                        </tr>\n                      </table>\n                    </td>\n                  </tr>\n                </table>\n              </td>\n            </tr>\n          </table>\n        </div>\n      </center>\n    </body>\n  </html>',
          name: 'Ahoy, World!',
          subject: 'Getting Started',
        },
      ],
    }),
  response: DesignOutputSchema,
})

export const getDevicesStatsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
    start_date: z.string(),
    end_date: z.string().exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      date: z
        .string()
        .meta({ description: 'The date that the statistics were gathered.' })
        .exactOptional(),
      stats: z
        .array(
          z.object({
            metrics: AdvancedStatsOpensSchema.exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the specific segmentation.' })
              .exactOptional(),
            type: z.string().meta({ description: 'The type of segmentation.' }).exactOptional(),
          }),
        )
        .meta({ description: 'The list of statistics.' })
        .exactOptional(),
    }),
  ),
})

export const getGeoStatsHandler = defineHandler({
  query: z.object({
    country: z.enum(['US', 'CA']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
    start_date: z.string(),
    end_date: z.string().exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      date: z
        .string()
        .meta({ description: 'The date that the statistics were gathered.' })
        .exactOptional(),
      stats: z
        .array(
          z.object({
            metrics: AdvancedStatsClicksOpensSchema.exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the specific segmentation.' })
              .exactOptional(),
            type: z.string().meta({ description: 'The type of segmentation.' }).exactOptional(),
          }),
        )
        .meta({ description: 'The list of statistics.' })
        .exactOptional(),
    }),
  ),
})

export const getIpsHandler = defineHandler({
  query: z.object({
    ip: z.string().exactOptional(),
    exclude_whitelabels: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    subuser: z.string().exactOptional(),
    sort_by_direction: z.enum(['desc', 'asc']).exactOptional(),
  }),
  response: z.array(
    z.object({
      assigned_at: z
        .int()
        .nullable()
        .meta({ description: 'The date that the IP address was assigned to the user.' }),
      ip: z.string().meta({ description: 'An IP address.' }),
      pools: z
        .array(z.string())
        .meta({ description: 'The IP pools that this IP has been added to.' }),
      rdns: z
        .string()
        .meta({ description: 'The reverse DNS record for this IP address.' })
        .exactOptional(),
      start_date: z
        .number()
        .nullable()
        .meta({ description: 'The date that the IP address was entered into warmup.' }),
      subusers: z
        .array(z.string())
        .meta({ description: 'The subusers that are able to send email from this IP.' }),
      warmup: z
        .boolean()
        .meta({ description: 'Indicates if this IP address is currently warming up.' }),
      whitelabeled: z
        .boolean()
        .meta({
          description: 'Indicates if this IP address is associated with a reverse DNS record.',
        }),
    }),
  ),
})

export const postIpsHandler = defineHandler({
  json: z
    .object({
      count: z.int().meta({ description: 'The amount of IPs to add to the account.' }),
      subusers: z
        .array(z.string())
        .meta({ description: 'Array of usernames to be assigned a send IP.' })
        .exactOptional(),
      warmup: z
        .boolean()
        .default(false)
        .meta({ description: 'Whether or not to warmup the IPs being added.' })
        .exactOptional(),
    })
    .meta({
      examples: [
        { count: 90323478, subusers: ['subuser1', 'subuser2'], user_can_send: true, warmup: true },
      ],
    }),
  response: z.object({
    ips: z
      .array(
        z.object({
          ip: z.string().meta({ description: 'IP added to account.' }),
          subusers: z
            .array(z.string())
            .meta({ description: 'Array of usernames assigned a send IP.' }),
        }),
      )
      .meta({ description: 'List of IP objects.' }),
    remaining_ips: z
      .int()
      .meta({ description: 'The number of IPs that can still be added to the user.' }),
    warmup: z.boolean().meta({ description: 'Whether or not the IPs are being warmed up.' }),
  }),
})

export const getIpsAssignedHandler = defineHandler({
  response: z.array(
    z.object({
      ip: z.string().meta({ description: 'The IP address.' }),
      pools: z
        .array(z.string())
        .meta({ description: 'The IP pools that this IP address has been added to.' }),
      start_date: z
        .int()
        .meta({ description: 'The start date that this IP address was entered into warmup.' }),
      warmup: z
        .boolean()
        .meta({ description: 'Indicates if this IP address is currently warming up.' }),
    }),
  ),
})

export const getIpsPoolsHandler = defineHandler({ response: z.array(IpPoolResponseSchema) })

export const postIpsPoolsHandler = defineHandler({
  json: z
    .object({ name: z.string().max(64).meta({ description: 'The name of your new IP pool.' }) })
    .meta({ examples: [{ name: 'marketing' }] }),
  response: IpPoolResponseSchema,
})

export const getIpsPoolsPoolNameHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  response: z.object({
    ips: z
      .array(z.string())
      .meta({ description: 'The IP addresses that belong to this pool.' })
      .exactOptional(),
    pool_name: z.string().max(64).meta({ description: 'The name of the IP pool.' }).exactOptional(),
  }),
})

export const putIpsPoolsPoolNameHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  json: z
    .object({
      name: z
        .string()
        .max(64)
        .meta({ description: 'The new name for your IP pool.' })
        .exactOptional(),
    })
    .meta({ examples: [{ name: 'new_pool_name' }] }),
  response: IpPoolResponseSchema,
})

export const deleteIpsPoolsPoolNameHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  response: z.object({}),
})

export const postIpsPoolsPoolNameIpsHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  json: z
    .object({
      ip: z
        .string()
        .meta({ description: 'The IP address that you want to add to the named pool.' })
        .exactOptional(),
    })
    .meta({ examples: [{ ip: '0.0.0.0' }] }),
  response: z.object({
    ip: z.string().meta({ description: 'The IP address.' }),
    pools: z
      .array(z.string())
      .meta({ description: 'The IP pools that this IP address has been added to.' }),
    start_date: z
      .int()
      .meta({
        description:
          'A Unix timestamp indicating when the warmup process began for the added IP address.',
      }),
    warmup: z.boolean().meta({ description: 'Indicates if the IP address is in warmup.' }),
  }),
})

export const deleteIpsPoolsPoolNameIpsIpHandler = defineHandler({
  param: z.object({ pool_name: z.string(), ip: z.string() }),
  response: z.object({}),
})

export const getIpsRemainingHandler = defineHandler({
  response: z.object({
    results: z.array(
      z.object({
        period: z.string().meta({ description: 'The length of time until user can add more IPs.' }),
        price_per_ip: z.number().meta({ description: 'The current cost to add an IP.' }),
        remaining: z
          .int()
          .meta({ description: 'The number of IPs that can still be added to the user.' }),
      }),
    ),
  }),
})

export const getIpsWarmupHandler = defineHandler({ response: IpWarmupResponseSchema })

export const postIpsWarmupHandler = defineHandler({
  json: z
    .object({
      ip: z
        .string()
        .meta({ description: 'The IP address that you want to begin warming up.' })
        .exactOptional(),
    })
    .meta({ examples: [{ ip: '0.0.0.0' }] }),
  response: IpWarmupResponseSchema,
})

export const getIpsWarmupIpAddressHandler = defineHandler({
  param: z.object({ ip_address: z.string() }),
  response: IpWarmupResponseSchema,
})

export const deleteIpsWarmupIpAddressHandler = defineHandler({
  param: z.object({ ip_address: z.string() }),
  response: z.object({}),
})

export const getIpsIpAddressHandler = defineHandler({
  param: z.object({ ip_address: z.string() }),
  response: z.object({
    ip: z.string().meta({ description: 'The IP address.' }),
    pools: z
      .array(z.string())
      .meta({ description: 'The list of IP pools that this IP address belongs to.' }),
    rdns: z.string().meta({ description: 'The reverse DNS record for this IP address.' }),
    start_date: z
      .int()
      .nullable()
      .meta({ description: 'The date that the IP address was entered into warmup.' }),
    subusers: z
      .array(z.string())
      .meta({ description: 'The subusers that can send email using this IP address.' }),
    warmup: z
      .boolean()
      .meta({ description: 'Indicates if this IP address is currently warming up.' }),
    whitelabeled: z
      .boolean()
      .meta({
        description: 'Indicates if this IP address is associated with a reverse DNS record.',
      }),
  }),
})

export const postMailBatchHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: MailBatchIdSchema,
})

export const getMailBatchBatchIdHandler = defineHandler({
  param: z.object({ batch_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: MailBatchIdSchema,
})

export const postMailSendHandler = defineHandler({
  json: z
    .object({
      asm: z
        .object({
          group_id: z
            .int()
            .meta({ description: 'The unsubscribe group to associate with this email.' }),
          groups_to_display: z
            .array(z.int())
            .max(25)
            .meta({
              description:
                'An array containing the unsubscribe groups that you would like to be displayed on the unsubscribe preferences page.',
            })
            .exactOptional(),
        })
        .meta({ description: 'An object allowing you to specify how to handle unsubscribes.' })
        .exactOptional(),
      attachments: z
        .array(
          z.object({
            content: z
              .string()
              .min(1)
              .meta({ description: 'The Base64 encoded content of the attachment.' }),
            content_id: z
              .string()
              .meta({
                description:
                  "The attachment's content ID. This is used when the disposition is set to `“inline”` and the attachment is an image, allowing the file to be displayed within the body of your email.",
              })
              .exactOptional(),
            disposition: z
              .enum(['inline', 'attachment'])
              .default('attachment')
              .meta({
                description:
                  "The attachment's content-disposition, specifying how you would like the attachment to be displayed. For example, `“inline”` results in the attached file are displayed automatically within the message while `“attachment”` results in the attached file require some action to be taken before it is displayed, such as opening or downloading the file.",
              })
              .exactOptional(),
            filename: z.string().meta({ description: "The attachment's filename." }),
            type: z
              .string()
              .min(1)
              .meta({
                description:
                  'The MIME type of the content you are attaching (e.g., `“text/plain”` or `“text/html”`).',
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'An array of objects where you can specify any attachments you want to include.',
        })
        .exactOptional(),
      batch_id: z
        .string()
        .meta({
          description:
            'An ID representing a batch of emails to be sent at the same time. Including a `batch_id` in your request allows you include this email in that batch. It also enables you to cancel or pause the delivery of that batch. For more information, see the [Cancel Scheduled Sends API](https://sendgrid.com/docs/api-reference/).',
        })
        .exactOptional(),
      categories: z
        .array(z.string().max(255))
        .max(10)
        .refine((val) => new Set(val).size === val.length)
        .meta({
          description:
            'An array of category names for this message. Each category name may not exceed 255 characters. ',
        })
        .exactOptional(),
      content: z
        .array(
          z.object({
            type: z
              .string()
              .min(1)
              .meta({
                description:
                  'The MIME type of the content you are including in your email (e.g., `“text/plain”` or `“text/html”`).',
              }),
            value: z
              .string()
              .min(1)
              .meta({
                description:
                  'The actual content of the specified MIME type that you are including in your email.',
              }),
          }),
        )
        .meta({
          description:
            'An array where you can specify the content of your email. You can include multiple [MIME types](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of content, but you must specify at least one MIME type. To include more than one MIME type, add another object to the array containing the `type` and `value` parameters.',
        }),
      custom_args: z
        .string()
        .meta({
          description:
            'Values that are specific to the entire send that will be carried along with the email and its activity data.  Key/value pairs must be strings. Substitutions will not be made on custom arguments, so any string that is entered into this parameter will be assumed to be the custom argument that you would like to be used. This parameter is overridden by `custom_args` set at the personalizations level. Total `custom_args` size may not exceed 10,000 bytes.',
        })
        .exactOptional(),
      from: FromEmailObjectSchema,
      headers: z
        .object({})
        .meta({
          description:
            'An object containing key/value pairs of header names and the value to substitute for them. The key/value pairs must be strings. You must ensure these are properly encoded if they contain unicode characters. These headers cannot be one of the reserved headers.',
        })
        .exactOptional(),
      ip_pool_name: z
        .string()
        .min(2)
        .max(64)
        .meta({ description: 'The IP Pool that you would like to send this email from.' })
        .exactOptional(),
      mail_settings: z
        .object({
          bypass_bounce_management: z
            .object({
              enable: z
                .boolean()
                .meta({ description: 'Indicates if this setting is enabled.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Allows you to bypass the bounce list to ensure that the email is delivered to recipients. Spam report and unsubscribe lists will still be checked; addresses on these other lists will not receive the message. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
            })
            .exactOptional(),
          bypass_list_management: z
            .object({
              enable: z
                .boolean()
                .meta({ description: 'Indicates if this setting is enabled.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Allows you to bypass all unsubscribe groups and suppressions to ensure that the email is delivered to every single recipient. This should only be used in emergencies when it is absolutely necessary that every recipient receives your email. This filter cannot be combined with any other bypass filters. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
            })
            .exactOptional(),
          bypass_spam_management: z
            .object({
              enable: z
                .boolean()
                .meta({ description: 'Indicates if this setting is enabled.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Allows you to bypass the spam report list to ensure that the email is delivered to recipients. Bounce and unsubscribe lists will still be checked; addresses on these other lists will not receive the message. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
            })
            .exactOptional(),
          bypass_unsubscribe_management: z
            .object({
              enable: z
                .boolean()
                .meta({ description: 'Indicates if this setting is enabled.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Allows you to bypass the global unsubscribe list to ensure that the email is delivered to recipients. Bounce and spam report lists will still be checked; addresses on these other lists will not receive the message. This filter applies only to global unsubscribes and will not bypass group unsubscribes. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
            })
            .exactOptional(),
          footer: z
            .object({
              enable: z
                .boolean()
                .meta({ description: 'Indicates if this setting is enabled.' })
                .exactOptional(),
              html: z
                .string()
                .meta({ description: 'The HTML content of your footer.' })
                .exactOptional(),
              text: z
                .string()
                .meta({ description: 'The plain text content of your footer.' })
                .exactOptional(),
            })
            .meta({
              description: 'The default footer that you would like included on every email.',
            })
            .exactOptional(),
          sandbox_mode: z
            .object({
              enable: z
                .boolean()
                .meta({ description: 'Indicates if this setting is enabled.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Sandbox Mode allows you to send a test email to ensure that your request body is valid and formatted correctly.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'A collection of different mail settings that you can use to specify how you would like this email to be handled.',
        })
        .exactOptional(),
      personalizations: z
        .array(
          z.object({
            bcc: z
              .array(CcBccEmailObjectSchema)
              .max(1000)
              .meta({
                description:
                  "An array of recipients who will receive a blind carbon copy of your email. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name.",
              })
              .exactOptional(),
            cc: z
              .array(CcBccEmailObjectSchema)
              .max(1000)
              .meta({
                description:
                  "An array of recipients who will receive a copy of your email. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name.",
              })
              .exactOptional(),
            custom_args: z
              .object({})
              .meta({
                description:
                  'Values that are specific to this personalization that will be carried along with the email and its activity data. Substitutions will not be made on custom arguments, so any string that is entered into this parameter will be assumed to be the custom argument that you would like to be used. This field may not exceed 10,000 bytes.',
              })
              .exactOptional(),
            dynamic_template_data: z
              .object({})
              .meta({
                description:
                  'Dynamic template data is available using Handlebars syntax in Dynamic Transactional Templates. This field should be used in combination with a Dynamic Transactional Template, which can be identified by a `template_id` starting with `d-`. This field is a collection of key/value pairs following the pattern "variable_name":"value to insert".',
              })
              .exactOptional(),
            from: FromEmailObjectSchema.exactOptional(),
            headers: z
              .object({})
              .meta({
                description:
                  'A collection of JSON key/value pairs allowing you to specify handling instructions for your email. You may not overwrite the following headers: `x-sg-id`, `x-sg-eid`, `received`, `dkim-signature`, `Content-Type`, `Content-Transfer-Encoding`, `To`, `From`, `Subject`, `Reply-To`, `CC`, `BCC`',
              })
              .exactOptional(),
            send_at: z
              .int()
              .meta({
                description:
                  'A unix timestamp allowing you to specify when your email should be delivered. Scheduling delivery more than 72 hours in advance is forbidden.',
              })
              .exactOptional(),
            subject: z
              .string()
              .min(1)
              .meta({
                description:
                  'The subject of your email. See character length requirements according to [RFC 2822](http://stackoverflow.com/questions/1592291/what-is-the-email-subject-length-limit#answer-1592310).',
              })
              .exactOptional(),
            substitutions: z
              .object({})
              .meta({
                description:
                  'Substitutions allow you to insert data without using Dynamic Transactional Templates. This field should **not** be used in combination with a Dynamic Transactional Template, which can be identified by a `template_id` starting with `d-`. This field is a collection of key/value pairs following the pattern "substitution_tag":"value to substitute". The key/value pairs must be strings. These substitutions will apply to the text and html content of the body of your email, in addition to the `subject` and `reply-to` parameters. The total collective size of your substitutions may not exceed 10,000 bytes per personalization object.',
              })
              .exactOptional(),
            to: ToEmailArraySchema,
          }),
        )
        .max(1000)
        .meta({
          description:
            'An array of messages and their metadata. Each object within personalizations can be thought of as an envelope - it defines who should receive an individual message and how that message should be handled. See our [Personalizations documentation](https://sendgrid.com/docs/for-developers/sending-email/personalizations/) for examples.',
        }),
      reply_to: ReplyToEmailObjectSchema.exactOptional(),
      reply_to_list: z
        .array(
          z.object({
            email: z
              .email()
              .meta({
                description: 'The email address where any replies or bounces will be returned.',
              }),
            name: z
              .string()
              .meta({
                description: 'A name or title associated with the `reply_to_list` email address.',
              })
              .exactOptional(),
          }),
        )
        .max(1000)
        .refine((val) => new Set(val).size === val.length)
        .meta({
          description:
            "An array of recipients who will receive replies and/or bounces. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name. You can either choose to use “reply_to” field or “reply_to_list” but not both.",
        })
        .exactOptional(),
      send_at: z
        .int()
        .meta({
          description:
            "A unix timestamp allowing you to specify when you want your email to be delivered. This may be overridden by the `send_at` parameter set at the personalizations level. Delivery cannot be scheduled more than 72 hours in advance. If you have the flexibility, it's better to schedule mail for off-peak times. Most emails are scheduled and sent at the top of the hour or half hour. Scheduling email to avoid peak times — for example, scheduling at 10:53 — can result in lower deferral rates due to the reduced traffic during off-peak times.",
        })
        .exactOptional(),
      subject: z
        .string()
        .min(1)
        .meta({
          description:
            "The global or 'message level' subject of your email. This may be overridden by subject lines set in personalizations.",
        }),
      template_id: z
        .string()
        .meta({
          description:
            'An email template ID. A template that contains a subject and content — either text or html — will override any subject and content values specified at the personalizations or message level.',
        })
        .exactOptional(),
      tracking_settings: z
        .object({
          click_tracking: z
            .object({
              enable: z
                .boolean()
                .meta({ description: 'Indicates if this setting is enabled.' })
                .exactOptional(),
              enable_text: z
                .boolean()
                .meta({
                  description:
                    'Indicates if this setting should be included in the `text/plain` portion of your email.',
                })
                .exactOptional(),
            })
            .meta({
              description: 'Allows you to track if a recipient clicked a link in your email.',
            })
            .exactOptional(),
          ganalytics: z
            .object({
              enable: z
                .boolean()
                .meta({ description: 'Indicates if this setting is enabled.' })
                .exactOptional(),
              utm_campaign: z
                .string()
                .meta({ description: 'The name of the campaign.' })
                .exactOptional(),
              utm_content: z
                .string()
                .meta({ description: 'Used to differentiate your campaign from advertisements.' })
                .exactOptional(),
              utm_medium: z
                .string()
                .meta({ description: 'Name of the marketing medium. (e.g. Email)' })
                .exactOptional(),
              utm_source: z
                .string()
                .meta({
                  description:
                    'Name of the referrer source. (e.g. Google, SomeDomain.com, or Marketing Email)',
                })
                .exactOptional(),
              utm_term: z
                .string()
                .meta({ description: 'Used to identify any paid keywords.' })
                .exactOptional(),
            })
            .meta({ description: 'Allows you to enable tracking provided by Google Analytics.' })
            .exactOptional(),
          open_tracking: z
            .object({
              enable: z
                .boolean()
                .meta({ description: 'Indicates if this setting is enabled.' })
                .exactOptional(),
              substitution_tag: z
                .string()
                .meta({
                  description:
                    'Allows you to specify a substitution tag that you can insert in the body of your email at a location that you desire. This tag will be replaced by the open tracking pixel.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Allows you to track if the email was opened by including a single pixel image in the body of the content. When the pixel is loaded, Twilio SendGrid can log that the email was opened.',
            })
            .exactOptional(),
          subscription_tracking: z
            .object({
              enable: z
                .boolean()
                .meta({ description: 'Indicates if this setting is enabled.' })
                .exactOptional(),
              html: z
                .string()
                .meta({
                  description:
                    'HTML to be appended to the email with the subscription tracking link. You may control where the link is by using the tag <% %>',
                })
                .exactOptional(),
              substitution_tag: z
                .string()
                .meta({
                  description:
                    'A tag that will be replaced with the unsubscribe URL. for example: `[unsubscribe_url]`. If this parameter is used, it will override both the `text` and `html` parameters. The URL of the link will be placed at the substitution tag’s location with no additional formatting.',
                })
                .exactOptional(),
              text: z
                .string()
                .meta({
                  description:
                    'Text to be appended to the email with the subscription tracking link. You may control where the link is by using the tag <% %>',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Allows you to insert a subscription management link at the bottom of the text and HTML bodies of your email. If you would like to specify the location of the link within your email, you may use the `substitution_tag`.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Settings to determine how you would like to track the metrics of how your recipients interact with your email.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          asm: { group_id: 12345, groups_to_display: [12345] },
          attachments: [
            {
              content:
                'PCFET0NUWVBFIGh0bWw+CjxodG1sIGxhbmc9ImVuIj4KCiAgICA8aGVhZD4KICAgICAgICA8bWV0YSBjaGFyc2V0PSJVVEYtOCI+CiAgICAgICAgPG1ldGEgaHR0cC1lcXVpdj0iWC1VQS1Db21wYXRpYmxlIiBjb250ZW50PSJJRT1lZGdlIj4KICAgICAgICA8bWV0YSBuYW1lPSJ2aWV3cG9ydCIgY29udGVudD0id2lkdGg9ZGV2aWNlLXdpZHRoLCBpbml0aWFsLXNjYWxlPTEuMCI+CiAgICAgICAgPHRpdGxlPkRvY3VtZW50PC90aXRsZT4KICAgIDwvaGVhZD4KCiAgICA8Ym9keT4KCiAgICA8L2JvZHk+Cgo8L2h0bWw+Cg==',
              disposition: 'attachment',
              filename: 'index.html',
              type: 'text/html',
            },
          ],
          batch_id: 'AsdFgHjklQweRTYuIopzXcVBNm0aSDfGHjklmZcVbNMqWert1znmOP2asDFjkl',
          categories: ['cake', 'pie', 'baking'],
          content: [
            {
              type: 'text/html',
              value:
                '<p>Hello from Twilio SendGrid!</p><p>Sending with the email service trusted by developers and marketers for <strong>time-savings</strong>, <strong>scalability</strong>, and <strong>delivery expertise</strong>.</p><p>%open-track%</p>',
            },
          ],
          from: { email: 'orders@example.com', name: 'Example Order Confirmation' },
          ip_pool_name: 'transactional email',
          mail_settings: {
            bypass_list_management: { enable: false },
            footer: { enable: false },
            sandbox_mode: { enable: false },
          },
          personalizations: [
            {
              bcc: [{ email: 'james_doe@example.com', name: 'Jim Doe' }],
              cc: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }],
              to: [
                { email: 'john_doe@example.com', name: 'John Doe' },
                { email: 'julia_doe@example.com', name: 'Julia Doe' },
              ],
            },
            {
              bcc: [{ email: 'jordan_doe@example.com', name: 'Jordan Doe' }],
              from: { email: 'sales@example.com', name: 'Example Sales Team' },
              to: [{ email: 'janice_doe@example.com', name: 'Janice Doe' }],
            },
          ],
          reply_to: {
            email: 'customer_service@example.com',
            name: 'Example Customer Service Team',
          },
          send_at: 1617260400,
          subject: 'Your Example Order Confirmation',
          tracking_settings: {
            click_tracking: { enable: true, enable_text: false },
            open_tracking: { enable: true, substitution_tag: '%open-track%' },
            subscription_tracking: { enable: false },
          },
        },
      ],
    }),
})

export const getMailSettingsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    result: z
      .array(
        z.object({
          description: z.string().meta({ description: 'A description of the mail setting.' }),
          enabled: z
            .boolean()
            .meta({ description: 'Indicates if this mail setting is currently enabled.' }),
          name: z.string().meta({ description: 'The name of the mail setting.' }),
          title: z.string().meta({ description: 'The title of the mail setting.' }),
        }),
      )
      .meta({ description: 'The list of all mail settings.' }),
  }),
})

export const getMailSettingsAddressWhitelistHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: MailSettingsAddressWhitelabelSchema,
})

export const patchMailSettingsAddressWhitelistHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      enabled: z
        .boolean()
        .meta({ description: 'Indicates if your email address whitelist is enabled.' })
        .exactOptional(),
      list: z
        .array(z.string())
        .meta({
          description:
            'Either a single email address that you want whitelisted or a domain, for which all email addresses belonging to this domain will be whitelisted.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ enabled: true, list: ['email1@example.com', 'example.com'] }] }),
  response: MailSettingsAddressWhitelabelSchema,
})

export const getMailSettingsBouncePurgeHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: MailSettingsBouncePurgeSchema,
})

export const patchMailSettingsBouncePurgeHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: MailSettingsBouncePurgeSchema,
  response: MailSettingsBouncePurgeSchema,
})

export const getMailSettingsFooterHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: MailSettingsFooterSchema,
})

export const patchMailSettingsFooterHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: MailSettingsFooterSchema,
  response: MailSettingsFooterSchema,
})

export const getMailSettingsForwardBounceHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: MailSettingsForwardBounceSchema,
})

export const patchMailSettingsForwardBounceHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: MailSettingsForwardBounceSchema,
  response: MailSettingsForwardBounceSchema,
})

export const getMailSettingsForwardSpamHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: MailSettingsForwardSpamSchema,
})

export const patchMailSettingsForwardSpamHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: MailSettingsForwardSpamSchema,
  response: MailSettingsForwardSpamSchema,
})

export const getMailSettingsTemplateHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: MailSettingsTemplateSchema,
})

export const patchMailSettingsTemplateHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      enabled: z
        .boolean()
        .meta({
          description: 'Indicates if you want to enable the legacy email template mail setting.',
        })
        .exactOptional(),
      html_content: z
        .string()
        .meta({ description: 'The new HTML content for your legacy email template.' })
        .exactOptional(),
    })
    .meta({ examples: [{ enabled: true, html_content: '<% body %>' }] }),
  response: z.object({
    enabled: z
      .boolean()
      .meta({ description: 'Indicates if the legacy email template mail setting is enabled.' }),
    html_content: z
      .string()
      .meta({ description: 'The HTML content of your legacy email template.' }),
  }),
})

export const getMailboxProvidersStatsHandler = defineHandler({
  query: z.object({
    mailbox_providers: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
    start_date: z.string(),
    end_date: z.string().exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      date: z
        .string()
        .meta({ description: 'The date that the statistics were gathered.' })
        .exactOptional(),
      stats: z
        .array(
          z.object({
            metrics: AdvancedStatsMailboxProviderSchema.exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the specific segmentation.' })
              .exactOptional(),
            type: z.string().meta({ description: 'The type of segmentation.' }).exactOptional(),
          }),
        )
        .meta({ description: 'The list of statistics.' })
        .exactOptional(),
    }),
  ),
})

export const getMarketingContactsHandler = defineHandler({
  response: z.object({
    _metadata: SelfmetadataSchema.exactOptional(),
    contact_count: z.int().exactOptional(),
    result: z.array(ContactDetails3Schema).exactOptional(),
  }),
})

export const putMarketingContactsHandler = defineHandler({
  json: z.object({
    contacts: z
      .array(ContactRequestSchema)
      .min(1)
      .max(30000)
      .meta({
        description:
          'One or more contacts objects that you intend to upsert. The available fields for a contact, including the required `email` field are described below.',
      }),
    list_ids: z
      .array(z.uuid())
      .meta({ description: 'An array of List ID strings that this contact will be added to.' })
      .exactOptional(),
  }),
  response: z.object({
    job_id: z
      .string()
      .meta({
        description:
          'Indicates that the contacts are queued for processing. Check the job status with the "Import Contacts Status" endpoint.',
      })
      .exactOptional(),
  }),
})

export const deleteMarketingContactsHandler = defineHandler({
  query: z.object({
    delete_all_contacts: z.string().exactOptional(),
    ids: z.string().exactOptional(),
  }),
  response: z
    .object({ job_id: z.object({}).meta({ description: 'The deletion job ID.' }) })
    .meta({ description: 'The deletion job has been accepted and is being processed.' }),
})

export const postMarketingContactsBatchHandler = defineHandler({
  json: z
    .object({ ids: z.array(z.string()).max(100) })
    .meta({ description: 'Array of IDs', examples: [{ ids: ['1234', '1235'] }] }),
  response: z.object({ result: z.array(ContactDetails3Schema).exactOptional() }),
})

export const getMarketingContactsCountHandler = defineHandler({
  response: z.object({
    billable_breakdown: z
      .object({
        breakdown: z
          .object({})
          .meta({
            description:
              "A map of each subuser's billable contact usage. Each key is the subuser's ID and each value is the usage thus far this month.",
          })
          .exactOptional(),
        total: z
          .int()
          .meta({ description: "The sum of all the subuser's billable contacts" })
          .exactOptional(),
      })
      .meta({
        description:
          '`billable_breakdown` will only appear to the parent user in an account with subusers.',
      })
      .exactOptional(),
    billable_count: z
      .int()
      .min(0)
      .default(0)
      .meta({ description: 'The count of contacts this month for billing purposes.' })
      .exactOptional(),
    contact_count: z.int().meta({ description: 'The total number of contacts.' }),
  }),
})

export const getMarketingContactsExportsHandler = defineHandler({
  response: z.object({
    _metadata: z
      .object({
        next: z.string().meta({ description: 'Link to next page.' }).exactOptional(),
        prev: z.string().exactOptional(),
        self: z.string().meta({ description: 'Link to this page.' }).exactOptional(),
      })
      .exactOptional(),
    result: z
      .array(
        z.object({
          _metadata: z
            .object({
              next: z.string().exactOptional(),
              prev: z.string().exactOptional(),
              self: z.string().exactOptional(),
            })
            .exactOptional(),
          completed_at: z
            .string()
            .meta({ description: 'This ISO8601 timestamp when the export was completed.' })
            .exactOptional(),
          created_at: z
            .string()
            .meta({ description: 'This ISO8601 timestamp when the export was created.' })
            .exactOptional(),
          expires_at: z
            .string()
            .meta({ description: 'This ISO8601 timestamp when the export expires.' })
            .exactOptional(),
          export_type: z
            .string()
            .meta({
              description: 'Allowed types: `contacts_export`, `list_export`, or `segment_export`.',
            })
            .exactOptional(),
          id: z.string().meta({ description: 'Export jobs ID.' }).exactOptional(),
          lists: z
            .array(z.object({ ID: z.string().exactOptional(), Name: z.string().exactOptional() }))
            .exactOptional(),
          segments: z
            .array(z.object({ ID: z.string().exactOptional(), Name: z.string().exactOptional() }))
            .exactOptional(),
          status: z
            .string()
            .meta({ description: 'Allowed values: `pending`, `ready`, or `failure`.' })
            .exactOptional(),
          urls: z
            .array(z.string())
            .meta({
              description:
                'One or more download URLs for the contact file(s) if the status is `ready`.',
            })
            .exactOptional(),
          user_id: z.string().meta({ description: 'User ID.' }).exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postMarketingContactsExportsHandler = defineHandler({
  json: z.object({
    file_type: z
      .enum(['csv', 'json'])
      .default('csv')
      .meta({ description: 'File type for export file. Choose from `json` or `csv`.' })
      .exactOptional(),
    list_ids: z
      .array(z.uuid())
      .meta({ description: 'IDs of the contact lists you want to export.' })
      .exactOptional(),
    max_file_size: z
      .int()
      .default(5000)
      .meta({
        description:
          'The maximum size of an export file in MB. Note that when this option is specified, multiple output files may be returned from the export.',
      })
      .exactOptional(),
    notifications: z.object({ email: z.boolean().exactOptional() }).exactOptional(),
    segment_ids: z
      .array(z.string())
      .meta({ description: 'IDs of the contact segments you want to export.' })
      .exactOptional(),
  }),
  response: z.object({
    _metadata: MetadataSchema,
    id: z.string().meta({ description: 'The ID of the export job.' }).exactOptional(),
  }),
})

export const getMarketingContactsExportsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ContactExportSchema,
})

export const putMarketingContactsImportsHandler = defineHandler({
  json: z.object({
    field_mappings: z
      .array(z.union([z.string(), z.any().nullable()]))
      .min(1)
      .meta({ description: 'Import file header to reserved/custom field mapping.' }),
    file_type: z.literal('csv').meta({ description: 'Upload file type.' }),
    list_ids: z
      .array(z.string())
      .meta({ description: 'All contacts will be added to each of the specified lists.' })
      .exactOptional(),
  }),
  response: z.object({
    job_id: z.string().meta({ description: 'The ID of the import job.' }).exactOptional(),
    upload_headers: z
      .array(z.object({ header: z.string(), value: z.string() }))
      .meta({ description: 'A list of headers that must be included in PUT request.' })
      .exactOptional(),
    upload_uri: z
      .string()
      .meta({ description: 'The URI to PUT the upload file to.' })
      .exactOptional(),
  }),
})

export const getMarketingContactsImportsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ContactImportSchema,
})

export const postMarketingContactsSearchHandler = defineHandler({
  json: z
    .object({ query: z.string() })
    .meta({
      examples: [
        {
          query:
            "email LIKE 'ENTER_COMPLETE_OR_PARTIAL_EMAIL_ADDRESS_HERE%' AND CONTAINS(list_ids, 'YOUR_LIST_IDs')",
        },
      ],
    }),
  response: z.object({
    _metadata: SelfmetadataSchema.exactOptional(),
    contact_count: z.number().meta({ description: 'The total number of contacts matched.' }),
    result: z.array(ContactDetails3Schema).exactOptional(),
  }),
})

export const postMarketingContactsSearchEmailsHandler = defineHandler({
  json: z
    .object({
      emails: z
        .array(z.string().max(100))
        .meta({
          description:
            'One or more primary emails and/or alternate emails to search through your contacts for.',
        }),
    })
    .meta({
      description: '',
      examples: [
        { emails: ['jane_doe@example.com', 'john_doe@example.com', 'joann_doe@example.com'] },
      ],
    }),
  response: z.object({ result: z.strictObject({}).exactOptional() }),
})

export const getMarketingContactsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ContactDetails3Schema,
})

export const getMarketingFieldDefinitionsHandler = defineHandler({
  response: z
    .looseObject({
      _metadata: MetadataSchema.exactOptional(),
      custom_fields: z.array(CustomFieldDefinitionsResponseSchema),
      reserved_fields: ReservedFieldDefinitionsResponseSchema,
    })
    .refine((val) => Object.keys(val).length >= 0)
    .refine((val) => Object.keys(val).length <= 120),
})

export const postMarketingFieldDefinitionsHandler = defineHandler({
  json: z
    .object({ field_type: z.enum(['Text', 'Number', 'Date']), name: z.string().min(1).max(100) })
    .meta({ examples: [{ field_type: 'Text', name: 'custom_field_name' }] }),
  response: z.intersection(
    CustomFieldDefinitionsResponseSchema,
    z.object({ _metadata: MetadataSchema.exactOptional() }),
  ),
})

export const deleteMarketingFieldDefinitionsCustomFieldIdHandler = defineHandler({
  param: z.object({ custom_field_id: z.string() }),
})

export const patchMarketingFieldDefinitionsCustomFieldIdHandler = defineHandler({
  param: z.object({ custom_field_id: z.string() }),
  json: z
    .object({ name: z.string().min(1).max(100) })
    .meta({ examples: [{ name: 'new_custom_field_name' }] }),
  response: z.intersection(
    CustomFieldDefinitionsResponseSchema,
    z.object({ _metadata: MetadataSchema.exactOptional() }),
  ),
})

export const getMarketingListsHandler = defineHandler({
  query: z.object({
    page_size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: z.object({
    _metadata: MetadataSchema.exactOptional(),
    result: z.array(ListSchema).exactOptional(),
  }),
})

export const postMarketingListsHandler = defineHandler({
  json: z
    .object({ name: z.string().min(1).max(100).meta({ description: 'Your name for your list' }) })
    .meta({ examples: [{ name: 'list-name' }] }),
  response: ListSchema,
})

export const getMarketingListsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ contact_sample: z.stringbool().default(false).exactOptional() }),
  response: z.intersection(
    ListSchema,
    z.object({ contact_sample: ContactDetails2Schema.exactOptional() }),
  ),
})

export const deleteMarketingListsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ delete_contacts: z.stringbool().default(false).exactOptional() }),
  response: z.union([
    z
      .object({
        job_id: z.string().meta({ description: 'job_id of the async job' }).exactOptional(),
      })
      .meta({ description: 'The delete has been accepted and is processing.' }),
    z.string().meta({ description: 'The delete has been processed. ' }),
  ]),
})

export const patchMarketingListsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z
    .object({ name: z.string().meta({ description: 'Your name for your list.' }).exactOptional() })
    .meta({ examples: [{ name: 'updated-list-name' }] }),
  response: ListSchema,
})

export const deleteMarketingListsIdContactsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ contact_ids: z.string().min(1) }),
  response: z
    .object({ job_id: z.string().meta({ description: 'job_id of the async job' }).exactOptional() })
    .meta({ description: 'The removal is accepted and processing.' }),
})

export const getMarketingListsIdContactsCountHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({
    billable_count: z.int().exactOptional(),
    contact_count: z.int().exactOptional(),
  }),
})

export const getMarketingSegmentsHandler = defineHandler({
  query: z.object({
    parent_list_ids: z.string().exactOptional(),
    no_parent_list_id: z.stringbool().default(false).exactOptional(),
  }),
  response: z.object({
    results: z
      .array(SegmentSummarySchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length),
  }),
})

export const postMarketingSegmentsHandler = defineHandler({
  json: z.intersection(
    SegmentWriteV2Schema,
    z.object({
      parent_list_id: z
        .uuid()
        .length(36)
        .meta({
          description:
            'The id of the list if this segment is a child of a list.  This implies the query is rewritten as `(${query_dsl}) AND CONTAINS(list_ids, ${parent_list_id})`',
        })
        .exactOptional(),
    }),
  ),
  response: FullSegmentSchema,
})

export const getMarketingSegments20Handler = defineHandler({
  query: z.object({
    parent_list_ids: z.string().exactOptional(),
    no_parent_list_id: z.stringbool().default(false).exactOptional(),
  }),
  response: AllSegmentsResponseSchema,
})

export const postMarketingSegments20Handler = defineHandler({
  json: SegmentWriteV2Schema,
  response: SegmentResponseSchema,
})

export const getMarketingSegments20SegmentIdHandler = defineHandler({
  param: z.object({ segment_id: z.string() }),
  query: z.object({ contacts_sample: z.stringbool().exactOptional() }),
  response: SegmentResponseSchema,
})

export const deleteMarketingSegments20SegmentIdHandler = defineHandler({
  param: z.object({ segment_id: z.string() }),
})

export const patchMarketingSegments20SegmentIdHandler = defineHandler({
  param: z.object({ segment_id: z.string() }),
  json: SegmentUpdateSchema,
  response: SegmentResponseSchema,
})

export const postMarketingSegmentsDeleteHandler = defineHandler({
  json: z
    .object({ ids: z.array(z.uuid()).exactOptional() })
    .meta({
      examples: [
        {
          ids: [
            'a14dcc63-d651-4c57-9826-4a3705f5c78d',
            'f3de551e-dc5c-4d42-bd08-c7f87f87f0e8',
            '1b8107b5-adf4-401c-8865-fa84ba178fb9',
            'd7900715-c904-4728-acff-9ab79627579e',
            '16641f5b-cfa3-41b9-9626-244488ee85b1',
          ],
        },
      ],
    }),
  response: z.union([
    z.object({
      errors: z
        .array(
          z.object({
            error: z
              .string()
              .meta({
                description:
                  'error message that indicates why segment cannot be deleted ("in-use", "segment not found", "invalid uuid")',
              })
              .exactOptional(),
            id: z.string().meta({ description: 'Segment ID' }).exactOptional(),
            resources: z
              .object({
                ids: z.array(z.string()).meta({ description: 'the resource ids' }).exactOptional(),
                type: z
                  .string()
                  .meta({ description: 'the type of resource in use (e.g., "automation")' })
                  .exactOptional(),
              })
              .meta({ description: 'resources in which segment is being used' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
    z.object({}),
  ]),
})

export const getMarketingSegmentsSegmentIdHandler = defineHandler({
  param: z.object({ segment_id: z.uuid().length(36) }),
  query: z.object({ query_json: z.stringbool().exactOptional() }),
  response: FullSegmentSchema,
})

export const deleteMarketingSegmentsSegmentIdHandler = defineHandler({
  param: z.object({ segment_id: z.uuid().length(36) }),
  response: z.object({}),
})

export const patchMarketingSegmentsSegmentIdHandler = defineHandler({
  param: z.object({ segment_id: z.uuid().length(36) }),
  json: SegmentWriteV2Schema,
  response: FullSegmentSchema,
})

export const postMarketingSendersHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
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
    .meta({
      examples: [
        {
          address: '1234 Fake St.',
          address_2: '',
          city: 'San Francisco',
          country: 'United States',
          from: { email: 'orders@example.com', name: 'Example Orders' },
          nickname: 'Example Orders',
          reply_to: { email: 'support@example.com', name: 'Example Support' },
          state: 'CA',
          zip: '94105',
        },
      ],
    }),
  response: SenderIDSchema,
})

export const getMarketingSinglesendsHandler = defineHandler({
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: z.object({
    _metadata: MetadataSchema.exactOptional(),
    result: z.array(SinglesendResponseShortSchema).exactOptional(),
  }),
})

export const postMarketingSinglesendsHandler = defineHandler({
  json: SinglesendRequestSchema,
  response: SinglesendResponseSchema,
})

export const deleteMarketingSinglesendsHandler = defineHandler({
  query: z.object({
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).min(1).max(50),
      )
      .exactOptional(),
  }),
})

export const getMarketingSinglesendsCategoriesHandler = defineHandler({
  response: z.object({
    categories: z
      .array(z.string())
      .max(1000)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'list of latest one thousand unique categories associated with all Single Sends in ascending order',
      })
      .exactOptional(),
  }),
})

export const postMarketingSinglesendsSearchHandler = defineHandler({
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  json: SinglesendSearchSchema,
  response: z.object({
    _metadata: MetadataSchema.exactOptional(),
    result: z.array(SinglesendResponseShortSchema).exactOptional(),
  }),
})

export const getMarketingSinglesendsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SinglesendResponseSchema,
})

export const postMarketingSinglesendsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    name: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description:
          "The name of the duplicate Single Send. If you choose to leave the name field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text 'Copy of ' prepended to it. The end of the new Single Send name, including 'Copy of ', will be trimmed if the name exceeds the character limit.",
      })
      .exactOptional(),
  }),
  response: SinglesendResponseSchema,
})

export const deleteMarketingSinglesendsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const patchMarketingSinglesendsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SinglesendRequestSchema,
  response: SinglesendResponseSchema,
})

export const putMarketingSinglesendsIdScheduleHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z
    .object({
      send_at: z
        .literal('now')
        .meta({
          description:
            'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
        }),
    })
    .meta({ examples: [{ send_at: '3752-01-28T23:21:52.575Z' }] }),
  response: z.object({
    send_at: z.iso.datetime({ offset: true }).meta({ description: '' }).exactOptional(),
    status: z.literal('scheduled').exactOptional(),
  }),
})

export const deleteMarketingSinglesendsIdScheduleHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SinglesendScheduleSchema,
})

export const getMarketingStatsAutomationsHandler = defineHandler({
  query: z.object({
    automation_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).min(1).max(25),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(50)
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: AutomationsResponseSchema,
})

export const getMarketingStatsAutomationsExportHandler = defineHandler({
  query: z.object({
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).min(1).max(50),
      )
      .exactOptional(),
    timezone: z.string().default('UTC').exactOptional(),
  }),
  response: z.string().meta({ description: 'CSV data' }),
})

export const getMarketingStatsAutomationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    group_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('step_id')),
      )
      .exactOptional(),
    step_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    aggregated_by: z.enum(['day', 'total']).default('total').exactOptional(),
    start_date: z.iso.date().default('').exactOptional(),
    end_date: z.iso.date().default('').exactOptional(),
    timezone: z.string().default('UTC').exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(50)
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: AutomationsResponseSchema,
})

export const getMarketingStatsAutomationsIdLinksHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    group_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('step_id')),
      )
      .exactOptional(),
    step_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(50)
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: AutomationsLinkStatsResponseSchema,
})

export const getMarketingStatsSinglesendsHandler = defineHandler({
  query: z.object({
    singlesend_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).min(1).max(25),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(50)
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: SinglesendsResponseSchema,
})

export const getMarketingStatsSinglesendsExportHandler = defineHandler({
  query: z.object({
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).min(1).max(50),
      )
      .exactOptional(),
    timezone: z.string().default('UTC').exactOptional(),
  }),
  response: z.string().meta({ description: 'CSV data' }),
})

export const getMarketingStatsSinglesendsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    aggregated_by: z.enum(['day', 'total']).default('total').exactOptional(),
    start_date: z.iso.date().default('').exactOptional(),
    end_date: z.iso.date().default('').exactOptional(),
    timezone: z.string().default('UTC').exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(50)
      .exactOptional(),
    page_token: z.string().exactOptional(),
    group_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['ab_variation', 'ab_phase'])),
      )
      .exactOptional(),
  }),
  response: SinglesendsResponseSchema,
})

export const getMarketingStatsSinglesendsIdLinksHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(50)
      .exactOptional(),
    page_token: z.string().exactOptional(),
    group_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['ab_variation', 'ab_phase'])),
      )
      .exactOptional(),
    ab_variation_id: z.uuid().exactOptional(),
    ab_phase_id: z.enum(['test', 'send']).exactOptional(),
  }),
  response: SinglesendsLinkStatsResponseSchema,
})

export const postMarketingTestSendEmailHandler = defineHandler({
  json: z
    .object({
      custom_unsubscribe_url: z
        .string()
        .meta({ description: 'A custom unsubscribe URL.' })
        .exactOptional(),
      emails: z
        .array(z.email())
        .min(1)
        .max(10)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'An array of email addresses you want to send the test message to.' }),
      from_address: z
        .email()
        .meta({
          description: 'You can either specify this address or specify a verified sender ID.',
        })
        .exactOptional(),
      sender_id: z
        .int()
        .meta({
          description:
            'This ID must belong to a verified sender. Alternatively, you may supply a `from_address` email.',
        })
        .exactOptional(),
      suppression_group_id: z.int().exactOptional(),
      template_id: z
        .uuid()
        .meta({
          description:
            'The ID of the template that you would like to use. If you use a template that contains a subject and content (either text or HTML), then those values specified at the personalizations or message level will not be used.',
        }),
      version_id_override: z
        .uuid()
        .meta({
          description:
            ' You can override the active template with an alternative template version by passing the version ID in this field. If this field is blank, the active template version will be used.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          custom_unsubscribe_url: 'https://example.com/unsubscribe',
          emails: ['janedoe@example.com', 'tiramisu@example.com', 'bundt@example.com'],
          sender_id: 6060664,
          suppression_group_id: 21865513,
          template_id: 'f8f77db8-b9fa-4b3c-9ee8-de3d582016b8',
          version_id_override: '7734f757-8eb8-4d22-b7f0-779a72f32986',
        },
      ],
    }),
  response: z.object({}),
})

export const getMessagesHandler = defineHandler({
  query: z.object({
    query: z.string(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  header: z.object({
    'x-query-id': z.string().exactOptional(),
    'x-cursor': z.string().exactOptional(),
    authorization: z.string().default('Bearer <<YOUR_API_KEY_HERE>>'),
  }),
  response: z.object({
    messages: z
      .array(
        z
          .intersection(
            EmailActivityResponseCommonFieldsSchema,
            z.object({
              clicks_count: z
                .int()
                .meta({ description: 'The number of times links in the message were clicked.' })
                .exactOptional(),
              last_event_time: z
                .int()
                .meta({
                  description: 'A timestamp of the last event received for the specific message.',
                })
                .exactOptional(),
              opens_count: z
                .int()
                .meta({ description: 'The number of times the message was opened.' })
                .exactOptional(),
            }),
          )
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
          }),
      )
      .exactOptional(),
  }),
})

export const postMessagesDownloadHandler = defineHandler({
  query: z.object({ query: z.string().exactOptional() }),
  header: z.object({ authorization: z.string().default('Bearer <<YOUR_API_KEY_HERE>>') }),
  response: z.object({
    message: z.string().exactOptional(),
    status: z.literal('pending').exactOptional(),
  }),
})

export const getMessagesDownloadDownloadUuidHandler = defineHandler({
  param: z.object({ download_uuid: z.uuid() }),
  header: z.object({ authorization: z.string().default('Bearer <<YOUR_API_KEY_HERE>>') }),
  response: z.object({
    csv: z
      .string()
      .regex(/^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/)
      .min(5)
      .meta({
        description:
          'Returns the aws signed link to the csv file which mako UI should perform a get on to trigger the csv download for the user',
      }),
    presigned_url: z
      .url()
      .meta({
        description:
          'A signed link that will allow you to download the CSV file requested by the Request a CSV endpoint.',
      })
      .exactOptional(),
  }),
})

export const getMessagesMsgIdHandler = defineHandler({
  param: z.object({ msg_id: z.string() }),
  header: z.object({ authorization: z.string().default('Bearer <<YOUR_API_KEY_HERE>>') }),
  response: z
    .intersection(
      EmailActivityResponseCommonFieldsSchema,
      z
        .object({
          api_key_id: z
            .string()
            .regex(/^[A-Za-z0-9]+/)
            .min(3)
            .max(50)
            .meta({
              description:
                'The ID of the API Key used to authenticate the sending request for the message.',
            }),
          asm_group_id: z
            .int()
            .min(1)
            .meta({ description: 'The unsubscribe group associated with this email.' }),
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
                    .enum(['soft', 'hard'])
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
                  mx_server: z
                    .string()
                    .meta({
                      description:
                        'The MX server that received the email. For example, mx.gmail.com',
                    }),
                  processed: z
                    .string()
                    .meta({ description: 'The date when the event was processed' }),
                  reason: z
                    .string()
                    .max(1024)
                    .meta({
                      description:
                        'Explanation of what caused the message to be "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .regex(
                      /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
                    )
                    .meta({
                      description:
                        'Used with "clicked" event to indicate which url the user clicked.',
                    })
                    .exactOptional(),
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
          originating_ip: z
            .ipv4()
            .meta({ description: 'This is the IP of the user who sent the message.' }),
          outbound_ip: z
            .ipv4()
            .meta({ description: 'IP used to send to the remote Mail Transfer Agent.' }),
          outbound_ip_type: z
            .enum(['dedicated', 'shared'])
            .meta({ description: 'Whether or not the outbound IP is dedicated vs shared' }),
          teammate: z
            .string()
            .regex(/^$|^[A-Za-z0-9]+/)
            .min(0)
            .max(64)
            .meta({ description: "Teammate's username" }),
          template_id: z
            .string()
            .meta({
              description:
                'The ID associated with a Twilio SendGrid email template used to format the message.',
            }),
          unique_args: z
            .string()
            .default('Null')
            .meta({ description: 'JSON hash of key-value pairs associated with the message.' }),
        })
        .meta({
          examples: [
            {
              api_key_id: 'sdfsdfsdf123',
              asm_group_id: 11376349,
              categories: ['hi', 'bye'],
              events: [
                {
                  event_name: 'bounced',
                  processed: 1492453589,
                  server_response: 'some error message',
                },
              ],
              from_email: 'jane_doe@example.com',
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
        }),
    )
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
    }),
})

export const getPartnerSettingsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    result: z
      .array(
        z.object({
          description: z.string().meta({ description: 'A description of this partner setting.' }),
          enabled: z
            .boolean()
            .meta({ description: 'Indicates if this partner setting has been enabled.' }),
          name: z.string().meta({ description: 'The name of the partner setting.' }),
          title: z.string().meta({ description: 'The title of the partner.' }),
        }),
      )
      .exactOptional(),
  }),
})

export const getPartnerSettingsNewRelicHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: PartnerSettingsNewRelicSchema,
})

export const patchPartnerSettingsNewRelicHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      enable_subuser_statistics: z
        .boolean()
        .meta({
          description:
            'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
        })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Indicates if this partner setting is enabled.' })
        .exactOptional(),
      license_key: z
        .string()
        .meta({ description: 'The license key for your New Relic account.' })
        .exactOptional(),
    })
    .meta({ examples: [{ enable_subuser_statistics: true, enabled: true, license_key: '' }] }),
  response: PartnerSettingsNewRelicSchema,
})

export const getScopesHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    scopes: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The list of scopes for which this user has access.' }),
  }),
})

export const getScopesRequestsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      email: z.string().meta({ description: "Teammate's email" }).exactOptional(),
      first_name: z.string().meta({ description: "Teammate's first name" }).exactOptional(),
      id: z.int().meta({ description: 'Request ID' }).exactOptional(),
      last_name: z.string().meta({ description: "Teammate's last name" }).exactOptional(),
      scope_group_name: z
        .string()
        .meta({
          description:
            'Name of group of scopes associated to page teammate is requesting access to',
        })
        .exactOptional(),
      username: z.string().meta({ description: "Teammate's username" }).exactOptional(),
    }),
  ),
})

export const deleteScopesRequestsRequestIdHandler = defineHandler({
  param: z.object({ request_id: z.string() }),
})

export const patchScopesRequestsRequestIdApproveHandler = defineHandler({
  param: z.object({ request_id: z.string() }),
  response: z.object({
    scope_group_name: z
      .string()
      .meta({ description: 'name of feature teammate will be given access to' })
      .exactOptional(),
  }),
})

export const getSendersHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({ result: z.array(SenderIDSchema).exactOptional() }),
})

export const postSendersHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .intersection(
      SenderIdRequestSchema,
      z
        .looseObject({
          from: z
            .looseObject({})
            .refine((val) => ['email'].every((key) => key in val))
            .exactOptional(),
          reply_to: z
            .looseObject({})
            .refine((val) => ['email'].every((key) => key in val))
            .exactOptional(),
        })
        .refine((val) => ['nickname', 'address', 'city', 'country'].every((key) => key in val)),
    )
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
    }),
  response: SenderIDSchema,
})

export const getSendersSenderIdHandler = defineHandler({
  param: z.object({
    sender_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: SenderIDSchema,
})

export const deleteSendersSenderIdHandler = defineHandler({
  param: z.object({
    sender_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const patchSendersSenderIdHandler = defineHandler({
  param: z.object({
    sender_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: SenderIdRequestSchema,
  response: SenderIDSchema,
})

export const postSendersSenderIdResendVerificationHandler = defineHandler({
  param: z.object({
    sender_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const postSsoCertificatesHandler = defineHandler({
  json: z
    .object({
      enabled: z
        .boolean()
        .meta({ description: 'Indicates if the certificate is enabled.' })
        .exactOptional(),
      integration_id: z
        .string()
        .meta({
          description:
            'An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint.',
        }),
      public_certificate: z
        .string()
        .meta({
          description:
            'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
        }),
    })
    .meta({
      description: '',
      examples: [
        {
          enabled: false,
          integration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
          public_certificate: '<your x509 certificate>',
        },
      ],
    }),
  response: SsoCertificateBodySchema,
})

export const getSsoCertificatesCertIdHandler = defineHandler({
  param: z.object({ cert_id: z.string() }),
  response: SsoCertificateBodySchema,
})

export const deleteSsoCertificatesCertIdHandler = defineHandler({
  param: z.object({ cert_id: z.string() }),
  response: SsoCertificateBodySchema,
})

export const patchSsoCertificatesCertIdHandler = defineHandler({
  param: z.object({ cert_id: z.string() }),
  json: z
    .object({
      enabled: z
        .boolean()
        .meta({ description: 'Indicates whether or not the certificate is enabled.' })
        .exactOptional(),
      integration_id: z
        .string()
        .meta({ description: 'An ID that matches a certificate to a specific IdP integration.' })
        .exactOptional(),
      public_certificate: z
        .string()
        .meta({
          description:
            'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          enabled: false,
          intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
          public_certificate: '<your x509 certificate>',
        },
      ],
    }),
})

export const getSsoIntegrationsHandler = defineHandler({
  query: z.object({ si: z.stringbool().exactOptional() }),
  response: z.array(SsoIntegrationSchema),
})

export const postSsoIntegrationsHandler = defineHandler({
  json: CreateIntegrationRequestSchema,
  response: SsoIntegrationSchema,
})

export const getSsoIntegrationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ si: z.stringbool().exactOptional() }),
  response: SsoIntegrationSchema,
})

export const deleteSsoIntegrationsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchSsoIntegrationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ si: z.stringbool().exactOptional() }),
  json: CreateIntegrationRequestSchema,
  response: SsoIntegrationSchema,
})

export const getSsoIntegrationsIntegrationIdCertificatesHandler = defineHandler({
  param: z.object({ integration_id: z.string() }),
  response: z.array(SsoCertificateBodySchema),
})

export const postSsoTeammatesHandler = defineHandler({
  json: SsoTeammateRequestSchema,
  response: SsoTeammateResponseSchema,
})

export const patchSsoTeammatesUsernameHandler = defineHandler({
  param: z.object({ username: z.email() }),
  json: z
    .object({
      first_name: z.string().exactOptional(),
      is_admin: z.boolean().exactOptional(),
      last_name: z.string().exactOptional(),
      scopes: z.array(z.string()).exactOptional(),
    })
    .meta({
      examples: [
        {
          email: 'jane_doe@example.com',
          first_name: 'Jane',
          is_admin: false,
          last_name: 'Doe',
          scopes: [
            'mail.batch.create',
            'mail.batch.delete',
            'mail.batch.read',
            'mail.batch.update',
            'mail.send',
          ],
        },
      ],
    }),
  response: SsoTeammatesPatchResponseSchema,
})

export const getStatsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
    start_date: z.string(),
    end_date: z.string().exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      date: z.string().meta({ description: 'The date the stats were gathered.' }),
      stats: z
        .array(z.object({ metrics: StatsAdvancedGlobalStatsSchema.exactOptional() }))
        .meta({ description: 'The individual email activity stats.' }),
    }),
  ),
})

export const getSubusersHandler = defineHandler({
  query: z.object({
    username: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(SubuserSchema),
})

export const postSubusersHandler = defineHandler({
  json: z
    .object({
      email: z.email().meta({ description: 'The email address of the subuser.' }),
      ips: z
        .array(z.ipv4())
        .meta({ description: 'The IP addresses that should be assigned to this subuser.' }),
      password: z
        .string()
        .meta({ description: 'The password this subuser will use when logging into SendGrid.' }),
      username: z.string().meta({ description: 'The username for this subuser.' }),
    })
    .meta({
      examples: [
        {
          email: 'John@example.com',
          ips: ['1.1.1.1', '2.2.2.2'],
          password: 'johns_password',
          username: 'John@example.com',
        },
      ],
    }),
  response: SubuserPostSchema,
})

export const getSubusersReputationsHandler = defineHandler({
  query: z.object({ usernames: z.string().exactOptional() }),
  response: z.array(
    z.object({
      reputation: z
        .number()
        .meta({ description: 'The sender reputation this subuser has attained.' }),
      username: z.string().meta({ description: 'The subuser that has this reputation.f' }),
    }),
  ),
})

export const getSubusersStatsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
    subusers: z.string(),
    start_date: z.string(),
    end_date: z.string().exactOptional(),
  }),
  response: CategoryStatsSchema,
})

export const getSubusersStatsMonthlyHandler = defineHandler({
  query: z.object({
    date: z.string(),
    subuser: z.string().exactOptional(),
    sort_by_metric: z
      .enum([
        'blocks',
        'bounces',
        'clicks',
        'delivered',
        'opens',
        'requests',
        'unique_clicks',
        'unique_opens',
        'unsubscribes',
      ])
      .default('delivered')
      .exactOptional(),
    sort_by_direction: z.enum(['desc', 'asc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(5)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: SubuserStatsSchema,
})

export const getSubusersStatsSumsHandler = defineHandler({
  query: z.object({
    sort_by_direction: z.enum(['desc', 'asc']).default('desc').exactOptional(),
    start_date: z.string(),
    end_date: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(5)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    aggregated_by: z.string().exactOptional(),
    sort_by_metric: z.string().default('delivered').exactOptional(),
  }),
  response: CategoryStatsSchema,
})

export const deleteSubusersSubuserNameHandler = defineHandler({
  param: z.object({ subuser_name: z.string() }),
  response: z.object({}),
})

export const patchSubusersSubuserNameHandler = defineHandler({
  param: z.object({ subuser_name: z.string() }),
  json: z
    .object({
      disabled: z
        .boolean()
        .meta({
          description:
            'Whether or not this subuser is disabled. True means disabled, False means enabled.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ disabled: false }] }),
  response: z.object({}),
})

export const putSubusersSubuserNameIpsHandler = defineHandler({
  param: z.object({ subuser_name: z.string() }),
  json: z
    .array(z.ipv4())
    .meta({
      description: 'The IP addresses you would like to assign to the subuser.',
      examples: [['127.0.0.1']],
    }),
  response: z.object({
    ips: z
      .array(z.ipv4())
      .meta({ description: 'The IP addresses that are assigned to the subuser.' })
      .exactOptional(),
  }),
})

export const getSubusersSubuserNameMonitorHandler = defineHandler({
  param: z.object({ subuser_name: z.string() }),
  response: MonitorSchema,
})

export const putSubusersSubuserNameMonitorHandler = defineHandler({
  param: z.object({ subuser_name: z.string() }),
  json: MonitorSchema,
  response: MonitorSchema,
})

export const postSubusersSubuserNameMonitorHandler = defineHandler({
  param: z.object({ subuser_name: z.string() }),
  json: MonitorSchema,
  response: MonitorSchema,
})

export const deleteSubusersSubuserNameMonitorHandler = defineHandler({
  param: z.object({ subuser_name: z.string() }),
  response: z.object({}),
})

export const getSubusersSubuserNameStatsMonthlyHandler = defineHandler({
  param: z.object({ subuser_name: z.string() }),
  query: z.object({
    date: z.string(),
    sort_by_metric: z.string().default('delivered').exactOptional(),
    sort_by_direction: z.enum(['desc', 'asc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(5)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: SubuserStatsSchema,
})

export const getSuppressionBlocksHandler = defineHandler({
  query: z.object({
    start_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: BlocksResponseSchema,
})

export const deleteSuppressionBlocksHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      delete_all: z
        .boolean()
        .meta({ description: 'Indicates if you want to delete all blocked email addresses.' })
        .exactOptional(),
      emails: z
        .array(z.string())
        .meta({ description: 'The specific blocked email addresses that you want to delete.' })
        .exactOptional(),
    })
    .meta({
      examples: [{ delete_all: false, emails: ['example1@example.com', 'example2@example.com'] }],
    }),
  response: z.object({}),
})

export const getSuppressionBlocksEmailHandler = defineHandler({
  param: z.object({ email: z.email() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: BlocksResponseSchema,
})

export const deleteSuppressionBlocksEmailHandler = defineHandler({
  param: z.object({ email: z.email() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getSuppressionBouncesHandler = defineHandler({
  query: z.object({
    start_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(BounceResponseSchema),
})

export const deleteSuppressionBouncesHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      delete_all: z
        .boolean()
        .meta({
          description:
            'This parameter allows you to delete **every** email in your bounce list. This should not be used with the emails parameter.',
        })
        .exactOptional(),
      emails: z
        .array(z.string())
        .meta({
          description:
            'Delete multiple emails from your bounce list at the same time. This should not be used with the delete_all parameter.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [{ delete_all: false, emails: ['example@example.com', 'example2@example.com'] }],
    }),
  response: z.any().nullable(),
})

export const getSuppressionBouncesEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(BounceResponseSchema),
})

export const deleteSuppressionBouncesEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
  query: z.object({ email_address: z.email() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z.any().nullable(),
  response: z.object({}),
})

export const getSuppressionInvalidEmailsHandler = defineHandler({
  query: z.object({
    start_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z
    .array(InvalidEmailSchema)
    .meta({ description: 'The list of invalid email addresses.' }),
})

export const deleteSuppressionInvalidEmailsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      delete_all: z
        .boolean()
        .meta({
          description:
            'Indicates if you want to remove all email address from the invalid emails list.',
        })
        .exactOptional(),
      emails: z
        .array(z.email())
        .meta({ description: 'The list of specific email addresses that you want to remove.' })
        .exactOptional(),
    })
    .meta({
      examples: [{ delete_all: false, emails: ['example1@example.com', 'example2@example.com'] }],
    }),
  response: z.object({}),
})

export const getSuppressionInvalidEmailsEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z
    .array(InvalidEmailSchema)
    .min(0)
    .max(1)
    .meta({ description: 'A specific invalid email.' }),
})

export const deleteSuppressionInvalidEmailsEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getSuppressionSpamReportsHandler = defineHandler({
  query: z.object({
    start_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: SpamReportsResponseSchema,
})

export const deleteSuppressionSpamReportsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      delete_all: z
        .boolean()
        .meta({
          description:
            'Indicates if you want to delete all email addresses on the spam report list.',
        })
        .exactOptional(),
      emails: z
        .array(z.string())
        .meta({
          description:
            'A list of specific email addresses that you want to remove from the spam report list.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [{ delete_all: false, emails: ['example1@example.com', 'example2@example.com'] }],
    }),
  response: z.object({}),
})

export const getSuppressionSpamReportsEmailHandler = defineHandler({
  param: z.object({ email: z.email() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: SpamReportsResponseSchema,
})

export const deleteSuppressionSpamReportsEmailHandler = defineHandler({
  param: z.object({ email: z.email() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getSuppressionUnsubscribesHandler = defineHandler({
  query: z.object({
    start_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    end_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      created: z
        .int()
        .meta({
          description:
            'A Unix timestamp indicating when the recipient was added to the global suppression list.',
        }),
      email: z
        .email()
        .meta({ description: 'The email address of the recipient who is globally suppressed.' }),
    }),
  ),
})

export const getTeammatesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(500),
      )
      .default(500)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    result: z
      .array(
        z.object({
          address: z
            .string()
            .meta({ description: "(optional) Teammate's address" })
            .exactOptional(),
          address2: z
            .string()
            .meta({ description: "(optional) Teammate's address" })
            .exactOptional(),
          city: z.string().meta({ description: "(optional) Teammate's city" }).exactOptional(),
          country: z
            .string()
            .meta({ description: "(optional) Teammate's country" })
            .exactOptional(),
          email: z.string().meta({ description: "Teammate's email" }).exactOptional(),
          first_name: z.string().meta({ description: "Teammate's first name" }).exactOptional(),
          is_admin: z
            .boolean()
            .meta({ description: 'Set to true if teammate has admin privileges' })
            .exactOptional(),
          last_name: z.string().meta({ description: "Teammate's last name" }).exactOptional(),
          phone: z
            .string()
            .meta({ description: "(optional) Teammate's phone number" })
            .exactOptional(),
          state: z.string().meta({ description: "(optional) Teammate's state" }).exactOptional(),
          user_type: z
            .enum(['admin', 'owner', 'teammate'])
            .meta({
              description:
                'Indicate the type of user: owner user, teammate admin user, or normal teammate',
            })
            .exactOptional(),
          username: z.string().meta({ description: "Teammate's username" }).exactOptional(),
          website: z
            .string()
            .meta({ description: "(optional) Teammate's website" })
            .exactOptional(),
          zip: z.string().meta({ description: "(optional) Teammate's zip" }).exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postTeammatesHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      email: z
        .string()
        .regex(/^.*@.*\..*/)
        .min(5)
        .max(255)
        .meta({ description: "New teammate's email" }),
      is_admin: z
        .boolean()
        .default(false)
        .meta({ description: 'Set to true if teammate should be an admin user' }),
      scopes: z
        .array(z.string())
        .meta({
          description:
            'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
        }),
    })
    .meta({
      examples: [
        {
          email: 'teammate1@example.com',
          is_admin: false,
          scopes: ['user.profile.read', 'user.profile.update'],
        },
      ],
    }),
  response: z.object({
    email: z.string().meta({ description: "Teammate's email address" }).exactOptional(),
    is_admin: z
      .boolean()
      .meta({ description: 'Set to true if teammate should have admin privileges' })
      .exactOptional(),
    scopes: z
      .array(z.any())
      .meta({
        description: 'Initial set of permissions to give to teammate if they accept the invite',
      })
      .exactOptional(),
    token: z.string().meta({ description: 'Token to identify invite' }).exactOptional(),
  }),
})

export const getTeammatesPendingHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    result: z
      .array(
        z.object({
          email: z
            .string()
            .meta({ description: 'Email address teammate invite will be sent to' })
            .exactOptional(),
          expiration_date: z
            .int()
            .meta({
              description:
                'timestamp indicates when invite will expire. Expiration is 7 days after invite creation',
            })
            .exactOptional(),
          is_admin: z
            .boolean()
            .meta({
              description:
                'Set to true to indicate teammate should have the same set of permissions as parent user',
            })
            .exactOptional(),
          scopes: z
            .array(z.string())
            .meta({ description: 'List of permissions to give teammate if they accept' })
            .exactOptional(),
          token: z
            .string()
            .meta({ description: 'Invitation token used to identify user' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const deleteTeammatesPendingTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
})

export const postTeammatesPendingTokenResendHandler = defineHandler({
  param: z.object({ token: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    email: z.string().meta({ description: "Teammate's email address" }).exactOptional(),
    is_admin: z
      .boolean()
      .meta({ description: 'Set to true if teammate should have admin privileges' })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({
        description: 'Initial set of permissions to give to teammate if they accept the invite',
      })
      .exactOptional(),
    token: z.string().meta({ description: 'ID to identify invite' }).exactOptional(),
  }),
})

export const getTeammatesUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    address: z.string().meta({ description: "(optional) Teammate's address" }).exactOptional(),
    address2: z.string().meta({ description: "(optional) Teammate's address" }).exactOptional(),
    city: z.string().meta({ description: "(optional) Teammate's city" }).exactOptional(),
    country: z.string().meta({ description: "(optional) Teammate's country" }).exactOptional(),
    email: z.string().meta({ description: "Teammate's email" }).exactOptional(),
    first_name: z.string().meta({ description: "Teammate's first name" }).exactOptional(),
    is_admin: z
      .boolean()
      .meta({ description: 'Set to true if teammate has admin privileges' })
      .exactOptional(),
    last_name: z.string().meta({ description: "Teammate's last name" }).exactOptional(),
    phone: z.string().meta({ description: "(optional) Teammate's phone number" }).exactOptional(),
    scopes: z.array(z.any()).meta({ description: 'Scopes associated to teammate' }).exactOptional(),
    state: z.string().meta({ description: "(optional) Teammate's state" }).exactOptional(),
    user_type: z
      .enum(['admin', 'owner', 'teammate'])
      .meta({
        description:
          'Indicate the type of user: account owner, teammate admin user, or normal teammate',
      })
      .exactOptional(),
    username: z.string().meta({ description: "Teammate's username" }).exactOptional(),
    website: z.string().meta({ description: "(optional) Teammate's website" }).exactOptional(),
    zip: z.string().meta({ description: "(optional) Teammate's zip" }).exactOptional(),
  }),
})

export const deleteTeammatesUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    errors: z
      .array(z.object({ field: z.string().exactOptional(), message: z.string().exactOptional() }))
      .exactOptional(),
  }),
})

export const patchTeammatesUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      is_admin: z
        .boolean()
        .meta({
          description:
            'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
        }),
      scopes: z
        .array(z.string())
        .meta({
          description:
            'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
        }),
    })
    .meta({ examples: [{ is_admin: false, scopes: ['user.profile.read', 'user.profile.edit'] }] }),
  response: z.object({
    address: z.string().meta({ description: "(optional) Teammate's address" }).exactOptional(),
    address2: z.string().meta({ description: "(optional) Teammate's address" }).exactOptional(),
    city: z.string().meta({ description: "(optional) Teammate's city" }).exactOptional(),
    country: z.string().meta({ description: "(optional) Teammate's country" }).exactOptional(),
    email: z.string().meta({ description: "Teammate's email address" }).exactOptional(),
    first_name: z.string().meta({ description: "Teammate's first name" }).exactOptional(),
    is_admin: z
      .boolean()
      .meta({ description: 'Set to true if teammate has admin priveleges' })
      .exactOptional(),
    last_name: z.string().meta({ description: "Teammate's last name" }).exactOptional(),
    phone: z.string().meta({ description: "(optional) Teammate's phone number" }).exactOptional(),
    scopes: z.array(z.string()).meta({ description: 'Scopes given to teammate' }).exactOptional(),
    state: z.string().meta({ description: "(optional) Teammate's state" }).exactOptional(),
    user_type: z
      .enum(['admin', 'owner', 'teammate'])
      .meta({
        description:
          'Indicate the type of user: owner user, teammate admin user, or normal teammate',
      })
      .exactOptional(),
    username: z.string().meta({ description: "Teammate's username" }).exactOptional(),
    website: z.string().meta({ description: "(optional) Teammate's website" }).exactOptional(),
    zip: z.string().meta({ description: "(optional) Teammate's zip" }).exactOptional(),
  }),
})

export const getTemplatesHandler = defineHandler({
  query: z.object({
    generations: z.enum(['legacy', 'dynamic', 'legacy,dynamic']).default('legacy').exactOptional(),
    page_size: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number().min(1).max(200),
    ),
    page_token: z.string().exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    _metadata: MetadataSchema.exactOptional(),
    result: z
      .array(TransactionalTemplatesTemplateLeanSchema)
      .meta({ description: '' })
      .exactOptional(),
  }),
})

export const postTemplatesHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      generation: z
        .enum(['legacy', 'dynamic'])
        .default('legacy')
        .meta({ description: 'Defines whether the template supports dynamic replacement.' })
        .exactOptional(),
      name: z
        .string()
        .max(100)
        .meta({ description: 'The name for the new transactional template.' }),
    })
    .meta({ examples: [{ generation: 'dynamic', name: 'example_name' }] }),
  response: TransactionalTemplateSchema,
})

export const getTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: TransactionalTemplateSchema,
})

export const postTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      name: z
        .string()
        .max(100)
        .meta({ description: 'The name for the new transactional template.' })
        .exactOptional(),
    })
    .meta({ examples: [{ name: 'example_name' }] }),
  response: TransactionalTemplateSchema,
})

export const deleteTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const patchTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      name: z
        .string()
        .max(100)
        .meta({ description: 'The name of the transactional template.' })
        .exactOptional(),
    })
    .meta({ examples: [{ name: 'new_example_name' }] }),
  response: TransactionalTemplateSchema,
})

export const postTemplatesTemplateIdVersionsHandler = defineHandler({
  param: z.object({ template_id: z.uuid() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: TransactionalTemplateVersionCreateSchema,
  response: TransactionalTemplateVersionOutputSchema,
})

export const getTemplatesTemplateIdVersionsVersionIdHandler = defineHandler({
  param: z.object({ template_id: z.uuid(), version_id: z.uuid() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: TransactionalTemplateVersionOutputSchema,
})

export const deleteTemplatesTemplateIdVersionsVersionIdHandler = defineHandler({
  param: z.object({ template_id: z.uuid(), version_id: z.uuid() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
})

export const patchTemplatesTemplateIdVersionsVersionIdHandler = defineHandler({
  param: z.object({ template_id: z.uuid(), version_id: z.uuid() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: TransactionalTemplateVersionCreateSchema,
  response: TransactionalTemplateVersionOutputSchema,
})

export const postTemplatesTemplateIdVersionsVersionIdActivateHandler = defineHandler({
  param: z.object({ template_id: z.uuid(), version_id: z.uuid() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: TransactionalTemplateVersionOutputSchema,
})

export const getTrackingSettingsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    result: z
      .array(
        z.object({
          description: z
            .string()
            .meta({ description: 'A description about the event that is being tracked.' })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Indicates if this tracking setting is currently enabled.' })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'The name of the event being tracked.' })
            .exactOptional(),
          title: z
            .string()
            .meta({ description: 'The title of the tracking setting.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The list of all tracking settings.' })
      .exactOptional(),
  }),
})

export const getTrackingSettingsClickHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: ClickTrackingSchema,
})

export const patchTrackingSettingsClickHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      enabled: z
        .boolean()
        .meta({ description: 'The setting you want to use for click tracking.' })
        .exactOptional(),
    })
    .meta({ examples: [{ enabled: true }] }),
  response: ClickTrackingSchema,
})

export const getTrackingSettingsGoogleAnalyticsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: GoogleAnalyticsSettingsSchema,
})

export const patchTrackingSettingsGoogleAnalyticsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: GoogleAnalyticsSettingsSchema,
  response: GoogleAnalyticsSettingsSchema,
})

export const getTrackingSettingsOpenHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    enabled: z.boolean().meta({ description: 'Indicates if open tracking is enabled.' }),
  }),
})

export const patchTrackingSettingsOpenHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      enabled: z
        .boolean()
        .meta({ description: 'The new status that you want to set for open tracking.' })
        .exactOptional(),
    })
    .meta({ examples: [{ enabled: true }] }),
  response: z.object({
    enabled: z.boolean().meta({ description: 'Indicates if open tracking is enabled.' }),
  }),
})

export const getTrackingSettingsSubscriptionHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: SubscriptionTrackingSettingsSchema,
})

export const patchTrackingSettingsSubscriptionHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: SubscriptionTrackingSettingsSchema,
  response: SubscriptionTrackingSettingsSchema,
})

export const getUserAccountHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    reputation: z.number().meta({ description: 'The sender reputation for this user.' }),
    type: z.enum(['free', 'paid']).meta({ description: 'The type of account for this user.' }),
  }),
})

export const getUserCreditsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    last_reset: z
      .string()
      .meta({ description: 'The date that your credit balance was last reset.' }),
    next_reset: z
      .string()
      .meta({ description: 'The next date that your credit balance will be reset.' }),
    overage: z.int().meta({ description: 'The number of overdrawn credits for your account.' }),
    remain: z
      .int()
      .meta({ description: 'The remaining number of credits available on your account.' }),
    reset_frequency: z
      .string()
      .meta({ description: 'The frequency at which your credit balance will be reset.' }),
    total: z.int().meta({ description: 'The total number of credits assigned to your account.' }),
    used: z.int().meta({ description: 'The number of credits that you have used.' }),
  }),
})

export const getUserEmailHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    email: z.email().meta({ description: 'The email address currently on file for your account.' }),
  }),
})

export const putUserEmailHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      email: z
        .string()
        .meta({ description: 'The new email address that you would like to use for your account.' })
        .exactOptional(),
    })
    .meta({ examples: [{ email: 'example@example.com' }] }),
  response: z.object({
    email: z.email().meta({ description: 'The current email address on file for your account.' }),
  }),
})

export const putUserPasswordHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      new_password: z
        .string()
        .meta({ description: 'The new password you would like to use for your account.' }),
      old_password: z.string().meta({ description: 'The old password for your account.' }),
    })
    .meta({ examples: [{ new_password: 'new_password', old_password: 'old_password' }] }),
  response: z.object({}),
})

export const getUserProfileHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    address: z.string().meta({ description: "The user's address." }),
    address2: z
      .string()
      .meta({ description: "The second line of the user's address." })
      .exactOptional(),
    city: z.string().meta({ description: "The user's city." }),
    company: z.string().meta({ description: "The name of the user's company." }),
    country: z.string().meta({ description: "The user's country." }),
    first_name: z.string().meta({ description: "The user's first name." }),
    last_name: z.string().meta({ description: "The user's last name." }),
    phone: z.string().meta({ description: "The user's phone number." }),
    state: z.string().meta({ description: "The user's state." }),
    website: z.string().meta({ description: "The user's website URL." }),
    zip: z.string().meta({ description: "The user's zip code." }),
  }),
})

export const patchUserProfileHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: UserProfileSchema,
  response: UserProfileSchema,
})

export const getUserScheduledSendsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(UserScheduledSendStatusSchema),
})

export const postUserScheduledSendsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      batch_id: z
        .string()
        .regex(/^[a-zA-Z0-9]/)
        .meta({
          description: 'The batch ID is the identifier that your scheduled mail sends share.',
        }),
      status: z
        .enum(['pause', 'cancel'])
        .default('pause')
        .meta({
          description:
            'The status of the send you would like to implement. This can be pause or cancel. To delete a pause or cancel status see DELETE /v3/user/scheduled_sends/{batch_id}',
        }),
    })
    .meta({ examples: [{ batch_id: 'YOUR_BATCH_ID', status: 'pause' }] }),
  response: UserScheduledSendStatusSchema,
})

export const getUserScheduledSendsBatchIdHandler = defineHandler({
  param: z.object({ batch_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(UserScheduledSendStatusSchema),
})

export const deleteUserScheduledSendsBatchIdHandler = defineHandler({
  param: z.object({ batch_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
})

export const patchUserScheduledSendsBatchIdHandler = defineHandler({
  param: z.object({ batch_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      status: z
        .enum(['cancel', 'pause'])
        .meta({ description: 'The status you would like the scheduled send to have.' }),
    })
    .meta({ examples: [{ status: 'pause' }] }),
  response: z.any().nullable(),
})

export const getUserSettingsEnforcedTlsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: EnforcedTlsRequestResponseSchema,
})

export const patchUserSettingsEnforcedTlsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: EnforcedTlsRequestResponseSchema,
  response: EnforcedTlsRequestResponseSchema,
})

export const getUserUsernameHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    user_id: z.int().meta({ description: 'The user ID for your account.' }),
    username: z.string().meta({ description: 'Your account username.' }),
  }),
})

export const putUserUsernameHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      username: z
        .string()
        .meta({ description: 'The new username you would like to use for your account.' })
        .exactOptional(),
    })
    .meta({ examples: [{ username: 'test_username' }] }),
  response: z.object({
    username: z.string().meta({ description: 'The current username on file for your account.' }),
  }),
})

export const getUserWebhooksEventSettingsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: EventWebhookResponseSchema,
})

export const patchUserWebhooksEventSettingsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: EventWebhookUpdateOauthRequestSchema,
  response: EventWebhookResponseSchema,
})

export const getUserWebhooksEventSettingsSignedHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    public_key: z
      .string()
      .meta({ description: 'The public key you can use to verify the Twilio SendGrid signature.' }),
  }),
})

export const patchUserWebhooksEventSettingsSignedHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z.object({ enabled: z.boolean() }).meta({ examples: [{ enabled: true }] }),
  response: z.object({
    public_key: z
      .string()
      .meta({ description: 'The public key you can use to verify the Twilio SendGrid signature.' }),
  }),
})

export const postUserWebhooksEventTestHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      oauth_client_id: z
        .string()
        .meta({
          description:
            'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_client_secret and oauth_token_url fields.',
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
            'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.  When passing data in this field, you must also include the oauth_client_id and oauth_client_secret fields.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'The URL where you would like the test notification to be sent.' })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          oauth_client_id: 'nisi',
          oauth_client_secret: 'veniam commodo ex sunt',
          oauth_token_url: 'dolor Duis',
          url: 'mollit non ipsum magna',
        },
      ],
    }),
})

export const getUserWebhooksParseSettingsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    result: z
      .array(ParseSettingSchema)
      .meta({ description: 'The list of your current inbound parse settings.' })
      .exactOptional(),
  }),
})

export const postUserWebhooksParseSettingsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: ParseSettingSchema,
  response: ParseSettingSchema,
})

export const getUserWebhooksParseSettingsHostnameHandler = defineHandler({
  param: z.object({ hostname: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: ParseSettingSchema,
})

export const deleteUserWebhooksParseSettingsHostnameHandler = defineHandler({
  param: z.object({ hostname: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const patchUserWebhooksParseSettingsHostnameHandler = defineHandler({
  param: z.object({ hostname: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: ParseSettingSchema,
  response: ParseSettingSchema,
})

export const getUserWebhooksParseStatsHandler = defineHandler({
  query: z.object({
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
    aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
    start_date: z.string(),
    end_date: z.string().default('The day the request is made.').exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      date: z.string().meta({ description: 'The date that the stats were collected.' }),
      stats: z
        .array(
          z.object({
            metrics: z
              .object({
                received: z
                  .number()
                  .meta({
                    description: 'The number of emails received and parsed by the Parse Webhook.',
                  }),
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The Parse Webhook usage statistics.' }),
    }),
  ),
})

export const postValidationsEmailHandler = defineHandler({
  json: z
    .object({
      email: z.string().meta({ description: 'The email address that you want to validate.' }),
      source: z
        .string()
        .meta({ description: 'A one-word classifier for where this validation originated.' })
        .exactOptional(),
    })
    .meta({ examples: [{ email: 'example@example.com', source: 'signup' }] }),
  response: z.object({
    result: z.object({
      checks: z
        .object({
          additional: z
            .object({
              has_known_bounces: z
                .boolean()
                .meta({
                  description: 'WHether email sent to this address from your account has bounced.',
                }),
              has_suspected_bounces: z
                .boolean()
                .meta({
                  description: 'Whether our model predicts that the email address might bounce.',
                }),
            })
            .meta({ description: 'Additional checks on the email address.' }),
          domain: z
            .object({
              has_mx_or_a_record: z
                .boolean()
                .meta({
                  description:
                    'Whether the email has appropriate DNS records to deliver a message. ',
                }),
              has_valid_address_syntax: z
                .boolean()
                .meta({ description: 'Whether the email address syntax is valid.' }),
              is_suspected_disposable_address: z
                .boolean()
                .meta({
                  description:
                    'Whether the domain appears to be from a disposable email address service.',
                }),
            })
            .meta({ description: 'Checks on the domain portion of the email address.' }),
          local_part: z
            .object({
              is_suspected_role_address: z
                .boolean()
                .meta({
                  description:
                    'Whether the local part of email appears to be a role or group (e.g., hr, admin)',
                }),
            })
            .meta({ description: 'Checks on the local part of the email address.' }),
        })
        .meta({ description: 'Granular checks for email address validity.' }),
      email: z.email().meta({ description: 'The email being validated' }),
      host: z.hostname().meta({ description: 'The domain of the email address.' }),
      ip_address: z.string().meta({ description: 'The IP address associated with this email.' }),
      local: z.string().meta({ description: 'The local part of the email address.' }),
      score: z.number().meta({ description: 'A numeric representation of the email validity.' }),
      source: z
        .string()
        .meta({ description: 'The source of the validation, as per the API request.' })
        .exactOptional(),
      suggestion: z
        .string()
        .meta({
          description: 'A suggested correction in the event of domain name typos (e.g., gmial.com)',
        })
        .exactOptional(),
      verdict: z
        .enum(['Valid', 'Risky', 'Invalid'])
        .meta({
          description: 'A generic classification of whether or not the email address is valid.',
        }),
    }),
  }),
})

export const getVerifiedSendersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    lastSeenID: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({ results: z.array(VerifiedSenderResponseSchemaSchema).exactOptional() }),
})

export const postVerifiedSendersHandler = defineHandler({
  json: VerifiedSenderRequestSchemaSchema,
  response: VerifiedSenderResponseSchemaSchema,
})

export const getVerifiedSendersDomainsHandler = defineHandler({
  response: z.object({
    results: z.object({ hard_failures: z.array(z.string()), soft_failures: z.array(z.string()) }),
  }),
})

export const postVerifiedSendersResendIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({}),
})

export const getVerifiedSendersStepsCompletedHandler = defineHandler({
  response: z.object({
    results: z
      .object({
        domain_verified: z.boolean().exactOptional(),
        sender_verified: z.boolean().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getVerifiedSendersVerifyTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
})

export const deleteVerifiedSendersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({}),
})

export const patchVerifiedSendersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: VerifiedSenderRequestSchemaSchema,
  response: VerifiedSenderResponseSchemaSchema,
})

export const postWhitelabelDnsEmailHandler = defineHandler({
  json: z
    .object({
      domain_id: z.int().min(0).meta({ description: 'The ID of your SendGrid domain record.' }),
      email: z.email().meta({ description: 'The email address to send the DNS information to.' }),
      link_id: z.int().min(0),
      message: z
        .string()
        .default('Please set these DNS records in our hosting solution.')
        .meta({
          description: 'A custom text block to include in the email body sent with the records.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          domain_id: 46873408,
          email: 'my_colleague@example.com',
          link_id: 29719392,
          message: 'DNS Record for verification',
        },
      ],
    }),
})

export const getWhitelabelDomainsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    exclude_subusers: z.stringbool().exactOptional(),
    username: z.string().exactOptional(),
    domain: z.string().exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: DomainAuthentication200ResponseSchema,
})

export const postWhitelabelDomainsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      automatic_security: z
        .boolean()
        .meta({
          description:
            'Whether to allow SendGrid to manage your SPF records, DKIM keys, and DKIM key rotation.',
        })
        .exactOptional(),
      custom_dkim_selector: z
        .string()
        .meta({ description: 'Add a custom DKIM selector. Accepts three letters or numbers.' })
        .exactOptional(),
      custom_spf: z
        .boolean()
        .meta({
          description:
            'Specify whether to use a custom SPF or allow SendGrid to manage your SPF. This option is only available to authenticated domains set up for manual security.',
        })
        .exactOptional(),
      default: z
        .boolean()
        .meta({
          description:
            "Whether to use this authenticated domain as the fallback if no authenticated domains match the sender's domain.",
        })
        .exactOptional(),
      domain: z.string().meta({ description: 'Domain being authenticated.' }),
      ips: z
        .array(z.string())
        .meta({
          description:
            'The IP addresses that will be included in the custom SPF record for this authenticated domain.',
        })
        .exactOptional(),
      subdomain: z
        .string()
        .meta({ description: 'The subdomain to use for this authenticated domain.' })
        .exactOptional(),
      username: z
        .string()
        .meta({ description: 'The username associated with this domain.' })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          automatic_security: false,
          custom_spf: true,
          default: true,
          domain: 'example.com',
          ips: ['192.168.1.1', '192.168.1.2'],
          subdomain: 'news',
          username: 'john@example.com',
        },
      ],
    }),
  response: AuthenticationDomainSchema,
})

export const getWhitelabelDomainsDefaultHandler = defineHandler({
  query: z.object({ domain: z.string().exactOptional() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: DomainAuthentication200ResponseSchema,
})

export const getWhitelabelDomainsSubuserHandler = defineHandler({
  query: z.object({ username: z.string() }),
  response: DomainAuthenticationDomainSpfSchema,
})

export const deleteWhitelabelDomainsSubuserHandler = defineHandler({
  query: z.object({ username: z.string().exactOptional() }),
  response: z.object({}),
})

export const getWhitelabelDomainsDomainIdHandler = defineHandler({
  param: z.object({ domain_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: AuthenticationDomainSchema,
})

export const deleteWhitelabelDomainsDomainIdHandler = defineHandler({
  param: z.object({ domain_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const patchWhitelabelDomainsDomainIdHandler = defineHandler({
  param: z.object({ domain_id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      custom_spf: z
        .boolean()
        .default(false)
        .meta({
          description: 'Indicates whether to generate a custom SPF record for manual security.',
        })
        .exactOptional(),
      default: z
        .boolean()
        .default(false)
        .meta({ description: 'Indicates whether this is the default authenticated domain.' })
        .exactOptional(),
    })
    .meta({ examples: [{ custom_spf: true, default: false }] }),
  response: DomainAuthentication200ResponseSchema,
})

export const postWhitelabelDomainsDomainIdSubuserHandler = defineHandler({
  param: z.object({
    domain_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z
    .object({
      username: z
        .string()
        .meta({ description: 'Username to associate with the authenticated domain.' }),
    })
    .meta({ examples: [{ username: 'jdoe' }] }),
  response: DomainAuthenticationDomainSpfSchema,
})

export const postWhitelabelDomainsIdIpsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      ip: z
        .string()
        .meta({
          description:
            'IP to associate with the domain. Used for manually specifying IPs for custom SPF.',
        }),
    })
    .meta({ examples: [{ ip: '192.168.0.1' }] }),
  response: DomainAuthenticationDomainSpfSchema,
})

export const deleteWhitelabelDomainsIdIpsIpHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    ip: z.string(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: DomainAuthenticationDomainSpfSchema,
})

export const postWhitelabelDomainsIdValidateHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    id: z.int().meta({ description: 'The ID of the authenticated domain.' }).exactOptional(),
    valid: z
      .boolean()
      .meta({ description: 'Indicates if this is a valid authenticated domain.' })
      .exactOptional(),
    validation_results: z
      .object({
        dkim1: z
          .object({
            reason: z.string().nullable().exactOptional(),
            valid: z
              .boolean()
              .meta({ description: 'Indicates if the DNS record is valid.' })
              .exactOptional(),
          })
          .meta({ description: 'A DNS record for this authenticated domain.' })
          .exactOptional(),
        dkim2: z
          .object({
            reason: z.string().nullable().exactOptional(),
            valid: z
              .boolean()
              .meta({ description: 'Indicates if the DNS record is valid.' })
              .exactOptional(),
          })
          .meta({ description: 'A DNS record for this authenticated domain.' })
          .exactOptional(),
        mail_cname: z
          .object({
            reason: z
              .string()
              .nullable()
              .meta({ description: 'The reason this record is invalid.' })
              .exactOptional(),
            valid: z
              .boolean()
              .meta({ description: 'Indicates if this DNS record is valid.' })
              .exactOptional(),
          })
          .meta({ description: 'The CNAME record for the authenticated domain.' })
          .exactOptional(),
        spf: z
          .object({
            reason: z.string().nullable().exactOptional(),
            valid: z
              .boolean()
              .meta({ description: 'Indicates if the SPF record is valid.' })
              .exactOptional(),
          })
          .meta({ description: 'The SPF record for the authenticated domain.' })
          .exactOptional(),
      })
      .meta({
        description:
          'The individual DNS records that are checked when validating, including the reason for any invalid DNS records.',
      })
      .exactOptional(),
  }),
})

export const getWhitelabelIpsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ip: z.string().exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(ReverseDnsSchema),
})

export const postWhitelabelIpsHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      domain: z
        .string()
        .meta({
          description:
            'The root, or sending, domain that will be used to send message from the IP address.',
        }),
      ip: z
        .string()
        .meta({ description: 'The IP address for which you want to set up reverse DNS.' }),
      subdomain: z
        .string()
        .meta({
          description:
            'The subdomain that will be used to send emails from the IP address. This should be the same as the subdomain used to set up an authenticated domain.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ domain: 'example.com', ip: '192.168.1.1', subdomain: 'email' }] }),
  response: ReverseDnsSchema,
})

export const getWhitelabelIpsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: ReverseDnsSchema,
})

export const deleteWhitelabelIpsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const postWhitelabelIpsIdValidateHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    id: z.int().meta({ description: 'The ID of the reverse DNS record.' }),
    valid: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'Indicates if the reverse DNS record is valid.' }),
    validation_results: z
      .object({
        a_record: z
          .object({
            reason: z
              .string()
              .nullable()
              .meta({
                description:
                  'The reason the reverse DNS record could not be validated. Is `null` if the reverse DNS record was validated.',
              }),
            valid: z
              .union([z.literal(true), z.literal(false)])
              .meta({ description: 'Indicates if the reverse DNS record could be validated.' }),
          })
          .exactOptional(),
      })
      .meta({ description: 'The specific results of the validation.' }),
  }),
})

export const getWhitelabelLinksHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.array(LinkBranding200ResponseSchema),
})

export const postWhitelabelLinksHandler = defineHandler({
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      default: z
        .union([z.literal(true), z.literal(false)])
        .meta({
          description:
            'Indicates if you want to use this link branding as the default or fallback. When setting a new default, the existing default link branding will have its default status removed automatically.',
        })
        .exactOptional(),
      domain: z
        .string()
        .meta({
          description:
            'The root domain for the subdomain that you are creating the link branding for. This should match your FROM email address.',
        }),
      subdomain: z
        .string()
        .meta({
          description:
            'The subdomain to create the link branding for. Must be different from the subdomain you used for authenticating your domain.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ default: true, domain: 'example.com', subdomain: 'mail' }] }),
  response: LinkBranding200ResponseSchema,
})

export const getWhitelabelLinksDefaultHandler = defineHandler({
  query: z.object({ domain: z.string().exactOptional() }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: LinkBranding200ResponseSchema,
})

export const getWhitelabelLinksSubuserHandler = defineHandler({
  query: z.object({ username: z.string() }),
  response: LinkBranding200ResponseSchema,
})

export const deleteWhitelabelLinksSubuserHandler = defineHandler({
  query: z.object({ username: z.string() }),
  response: z.object({}),
})

export const getWhitelabelLinksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: LinkBranding200ResponseSchema,
})

export const deleteWhitelabelLinksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const patchWhitelabelLinksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  json: z
    .object({
      default: z
        .union([z.literal(true), z.literal(false)])
        .meta({
          description:
            'Indicates if the branded link is set as the default. When setting a new default, the existing default link branding will have its default status removed automatically.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ default: true }] }),
  response: LinkBranding200ResponseSchema,
})

export const postWhitelabelLinksIdValidateHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'on-behalf-of': z
      .string()
      .default(
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      )
      .exactOptional(),
  }),
  response: z.object({
    id: z.int().meta({ description: 'The ID of the branded link.' }),
    valid: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'Indicates if the link branding is valid.' }),
    validation_results: z
      .object({
        domain_cname: z
          .object({
            reason: z
              .string()
              .nullable()
              .meta({
                description:
                  'Null if the DNS record is valid. If the DNS record is invalid, this will explain why.',
              }),
            valid: z
              .union([z.literal(true), z.literal(false)])
              .meta({ description: 'Indicates if this DNS record is valid.' }),
          })
          .meta({
            description:
              'The DNS record generated for the sending domain used for this branded link.',
          }),
        owner_cname: z
          .object({
            reason: z
              .string()
              .nullable()
              .meta({
                description: 'Null if valid. If the DNS record is invalid, this will explain why.',
              }),
            valid: z
              .union([z.literal(true), z.literal(false)])
              .meta({ description: 'Indicates if the DNS record is valid.' }),
          })
          .meta({ description: 'The DNS record created to verify the branded link.' })
          .exactOptional(),
      })
      .meta({
        description:
          'The individual validation results for each of the DNS records associated with this branded link.',
      }),
  }),
})

export const postWhitelabelLinksLinkIdSubuserHandler = defineHandler({
  param: z.object({
    link_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z
    .object({
      username: z
        .string()
        .meta({
          description:
            'The username of the subuser account that you want to associate the branded link with.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ username: 'jane@example.com' }] }),
  response: LinkBranding200ResponseSchema,
})
