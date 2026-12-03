import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, ErrorModelResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const sendersHandler = new Hono()
  .get(
    '/senders',
    describeRoute({
      operationId: 'getSenders',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                standard_account_example: {
                  summary: 'Typical response for standard accounts (no dedicated IPs)',
                  value: {
                    senders: [
                      {
                        active: true,
                        email: 'support@example.com',
                        id: 1,
                        ips: [],
                        name: 'Support Team',
                      },
                      {
                        active: false,
                        email: 'hello@example.com',
                        id: 3,
                        ips: [],
                        name: 'Customer Service',
                      },
                      {
                        active: false,
                        email: 'marketing@testcompany.com',
                        id: 5,
                        ips: [],
                        name: 'Marketing Team',
                      },
                    ],
                  },
                },
                dedicated_ip_example: {
                  summary: 'Example response for accounts with dedicated IPs',
                  value: {
                    senders: [
                      {
                        active: true,
                        email: 'marketing@example.com',
                        id: 10,
                        ips: [{ domain: 'example.com', ip: '203.0.113.100', weight: 100 }],
                        name: 'Marketing',
                      },
                      {
                        active: false,
                        email: 'newsletter@example.com',
                        id: 11,
                        ips: [
                          { domain: 'example.com', ip: '203.0.113.100', weight: 50 },
                          { domain: 'news.example.com', ip: '203.0.113.101', weight: 50 },
                        ],
                        name: 'Newsletter',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    senders: Type.Optional(
                      Type.Array(
                        Type.Object({
                          active: Type.Boolean({
                            description: 'Status of sender (true=activated, false=deactivated)',
                            examples: [true],
                          }),
                          email: Type.String({
                            format: 'email',
                            description: 'From Email associated to the sender',
                            examples: ['support@example.com'],
                          }),
                          id: Type.Integer({ description: 'Id of the sender', examples: [1] }),
                          ips: Type.Array(
                            Type.Object({
                              domain: Type.String({
                                description: 'Domain of the IP',
                                examples: ['example.com'],
                              }),
                              ip: Type.String({
                                description: 'Dedicated IP available in your account',
                                examples: ['203.0.113.100'],
                              }),
                              weight: Type.Integer({
                                description: 'Weight of the IP for this sender',
                                examples: [50],
                              }),
                            }),
                            {
                              description:
                                'List of dedicated IP(s) available in the account. This\ndata is displayed only for dedicated IPs. For standard accounts,\nthis will be an empty array.',
                            },
                          ),
                          name: Type.String({
                            description: 'From Name associated to the sender',
                            examples: ['Support Team'],
                          }),
                        }),
                        { description: 'List of the senders available in your account' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'List of senders retrieved successfully',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get email senders',
      description:
        'Retrieves a list of all email senders from your Brevo account with optional filtering.\n\n**Use this to:**\n- Get all available senders for email campaign setup\n- Find sender details including ID, name, and email address\n- Filter senders by IP address for dedicated IP users\n- Filter senders by domain for domain-specific configurations\n- Monitor sender configuration and status\n\n**Key information returned:**\n- Sender details (ID, name, email address)\n- Sender status and verification information\n- Associated IP addresses and domains (for dedicated IP accounts)\n- Sender configuration settings\n\n**Important considerations:**\n- Standard accounts show empty IP arrays, dedicated IP accounts show IP assignments\n- Filtering by IP only available for accounts with dedicated IPs\n- Domain filtering helps organize senders by business units or brands\n- Sender status indicates if sender is active and ready for campaign use\n- Email verification required before sender can be used in campaigns\n',
      tags: ['Senders'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ ip: Type.Optional(Type.String()), domain: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders',
    describeRoute({
      operationId: 'createSender',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                successful_creation: {
                  summary: 'Successful sender creation response',
                  value: { id: 15, dkimError: false, spfError: false },
                },
                creation_with_config_issues: {
                  summary: 'Sender created but with configuration warnings',
                  value: { id: 16, dkimError: true, spfError: false },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    dkimError: Type.Optional(
                      Type.Boolean({
                        description:
                          'Status of DKIM configuration for the sender (true = DKIM not\nwell configured, false = DKIM well configured)',
                        examples: [false],
                      }),
                    ),
                    id: Type.Integer({ description: 'ID of the Sender created', examples: [15] }),
                    spfError: Type.Optional(
                      Type.Boolean({
                        description:
                          'Status of SPF configuration for the sender (true = SPF not\nwell configured, false = SPF well configured)',
                        examples: [false],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Sender created successfully',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Create email sender',
      description:
        'Creates a new email sender in your Brevo account.\n\n**Use this to:**\n- Add new senders for email campaigns\n- Configure sender identity (name and email)\n- Associate dedicated IPs with the sender (for dedicated IP accounts)\n- Set up domain-based sender configurations\n\n**Key information returned:**\n- Created sender ID\n- DKIM and SPF configuration status\n- Success confirmation\n\n**Important considerations:**\n- Verification email sent to specified sender address\n- DKIM and SPF configuration affects deliverability\n- Dedicated IP accounts require IP association during creation\n- IP weights must sum to 100 when specified\n- Sender must be verified before use in campaigns\n',
      tags: ['Senders'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: Type.String({
            format: 'email',
            description:
              'From email to use for the sender. A verification email will be\nsent to this address.',
            examples: ['support@example.com'],
          }),
          ips: Type.Optional(
            Type.Array(
              Type.Object({
                domain: Type.String({ description: 'Domain of the IP', examples: ['example.com'] }),
                ip: Type.String({
                  description: 'Dedicated IP available in your account',
                  examples: ['203.0.113.100'],
                }),
                weight: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 100,
                    description:
                      "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                    examples: [50],
                  }),
                ),
              }),
              {
                description:
                  '**Mandatory in case of dedicated IP**. IPs to associate to the\nsender. Not required for standard accounts.',
              },
            ),
          ),
          name: Type.String({
            description: 'From Name to use for the sender',
            examples: ['Support Team'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/domains',
    describeRoute({
      summary: 'Get the list of all sender domains',
      operationId: 'getDomains',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                domains_response: {
                  summary: 'List of domains with various authentication states',
                  value: {
                    domains: [
                      {
                        id: '67e57b40130375f045064c45',
                        domain_name: 'mycompany.com',
                        authenticated: true,
                        verified: true,
                        ip: '192.168.1.100',
                        provider: 'Cloudflare',
                        creator: {
                          id: '62e4fce597550d0b0177cb0c',
                          email: 'admin@mycompany.com',
                          creationDate: '2025-03-27T16:22:24+00:00',
                        },
                      },
                      {
                        id: '67f778570dd65f97c70910ed',
                        domain_name: 'newsletter.mycompany.com',
                        authenticated: false,
                        verified: true,
                        ip: null,
                        provider: 'GoDaddy',
                        creator: {
                          id: '62e4fce597550d0b0177cb0c',
                          email: 'admin@mycompany.com',
                          creationDate: '2025-04-10T07:50:47+00:00',
                        },
                      },
                      {
                        id: '688cd306d8893504e50ea615',
                        domain_name: 'test.example.com',
                        authenticated: false,
                        verified: false,
                        ip: null,
                        provider: 'Other',
                        creator: {
                          id: '62e4fce597550d0b0177cb0c',
                          email: 'admin@mycompany.com',
                          creationDate: '2025-08-01T14:45:26+00:00',
                        },
                      },
                    ],
                    count: 3,
                    current_page: 1,
                    total_pages: 1,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    domains: Type.Array(
                      Type.Object({
                        id: Type.String({
                          description: 'Unique identifier of the domain',
                          examples: ['67e57b40130375f045064c45'],
                        }),
                        domain_name: Type.String({
                          description: 'Domain name',
                          examples: ['mycompany.com'],
                        }),
                        authenticated: Type.Boolean({
                          description:
                            'Status of domain authentication (true=authenticated,\nfalse=non authenticated)',
                          examples: [true],
                        }),
                        verified: Type.Boolean({
                          description:
                            'Status of domain verification (true=verified, false=non\nverified)',
                          examples: [true],
                        }),
                        ip: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'Dedicated IP associated with domain (null if none)',
                              examples: ['192.168.1.100'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        provider: Type.String({
                          description: 'DNS provider for the domain',
                          examples: ['Cloudflare'],
                        }),
                        creator: Type.Object(
                          {
                            id: Type.String({
                              description: "Creator's user ID",
                              examples: ['62e4fce597550d0b0177cb0c'],
                            }),
                            email: Type.String({
                              description: "Creator's email address",
                              examples: ['admin@mycompany.com'],
                            }),
                            creationDate: Type.String({
                              format: 'date-time',
                              description: 'Domain creation date',
                              examples: ['2025-03-27T16:22:24+00:00'],
                            }),
                          },
                          { description: 'Information about who created the domain' },
                        ),
                      }),
                      { description: 'List of the domains available in your account' },
                    ),
                    count: Type.Integer({ description: 'Total number of domains', examples: [23] }),
                    current_page: Type.Integer({
                      description: 'Current page number',
                      examples: [1],
                    }),
                    total_pages: Type.Integer({
                      description: 'Total number of pages',
                      examples: [1],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'List of domains retrieved successfully',
        },
        '400': ErrorModelResponse,
      },
      description:
        'Retrieves all domains associated with the account.\n\nUse this to:\n- List all domains\n- Verify domain existence\n- Check domain authentication and verification status\n- Monitor domain configuration and provider information\n- Review domain creation history and ownership\n\nKey information returned:\n- Domain details (ID, name, authentication status)\n- Verification and authentication states\n- Associated IP addresses and DNS providers\n- Creator information and creation timestamps\n- Pagination information for large domain lists',
      tags: ['Domains'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/domains',
    describeRoute({
      summary: 'Create a new sender domain',
      operationId: 'createDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                successful_creation: {
                  summary: 'Successful domain creation with DNS records',
                  value: {
                    id: 5,
                    domain_name: 'mycompany.com',
                    domain_provider: 'Cloudflare',
                    message:
                      'Domain added successfully. To authenticate it, add following DNS records',
                    dns_records: {
                      brevo_code: {
                        host_name: '@',
                        type: 'TXT',
                        value: 'brevo-code=abc123def456',
                        status: false,
                      },
                      dkim_record: {
                        host_name: 'mail._domainkey',
                        type: 'TXT',
                        value: 'v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...',
                        status: false,
                      },
                      dmarc_record: {
                        host_name: '_dmarc',
                        type: 'TXT',
                        value: 'v=DMARC1; p=none; rua=mailto:dmarc@mycompany.com',
                        status: false,
                      },
                    },
                  },
                },
                creation_with_provider_detection: {
                  summary: 'Domain creation with automatic provider detection',
                  value: {
                    id: 6,
                    domain_name: 'example.com',
                    domain_provider: 'GoDaddy',
                    message:
                      'Domain added successfully. To authenticate it, add following DNS records',
                    dns_records: {
                      brevo_code: {
                        host_name: '@',
                        type: 'TXT',
                        value: 'brevo-code=xyz789abc123',
                        status: false,
                      },
                      dkim_record: {
                        host_name: 'mail._domainkey',
                        type: 'TXT',
                        value: 'v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...',
                        status: false,
                      },
                      dmarc_record: {
                        host_name: '_dmarc',
                        type: 'TXT',
                        value: 'v=DMARC1; p=quarantine; rua=mailto:dmarc@example.com',
                        status: false,
                      },
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Integer({ description: 'ID of the Domain created', examples: [5] }),
                    domain_name: Type.String({
                      description: 'Domain name',
                      examples: ['mycompany.com'],
                    }),
                    domain_provider: Type.Optional(
                      Type.String({
                        description: 'Detected domain provider',
                        examples: ['Cloudflare'],
                      }),
                    ),
                    message: Type.String({
                      description: 'Success message with next steps',
                      examples: [
                        'Domain added successfully. To authenticate it, add following DNS records',
                      ],
                    }),
                    dns_records: Type.Optional(
                      Type.Object(
                        {
                          brevo_code: Type.Object(
                            {
                              host_name: Type.String({
                                description: 'DNS record hostname',
                                examples: ['@'],
                              }),
                              type: Type.String({
                                description: 'DNS record type',
                                examples: ['TXT'],
                              }),
                              value: Type.String({
                                description: 'DNS record value',
                                examples: ['brevo-code=abc123def456'],
                              }),
                              status: Type.Boolean({
                                description: 'Whether the record is properly configured',
                                examples: [false],
                              }),
                            },
                            { description: 'Brevo verification code record' },
                          ),
                          dkim_record: Type.Object(
                            {
                              host_name: Type.String({
                                description: 'DNS record hostname',
                                examples: ['mail._domainkey'],
                              }),
                              type: Type.String({
                                description: 'DNS record type',
                                examples: ['TXT'],
                              }),
                              value: Type.String({
                                description: 'DNS record value',
                                examples: ['v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...'],
                              }),
                              status: Type.Boolean({
                                description: 'Whether the record is properly configured',
                                examples: [false],
                              }),
                            },
                            { description: 'DKIM authentication record' },
                          ),
                          dmarc_record: Type.Object(
                            {
                              host_name: Type.String({
                                description: 'DNS record hostname',
                                examples: ['_dmarc'],
                              }),
                              type: Type.String({
                                description: 'DNS record type',
                                examples: ['TXT'],
                              }),
                              value: Type.String({
                                description: 'DNS record value',
                                examples: ['v=DMARC1; p=none; rua=mailto:dmarc@mycompany.com'],
                              }),
                              status: Type.Boolean({
                                description: 'Whether the record is properly configured',
                                examples: [false],
                              }),
                            },
                            { description: 'DMARC policy record' },
                          ),
                        },
                        { description: 'DNS records required for domain authentication' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Domain created successfully',
        },
        '400': ErrorModelResponse,
      },
      description:
        'Creates a new domain in Brevo.\n\nUse this to:\n- Add new domains for sending emails\n- Set up domain authentication for better deliverability\n- Configure DNS records for email authentication\n- Establish domain-based sender identities\n\nKey information returned:\n- Created domain ID and configuration\n- Required DNS records for authentication\n- Domain provider detection results\n- Setup instructions and next steps',
      tags: ['Domains'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: 'Domain name to be added',
            examples: ['mycompany.com'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/domains/:domainName',
    describeRoute({
      summary: 'Get a sender domain configuration',
      operationId: 'getDomainConfiguration',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                authenticated_domain: {
                  summary: 'Fully authenticated domain configuration',
                  value: {
                    domain: 'mycompany.com',
                    verified: true,
                    authenticated: true,
                    dns_records: {
                      brevo_code: {
                        host_name: '@',
                        type: 'TXT',
                        value: 'brevo-code=abc123def456',
                        status: true,
                      },
                      dkim_record: {
                        host_name: 'mail._domainkey',
                        type: 'TXT',
                        value: 'v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...',
                        status: true,
                      },
                      dmarc_record: {
                        host_name: '_dmarc',
                        type: 'TXT',
                        value: 'v=DMARC1; p=quarantine; rua=mailto:dmarc@mycompany.com',
                        status: true,
                      },
                    },
                  },
                },
                partially_configured_domain: {
                  summary: 'Domain with incomplete DNS configuration',
                  value: {
                    domain: 'test.example.com',
                    verified: false,
                    authenticated: false,
                    dns_records: {
                      brevo_code: {
                        host_name: '@',
                        type: 'TXT',
                        value: 'brevo-code=xyz789abc123',
                        status: false,
                      },
                      dkim_record: {
                        host_name: 'mail._domainkey',
                        type: 'TXT',
                        value: 'v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...',
                        status: true,
                      },
                      dmarc_record: {
                        host_name: '_dmarc',
                        type: 'TXT',
                        value: 'v=DMARC1; p=none; rua=mailto:dmarc@example.com',
                        status: false,
                      },
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    domain: Type.String({
                      description: 'Domain name',
                      examples: ['mycompany.com'],
                    }),
                    verified: Type.Boolean({
                      description:
                        'Status of domain verification (true=verified, false=non\nverified)',
                      examples: [true],
                    }),
                    authenticated: Type.Boolean({
                      description:
                        'Status of domain authentication (true=authenticated, false=non\nauthenticated)',
                      examples: [false],
                    }),
                    dns_records: Type.Object(
                      {
                        brevo_code: Type.Object(
                          {
                            host_name: Type.String({
                              description: 'DNS record hostname',
                              examples: ['@'],
                            }),
                            type: Type.String({
                              description: 'DNS record type',
                              examples: ['TXT'],
                            }),
                            value: Type.String({
                              description: 'DNS record value',
                              examples: ['brevo-code=abc123def456'],
                            }),
                            status: Type.Boolean({
                              description: 'Whether the record is properly configured',
                              examples: [true],
                            }),
                          },
                          { description: 'Brevo verification code record' },
                        ),
                        dkim_record: Type.Object(
                          {
                            host_name: Type.String({
                              description: 'DNS record hostname',
                              examples: ['mail._domainkey'],
                            }),
                            type: Type.String({
                              description: 'DNS record type',
                              examples: ['TXT'],
                            }),
                            value: Type.String({
                              description: 'DNS record value',
                              examples: ['v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...'],
                            }),
                            status: Type.Boolean({
                              description: 'Whether the record is properly configured',
                              examples: [true],
                            }),
                          },
                          { description: 'DKIM authentication record' },
                        ),
                        dmarc_record: Type.Object(
                          {
                            host_name: Type.String({
                              description: 'DNS record hostname',
                              examples: ['_dmarc'],
                            }),
                            type: Type.String({
                              description: 'DNS record type',
                              examples: ['TXT'],
                            }),
                            value: Type.String({
                              description: 'DNS record value',
                              examples: ['v=DMARC1; p=quarantine; rua=mailto:dmarc@mycompany.com'],
                            }),
                            status: Type.Boolean({
                              description: 'Whether the record is properly configured',
                              examples: [true],
                            }),
                          },
                          { description: 'DMARC policy record' },
                        ),
                      },
                      { description: 'DNS records configuration and status' },
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Domain configuration retrieved successfully',
        },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      description:
        'Retrieves configuration of a specific domain, to know if the domain is valid or not.\n\nUse this to:\n- Check domain configuration\n- Validate a domain configuration\n- Monitor DNS record status\n- Troubleshoot authentication issues\n\nKey information returned:\n- Domain verification and authentication status\n- DNS records configuration and validation status\n- Detailed authentication requirements',
      tags: ['Domains'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/senders/domains/:domainName',
    describeRoute({
      summary: 'Delete a sender domain',
      operationId: 'deleteDomain',
      responses: {
        '200': { content: {}, description: 'Domain deleted successfully' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      description:
        'Deletes a domain from Brevo.\n\nUse this to:\n- Remove existing domains\n- Clean up unused domain configurations\n- Remove test domains\n\nKey information returned:\n- Success confirmation message',
      tags: ['Domains'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/senders/domains/:domainName/authenticate',
    describeRoute({
      summary: 'Authenticate a sender domain',
      operationId: 'authenticateDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                successful_authentication: {
                  summary: 'Successful domain authentication',
                  value: {
                    domain_name: 'mycompany.com',
                    message: 'Domain has been authenticated successfully.',
                  },
                },
                authentication_completed: {
                  summary: 'Authentication process completed',
                  value: {
                    domain_name: 'newsletter.example.com',
                    message:
                      'Domain authentication completed. Your domain is now ready for sending.',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    domain_name: Type.String({
                      description: 'Domain name that was authenticated',
                      examples: ['mycompany.com'],
                    }),
                    message: Type.String({
                      description: 'Success message confirming authentication',
                      examples: ['Domain has been authenticated successfully.'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Domain authenticated successfully',
        },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      description:
        'Authenticates a specific domain.\n\nUse this to:\n- Authenticate a domain\n- Verify DNS record configuration\n- Complete domain setup for sending\n- Enable domain for email authentication\n\nKey information returned:\n- Authentication success confirmation\n- Domain readiness status for email sending',
      tags: ['Domains'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/ips',
    describeRoute({
      summary: 'Get all the dedicated IPs for your account',
      operationId: 'getIps',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                standard_account_response: {
                  summary: 'Standard account with no dedicated IPs',
                  value: { ips: [] },
                },
                dedicated_ip_account_response: {
                  summary: 'Account with dedicated IPs configured',
                  value: {
                    ips: [
                      { active: true, domain: 'mailing.enterprise.com', ip: '192.168.1.100' },
                      { active: true, domain: 'newsletter.enterprise.com', ip: '192.168.1.101' },
                      {
                        active: false,
                        domain: 'notifications.enterprise.com',
                        ip: '192.168.1.102',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ips: Type.Array(
                      Type.Object({
                        id: Type.Integer({ description: 'ID of the dedicated IP', examples: [1] }),
                        active: Type.Boolean({
                          description: 'Status of the IP (true=active, false=inactive)',
                          examples: [true],
                        }),
                        domain: Type.String({
                          description: 'Domain associated to the IP',
                          examples: ['mailing.enterprise.com'],
                        }),
                        ip: Type.String({
                          description: 'Dedicated IP address',
                          examples: ['192.168.1.100'],
                        }),
                      }),
                      {
                        description:
                          'Dedicated IP(s) available on your account. Returns empty array\nfor standard accounts without dedicated IPs.',
                      },
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'List of dedicated IPs retrieved successfully',
        },
        '400': ErrorModelResponse,
      },
      description:
        'Retrieves all dedicated IPs associated with your Brevo account.\n\nUse this to:\n- List all your dedicated IPs\n- Check the status of your dedicated IPs (active/inactive)\n- Find IP addresses and associated domains for configuration purposes\n- Monitor your IP reputation and deliverability\n- Verify available IPs for sender configuration\n\nKey information returned:\n- IP ID and address\n- Associated domain\n- Active status\n- IP configuration details',
      tags: ['Senders'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/senders/:senderId',
    describeRoute({
      summary: 'Update a sender',
      operationId: 'updateSender',
      responses: {
        '204': { content: {}, description: 'Sender updated successfully' },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Sender ID not found',
        },
      },
      description:
        "Updates an existing email sender's configuration.\n\nUse this to:\n- Modify sender display name or email address\n- Update dedicated IP associations\n- Change sender configuration settings\n- Correct sender information\n\nKey information returned:\n- Success confirmation\n- Updated sender details",
      tags: ['Senders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          senderId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(
            Type.String({
              format: 'email',
              description: 'From Email to update the sender',
              examples: ['newsupport@mycompany.com'],
            }),
          ),
          ips: Type.Optional(
            Type.Array(
              Type.Object({
                domain: Type.String({
                  description: 'Domain of the IP',
                  examples: ['mycompany.com'],
                }),
                ip: Type.String({
                  description: 'Dedicated IP available in your account',
                  examples: ['192.168.1.100'],
                }),
                weight: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 100,
                    description:
                      "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                    examples: [50],
                  }),
                ),
              }),
              {
                description:
                  '**Only in case of dedicated IP**. IPs to associate to the\nsender. If passed, will replace all the existing IPs. Not required for standard accounts.',
              },
            ),
          ),
          name: Type.Optional(
            Type.String({
              description: 'From Name to update the sender',
              examples: ['Support Team'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/senders/:senderId',
    describeRoute({
      summary: 'Delete a sender',
      operationId: 'deleteSender',
      responses: {
        '204': { content: {}, description: 'Sender deleted successfully' },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Sender ID not found',
        },
      },
      description:
        'Deletes an email sender from your Brevo account.\n\nUse this to:\n- Remove senders that are no longer needed\n- Clean up sender configurations\n- Remove duplicate or test senders\n\nKey information returned:\n- Success confirmation message',
      tags: ['Senders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          senderId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/:senderId/ips',
    describeRoute({
      summary: 'Get all the dedicated IPs for a specific sender',
      operationId: 'getIpsFromSender',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                standard_account_response: {
                  summary: 'Response for standard accounts (no dedicated IPs)',
                  value: { ips: [] },
                },
                dedicated_ip_response: {
                  summary: 'Response for accounts with dedicated IPs',
                  value: {
                    ips: [
                      { domain: 'mailing.enterprise.com', id: 3, ip: '192.168.1.100', weight: 40 },
                      {
                        domain: 'newsletter.enterprise.com',
                        id: 5,
                        ip: '192.168.1.101',
                        weight: 60,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ips: Type.Array(
                      Type.Object({
                        domain: Type.String({
                          description: 'Domain associated to the IP',
                          examples: ['mailing.enterprise.com'],
                        }),
                        id: Type.Integer({ description: 'ID of the dedicated IP', examples: [3] }),
                        ip: Type.String({
                          description: 'Dedicated IP address',
                          examples: ['192.168.1.100'],
                        }),
                        weight: Type.Integer({
                          description: 'Weight of the IP for this sender',
                          examples: [75],
                        }),
                      }),
                      {
                        description:
                          'Dedicated IP(s) linked to a sender. Returns empty array for standard accounts\nwithout dedicated IPs.',
                      },
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'List of dedicated IPs retrieved successfully',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Sender ID not found',
        },
      },
      description:
        'Retrieves the dedicated IPs associated with a specific sender.\n\nUse this to:\n- Check IP configuration for a sender\n- Verify dedicated IP associations\n- Get IP details for troubleshooting\n- Monitor sender IP configuration\n\nKey information returned:\n- List of associated dedicated IPs\n- IP addresses and domain configurations\n- IP status and settings',
      tags: ['Senders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          senderId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/senders/:senderId/validate',
    describeRoute({
      summary: 'Validate a sender using OTP',
      operationId: 'validateSenderByOTP',
      responses: {
        '204': { content: {}, description: 'Sender verified successfully' },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Sender ID not found',
        },
      },
      description:
        'Validates a sender using the OTP (One-Time Password) received via email.\n\nUse this to:\n- Complete sender verification process\n- Activate a newly created sender\n- Verify ownership of the sender email address\n- Enable the sender for use in email campaigns\n\nKey information returned:\n- Success confirmation of sender verification\n- Sender activation status',
      tags: ['Senders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          senderId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          otp: Type.Integer({
            minimum: 100000,
            maximum: 999999,
            description: '6 digit OTP received on email',
            examples: [123456],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
