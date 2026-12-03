import { t, type UnwrapSchema } from 'elysia'
import { LinkBranding200ResponseSchema, ReverseDnsSchema } from '../../components/schemas'

export const WhitelabelModel = {
  POSTWhitelabelDnsEmailBody: t.Object(
    {
      domain_id: t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The ID of your SendGrid domain record.',
      }),
      email: t.String({
        format: 'email',
        description: 'The email address to send the DNS information to.',
      }),
      link_id: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
      message: t.Optional(
        t.String({
          description: 'A custom text block to include in the email body sent with the records.',
          default: 'Please set these DNS records in our hosting solution.',
        }),
      ),
    },
    {
      example: {
        domain_id: 46873408,
        email: 'my_colleague@example.com',
        link_id: 29719392,
        message: 'DNS Record for verification',
      },
    },
  ),
  POSTWhitelabelDnsEmailResponse400: t.Object({
    errors: t.Optional(t.Object({ error: t.Optional(t.String()), field: t.Optional(t.String()) })),
  }),
  GETWhitelabelDomainsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    exclude_subusers: t.Optional(t.Boolean()),
    username: t.Optional(t.String()),
    domain: t.Optional(t.String()),
  }),
  GETWhitelabelDomainsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTWhitelabelDomainsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTWhitelabelDomainsBody: t.Object(
    {
      automatic_security: t.Optional(
        t.Boolean({
          description:
            'Whether to allow SendGrid to manage your SPF records, DKIM keys, and DKIM key rotation.',
        }),
      ),
      custom_dkim_selector: t.Optional(
        t.String({ description: 'Add a custom DKIM selector. Accepts three letters or numbers.' }),
      ),
      custom_spf: t.Optional(
        t.Boolean({
          description:
            'Specify whether to use a custom SPF or allow SendGrid to manage your SPF. This option is only available to authenticated domains set up for manual security.',
        }),
      ),
      default: t.Optional(
        t.Boolean({
          description:
            "Whether to use this authenticated domain as the fallback if no authenticated domains match the sender's domain.",
        }),
      ),
      domain: t.String({ description: 'Domain being authenticated.' }),
      ips: t.Optional(
        t.Array(t.String(), {
          description:
            'The IP addresses that will be included in the custom SPF record for this authenticated domain.',
        }),
      ),
      subdomain: t.Optional(
        t.String({ description: 'The subdomain to use for this authenticated domain.' }),
      ),
      username: t.Optional(t.String({ description: 'The username associated with this domain.' })),
    },
    {
      example: {
        automatic_security: false,
        custom_spf: true,
        default: true,
        domain: 'example.com',
        ips: ['192.168.1.1', '192.168.1.2'],
        subdomain: 'news',
        username: 'john@example.com',
      },
    },
  ),
  GETWhitelabelDomainsDefaultQuery: t.Object({ domain: t.Optional(t.String()) }),
  GETWhitelabelDomainsDefaultHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETWhitelabelDomainsSubuserQuery: t.Object({ username: t.String() }),
  DELETEWhitelabelDomainsSubuserQuery: t.Object({ username: t.Optional(t.String()) }),
  DELETEWhitelabelDomainsSubuserResponse204: t.Object({}),
  GETWhitelabelDomainsDomainIdParams: t.Object({ domain_id: t.String() }),
  GETWhitelabelDomainsDomainIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEWhitelabelDomainsDomainIdParams: t.Object({ domain_id: t.String() }),
  DELETEWhitelabelDomainsDomainIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEWhitelabelDomainsDomainIdResponse204: t.Object({}),
  PATCHWhitelabelDomainsDomainIdParams: t.Object({ domain_id: t.String() }),
  PATCHWhitelabelDomainsDomainIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHWhitelabelDomainsDomainIdBody: t.Object(
    {
      custom_spf: t.Optional(
        t.Boolean({
          description: 'Indicates whether to generate a custom SPF record for manual security.',
          default: false,
        }),
      ),
      default: t.Optional(
        t.Boolean({
          description: 'Indicates whether this is the default authenticated domain.',
          default: false,
        }),
      ),
    },
    { example: { custom_spf: true, default: false } },
  ),
  POSTWhitelabelDomainsDomainIdSubuserParams: t.Object({
    domain_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  POSTWhitelabelDomainsDomainIdSubuserBody: t.Object(
    { username: t.String({ description: 'Username to associate with the authenticated domain.' }) },
    { example: { username: 'jdoe' } },
  ),
  POSTWhitelabelDomainsIdIpsParams: t.Object({
    domain_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  POSTWhitelabelDomainsIdIpsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTWhitelabelDomainsIdIpsBody: t.Object(
    {
      ip: t.String({
        description:
          'IP to associate with the domain. Used for manually specifying IPs for custom SPF.',
      }),
    },
    { example: { ip: '192.168.0.1' } },
  ),
  DELETEWhitelabelDomainsIdIpsIpParams: t.Object({
    domain_id: t.Integer({ maximum: 9007199254740991 }),
    ip: t.String(),
  }),
  DELETEWhitelabelDomainsIdIpsIpHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTWhitelabelDomainsIdValidateParams: t.Object({
    domain_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  POSTWhitelabelDomainsIdValidateHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTWhitelabelDomainsIdValidateResponse200: t.Object({
    id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID of the authenticated domain.' }),
    ),
    valid: t.Optional(
      t.Boolean({ description: 'Indicates if this is a valid authenticated domain.' }),
    ),
    validation_results: t.Optional(
      t.Object(
        {
          dkim1: t.Optional(
            t.Object(
              {
                reason: t.Optional(t.Union([t.String(), t.Null()])),
                valid: t.Optional(
                  t.Boolean({ description: 'Indicates if the DNS record is valid.' }),
                ),
              },
              { description: 'A DNS record for this authenticated domain.' },
            ),
          ),
          dkim2: t.Optional(
            t.Object(
              {
                reason: t.Optional(t.Union([t.String(), t.Null()])),
                valid: t.Optional(
                  t.Boolean({ description: 'Indicates if the DNS record is valid.' }),
                ),
              },
              { description: 'A DNS record for this authenticated domain.' },
            ),
          ),
          mail_cname: t.Optional(
            t.Object(
              {
                reason: t.Optional(
                  t.Union([
                    t.String({ description: 'The reason this record is invalid.' }),
                    t.Null(),
                  ]),
                ),
                valid: t.Optional(
                  t.Boolean({ description: 'Indicates if this DNS record is valid.' }),
                ),
              },
              { description: 'The CNAME record for the authenticated domain.' },
            ),
          ),
          spf: t.Optional(
            t.Object(
              {
                reason: t.Optional(t.Union([t.String(), t.Null()])),
                valid: t.Optional(
                  t.Boolean({ description: 'Indicates if the SPF record is valid.' }),
                ),
              },
              { description: 'The SPF record for the authenticated domain.' },
            ),
          ),
        },
        {
          description:
            'The individual DNS records that are checked when validating, including the reason for any invalid DNS records.',
        },
      ),
    ),
  }),
  POSTWhitelabelDomainsIdValidateResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.String({ description: 'A message explaining the reason for the error.' }),
        }),
      ),
    ),
  }),
  GETWhitelabelIpsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ip: t.Optional(t.String()),
  }),
  GETWhitelabelIpsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETWhitelabelIpsResponse200: t.Array(ReverseDnsSchema),
  POSTWhitelabelIpsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTWhitelabelIpsBody: t.Object(
    {
      domain: t.String({
        description:
          'The root, or sending, domain that will be used to send message from the IP address.',
      }),
      ip: t.String({ description: 'The IP address for which you want to set up reverse DNS.' }),
      subdomain: t.Optional(
        t.String({
          description:
            'The subdomain that will be used to send emails from the IP address. This should be the same as the subdomain used to set up an authenticated domain.',
        }),
      ),
    },
    { example: { domain: 'example.com', ip: '192.168.1.1', subdomain: 'email' } },
  ),
  GETWhitelabelIpsIdParams: t.Object({ id: t.String() }),
  GETWhitelabelIpsIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEWhitelabelIpsIdParams: t.Object({ id: t.String() }),
  DELETEWhitelabelIpsIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEWhitelabelIpsIdResponse204: t.Object({}),
  POSTWhitelabelIpsIdValidateParams: t.Object({ id: t.String() }),
  POSTWhitelabelIpsIdValidateHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTWhitelabelIpsIdValidateResponse200: t.Object({
    id: t.Integer({ maximum: 9007199254740991, description: 'The ID of the reverse DNS record.' }),
    valid: t.Union([t.Literal(true), t.Literal(false)], {
      description: 'Indicates if the reverse DNS record is valid.',
    }),
    validation_results: t.Object(
      {
        a_record: t.Optional(
          t.Object({
            reason: t.Union([
              t.String({
                description:
                  'The reason the reverse DNS record could not be validated. Is `null` if the reverse DNS record was validated.',
              }),
              t.Null(),
            ]),
            valid: t.Union([t.Literal(true), t.Literal(false)], {
              description: 'Indicates if the reverse DNS record could be validated.',
            }),
          }),
        ),
      },
      { description: 'The specific results of the validation.' },
    ),
  }),
  POSTWhitelabelIpsIdValidateResponse404: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({
          description: 'A message describing why the reverse DNS could not be validated.',
        }),
      }),
      { description: 'The error messages for the failed validation.' },
    ),
  }),
  POSTWhitelabelIpsIdValidateResponse500: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({
          description: 'A message describing why the IP whitelabel could not be validated.',
        }),
      }),
      { description: 'The error messages for the failed validation.' },
    ),
  }),
  GETWhitelabelLinksQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GETWhitelabelLinksHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETWhitelabelLinksResponse200: t.Array(LinkBranding200ResponseSchema),
  POSTWhitelabelLinksHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTWhitelabelLinksBody: t.Object(
    {
      default: t.Optional(
        t.Union([t.Literal(true), t.Literal(false)], {
          description:
            'Indicates if you want to use this link branding as the default or fallback. When setting a new default, the existing default link branding will have its default status removed automatically.',
        }),
      ),
      domain: t.String({
        description:
          'The root domain for the subdomain that you are creating the link branding for. This should match your FROM email address.',
      }),
      subdomain: t.Optional(
        t.String({
          description:
            'The subdomain to create the link branding for. Must be different from the subdomain you used for authenticating your domain.',
        }),
      ),
    },
    { example: { default: true, domain: 'example.com', subdomain: 'mail' } },
  ),
  GETWhitelabelLinksDefaultQuery: t.Object({ domain: t.Optional(t.String()) }),
  GETWhitelabelLinksDefaultHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETWhitelabelLinksSubuserQuery: t.Object({ username: t.String() }),
  DELETEWhitelabelLinksSubuserQuery: t.Object({ username: t.String() }),
  DELETEWhitelabelLinksSubuserResponse204: t.Object({}),
  GETWhitelabelLinksIdParams: t.Object({ link_id: t.Integer({ maximum: 9007199254740991 }) }),
  GETWhitelabelLinksIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEWhitelabelLinksIdParams: t.Object({ link_id: t.Integer({ maximum: 9007199254740991 }) }),
  DELETEWhitelabelLinksIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEWhitelabelLinksIdResponse204: t.Object({}),
  PATCHWhitelabelLinksIdParams: t.Object({ link_id: t.Integer({ maximum: 9007199254740991 }) }),
  PATCHWhitelabelLinksIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHWhitelabelLinksIdBody: t.Object(
    {
      default: t.Optional(
        t.Union([t.Literal(true), t.Literal(false)], {
          description:
            'Indicates if the branded link is set as the default. When setting a new default, the existing default link branding will have its default status removed automatically.',
        }),
      ),
    },
    { example: { default: true } },
  ),
  POSTWhitelabelLinksIdValidateParams: t.Object({
    link_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  POSTWhitelabelLinksIdValidateHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTWhitelabelLinksIdValidateResponse200: t.Object({
    id: t.Integer({ maximum: 9007199254740991, description: 'The ID of the branded link.' }),
    valid: t.Union([t.Literal(true), t.Literal(false)], {
      description: 'Indicates if the link branding is valid.',
    }),
    validation_results: t.Object(
      {
        domain_cname: t.Object(
          {
            reason: t.Union([
              t.String({
                description:
                  'Null if the DNS record is valid. If the DNS record is invalid, this will explain why.',
              }),
              t.Null(),
            ]),
            valid: t.Union([t.Literal(true), t.Literal(false)], {
              description: 'Indicates if this DNS record is valid.',
            }),
          },
          {
            description:
              'The DNS record generated for the sending domain used for this branded link.',
          },
        ),
        owner_cname: t.Optional(
          t.Object(
            {
              reason: t.Union([
                t.String({
                  description:
                    'Null if valid. If the DNS record is invalid, this will explain why.',
                }),
                t.Null(),
              ]),
              valid: t.Union([t.Literal(true), t.Literal(false)], {
                description: 'Indicates if the DNS record is valid.',
              }),
            },
            { description: 'The DNS record created to verify the branded link.' },
          ),
        ),
      },
      {
        description:
          'The individual validation results for each of the DNS records associated with this branded link.',
      },
    ),
  }),
  POSTWhitelabelLinksIdValidateResponse500: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({
          description: 'The reason why the link whitelabel could not be validated.',
        }),
      }),
      { description: 'The reasons why the validation failed.' },
    ),
  }),
  POSTWhitelabelLinksLinkIdSubuserParams: t.Object({
    link_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  POSTWhitelabelLinksLinkIdSubuserBody: t.Object(
    {
      username: t.Optional(
        t.String({
          description:
            'The username of the subuser account that you want to associate the branded link with.',
        }),
      ),
    },
    { example: { username: 'jane@example.com' } },
  ),
} as const

export type WhitelabelModel = {
  [k in keyof typeof WhitelabelModel]: UnwrapSchema<(typeof WhitelabelModel)[k]>
}
