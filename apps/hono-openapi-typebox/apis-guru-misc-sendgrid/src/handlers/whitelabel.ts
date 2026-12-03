import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthenticationDomainSchema,
  DomainAuthentication200ResponseSchema,
  DomainAuthenticationDomainSpfSchema,
  LinkBranding200ResponseSchema,
  ReverseDnsSchema,
} from '../components'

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

export const whitelabelHandler = new Hono()
  .post(
    '/whitelabel/dns/email',
    describeRoute({
      description:
        '**This endpoint is used to share DNS records with a colleagues**\n\nUse this endpoint to send SendGrid-generated DNS record information to a co-worker so they can enter it into your DNS provider to validate your domain and link branding. \n\nWhat type of records are sent will depend on whether you have chosen Automated Security or not. When using Automated Security, SendGrid provides you with three CNAME records. If you turn Automated Security off, you are instead given TXT and MX records.\n\nIf you pass a `link_id` to this endpoint, the generated email will supply the DNS records necessary to complete [Link Branding](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-link-branding/) setup. If you pass a `domain_id` to this endpoint, the generated email will supply the DNS records needed to complete [Domain Authentication](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-domain-authentication/). Passing both IDs will generate an email with the records needed to complete both setup steps.\n\nYou can retrieve all your domain IDs from the returned `id` fields for each domain using the "List all authenticated domains" endpoint. You can retrieve all of your link IDs using the "Retrieve all branded links" endpoint.',
      operationId: 'POST_whitelabel-dns-email',
      responses: {
        '204': { description: '' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Object({
                        error: Type.Optional(Type.String()),
                        field: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Email DNS records to a co-worker',
      tags: ['Email CNAME records'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            domain_id: Type.Integer({
              minimum: 0,
              description: 'The ID of your SendGrid domain record.',
            }),
            email: Type.String({
              format: 'email',
              description: 'The email address to send the DNS information to.',
            }),
            link_id: Type.Integer({ minimum: 0 }),
            message: Type.Optional(
              Type.String({
                description:
                  'A custom text block to include in the email body sent with the records.',
                default: 'Please set these DNS records in our hosting solution.',
              }),
            ),
          },
          {
            examples: [
              {
                domain_id: 46873408,
                email: 'my_colleague@example.com',
                link_id: 29719392,
                message: 'DNS Record for verification',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/domains',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of all domains you have authenticated.**',
      operationId: 'GET_whitelabel-domains',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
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
                },
              },
              schema: resolver(toStandardSchemaV1(DomainAuthentication200ResponseSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List all authenticated domains',
      tags: ['Domain Authentication'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          exclude_subusers: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          username: Type.Optional(Type.String()),
          domain: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/domains',
    describeRoute({
      description:
        '**This endpoint allows you to authenticate a domain.**\n\nIf you are authenticating a domain for a subuser, you have two options:\n1. Use the "username" parameter. This allows you to authenticate a domain on behalf of your subuser. This means the subuser is able to see and modify the authenticated domain.\n2. Use the Association workflow (see Associate Domain section). This allows you to authenticate a domain created by the parent to a subuser. This means the subuser will default to the assigned domain, but will not be able to see or modify that authenticated domain. However, if the subuser authenticates their own domain it will overwrite the assigned domain.',
      operationId: 'POST_whitelabel-domains',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    automatic_security: true,
                    custom_spf: false,
                    default: true,
                    dns: {
                      dkim1: {
                        data: 's1.domainkey.u1446226.wl.sendgrid.net',
                        host: 's1._domainkey.example.com',
                        type: 'cname',
                        valid: false,
                      },
                      dkim2: {
                        data: 's2.domainkey.u1446226.wl.sendgrid.net',
                        host: 's2._domainkey.example.com',
                        type: 'cname',
                        valid: false,
                      },
                      mail_cname: {
                        data: 'u1446226.wl.sendgrid.net',
                        host: 'example.example.com',
                        type: 'cname',
                        valid: false,
                      },
                    },
                    domain: 'example.com',
                    id: 302183,
                    ips: [],
                    legacy: false,
                    subdomain: 'example',
                    user_id: 1446226,
                    username: 'mbernier',
                    valid: false,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AuthenticationDomainSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Authenticate a domain',
      tags: ['Domain Authentication'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            automatic_security: Type.Optional(
              Type.Boolean({
                description:
                  'Whether to allow SendGrid to manage your SPF records, DKIM keys, and DKIM key rotation.',
              }),
            ),
            custom_dkim_selector: Type.Optional(
              Type.String({
                description: 'Add a custom DKIM selector. Accepts three letters or numbers.',
              }),
            ),
            custom_spf: Type.Optional(
              Type.Boolean({
                description:
                  'Specify whether to use a custom SPF or allow SendGrid to manage your SPF. This option is only available to authenticated domains set up for manual security.',
              }),
            ),
            default: Type.Optional(
              Type.Boolean({
                description:
                  "Whether to use this authenticated domain as the fallback if no authenticated domains match the sender's domain.",
              }),
            ),
            domain: Type.String({ description: 'Domain being authenticated.' }),
            ips: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'The IP addresses that will be included in the custom SPF record for this authenticated domain.',
              }),
            ),
            subdomain: Type.Optional(
              Type.String({ description: 'The subdomain to use for this authenticated domain.' }),
            ),
            username: Type.Optional(
              Type.String({ description: 'The username associated with this domain.' }),
            ),
          },
          {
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
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/domains/default',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve the default authentication for a domain.**\n\nWhen creating or updating a domain authentication, you can set the domain as a default. The default domain will be used to send all mail. If you have multiple authenticated domains, the authenticated domain matching the domain of the From address will be used, and the default will be overridden.\n\nThis endpoint will return a default domain and its details only if a default is set. You are not required to set a default. If you do not set a default domain, this endpoint will return general information about your domain authentication status.',
      operationId: 'GET_whitelabel-domains-default',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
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
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(DomainAuthentication200ResponseSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get the default authentication',
      tags: ['Domain Authentication'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ domain: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/domains/subuser',
    describeRoute({
      description:
        "**This endpoint allows you to retrieve all of the authenticated domains that have been assigned to a specific subuser.**\n\nAuthenticated domains can be associated with (i.e. assigned to) subusers from a parent account. This functionality allows subusers to send mail using their parent's domain authentication. To associate an authenticated domain with a subuser, the parent account must first authenticate and validate the domain. The parent may then associate the authenticated domain via the subuser management tools.",
      operationId: 'GET_whitelabel-domains-subuser',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    automatic_security: false,
                    custom_spf: true,
                    default: false,
                    dns: {
                      dkim: {
                        data: 'k=rsa; t=s; p=publicKey',
                        host: 's1._domainkey.example.com',
                        type: 'txt',
                        valid: false,
                      },
                      domain_spf: {
                        data: 'v=spf1 include:mail.example.com -all',
                        host: 'example.com',
                        type: 'txt',
                        valid: false,
                      },
                      mail_server: {
                        data: 'sendgrid.net',
                        host: 'mail.example.com',
                        type: 'mx',
                        valid: false,
                      },
                      subdomain_spf: {
                        data: 'v=spf1 ip4:192.168.1.1 ip4:192.168.0.1 -all',
                        host: 'mail.example.com',
                        type: 'txt',
                        valid: false,
                      },
                    },
                    domain: 'example.com',
                    id: 1,
                    ips: [],
                    legacy: false,
                    subdomain: 'mail',
                    user_id: 7,
                    username: 'mail@example.com',
                    valid: false,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DomainAuthenticationDomainSpfSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List the authenticated domain associated with the given user.',
      tags: ['Domain Authentication'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/domains/subuser',
    describeRoute({
      description:
        "**This endpoint allows you to disassociate a specific authenticated domain from a subuser.**\n\nAuthenticated domains can be associated with (i.e. assigned to) subusers from a parent account. This functionality allows subusers to send mail using their parent's domain authentication. To associate an authenticated domain with a subuser, the parent account must first authenticate and validate the domain. The parent may then associate the authenticated domain via the subuser management tools.",
      operationId: 'DELETE_whitelabel-domains-subuser',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Disassociate an authenticated domain from a given user.',
      tags: ['Domain Authentication'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ username: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/domains/:domain_id',
    describeRoute({
      description: '**This endpoint allows you to retrieve a specific authenticated domain.**',
      operationId: 'GET_whitelabel-domains-domain_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
                },
              },
              schema: resolver(toStandardSchemaV1(AuthenticationDomainSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve an authenticated domain',
      tags: ['Domain Authentication'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/domains/:domain_id',
    describeRoute({
      description: '**This endpoint allows you to delete an authenticated domain.**',
      operationId: 'DELETE_whitelabel-domains-domain_id',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete an authenticated domain.',
      tags: ['Domain Authentication'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/whitelabel/domains/:domain_id',
    describeRoute({
      description:
        '**This endpoint allows you to update the settings for an authenticated domain.**',
      operationId: 'PATCH_whitelabel-domains-domain_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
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
                },
              },
              schema: resolver(toStandardSchemaV1(DomainAuthentication200ResponseSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update an authenticated domain',
      tags: ['Domain Authentication'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            custom_spf: Type.Optional(
              Type.Boolean({
                description:
                  'Indicates whether to generate a custom SPF record for manual security.',
                default: false,
              }),
            ),
            default: Type.Optional(
              Type.Boolean({
                description: 'Indicates whether this is the default authenticated domain.',
                default: false,
              }),
            ),
          },
          { examples: [{ custom_spf: true, default: false }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/domains/:domain_id/subuser',
    describeRoute({
      description:
        "**This endpoint allows you to associate a specific authenticated domain with a subuser.**\n\nAuthenticated domains can be associated with (i.e. assigned to) subusers from a parent account. This functionality allows subusers to send mail using their parent's domain authentication. To associate an authenticated domain with a subuser, the parent account must first authenticate and validate the domain. The parent may then associate the authenticated domain via the subuser management tools.",
      operationId: 'POST_whitelabel-domains-domain_id-subuser',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    automatic_security: false,
                    custom_spf: true,
                    default: false,
                    dns: {
                      dkim: {
                        data: 'k=rsa; t=s; p=publicKey',
                        host: 's1._domainkey.example.com',
                        type: 'txt',
                        valid: false,
                      },
                      domain_spf: {
                        data: 'v=spf1 include:mail.example.com -all',
                        host: 'example.com',
                        type: 'txt',
                        valid: false,
                      },
                      mail_server: {
                        data: 'sendgrid.net',
                        host: 'mail.example.com',
                        type: 'mx',
                        valid: false,
                      },
                      subdomain_spf: {
                        data: 'v=spf1 ip4:192.168.1.1 ip4:192.168.0.1 -all',
                        host: 'mail.example.com',
                        type: 'txt',
                        valid: false,
                      },
                    },
                    domain: 'example.com',
                    id: 1,
                    ips: [],
                    legacy: false,
                    subdomain: 'mail',
                    user_id: 7,
                    username: 'mail@example.com',
                    valid: false,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DomainAuthenticationDomainSpfSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Associate an authenticated domain with a given user.',
      tags: ['Domain Authentication'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          domain_id: Codec(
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
        Type.Object(
          {
            username: Type.String({
              description: 'Username to associate with the authenticated domain.',
            }),
          },
          { examples: [{ username: 'jdoe' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/domains/:id/ips',
    describeRoute({
      description: '**This endpoint allows you to add an IP address to an authenticated domain.**',
      operationId: 'POST_whitelabel-domains-id-ips',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    automatic_security: false,
                    custom_spf: true,
                    default: false,
                    dns: {
                      dkim: {
                        data: 'k=rsa; t=s; p=publicKey',
                        host: 's1._domainkey.example.com',
                        type: 'txt',
                        valid: false,
                      },
                      domain_spf: {
                        data: 'v=spf1 include:mail.example.com -all',
                        host: 'example.com',
                        type: 'txt',
                        valid: false,
                      },
                      mail_server: {
                        data: 'sendgrid.net',
                        host: 'mail.example.com',
                        type: 'mx',
                        valid: false,
                      },
                      subdomain_spf: {
                        data: 'v=spf1 ip4:192.168.1.1 ip4:192.168.0.1 -all',
                        host: 'mail.example.com',
                        type: 'txt',
                        valid: false,
                      },
                    },
                    domain: 'example.com',
                    id: 1,
                    ips: [],
                    legacy: false,
                    subdomain: 'mail',
                    user_id: 7,
                    username: 'john@example.com',
                    valid: false,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DomainAuthenticationDomainSpfSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add an IP to an authenticated domain',
      tags: ['Domain Authentication'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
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
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            ip: Type.String({
              description:
                'IP to associate with the domain. Used for manually specifying IPs for custom SPF.',
            }),
          },
          { examples: [{ ip: '192.168.0.1' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/domains/:id/ips/:ip',
    describeRoute({
      description:
        "**This endpoint allows you to remove an IP address from that domain's authentication.**",
      operationId: 'DELETE_whitelabel-domains-id-ips-ip',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    automatic_security: false,
                    custom_spf: true,
                    default: false,
                    dns: {
                      dkim: {
                        data: 'k=rsa; t=s; p=publicKey',
                        host: 's1._domainkey.example.com',
                        type: 'txt',
                        valid: false,
                      },
                      domain_spf: {
                        data: 'v=spf1 include:mail.example.com -all',
                        host: 'example.com',
                        type: 'txt',
                        valid: false,
                      },
                      mail_server: {
                        data: 'sendgrid.net',
                        host: 'mail.example.com',
                        type: 'mx',
                        valid: false,
                      },
                      subdomain_spf: {
                        data: 'v=spf1 ip4:192.168.1.1 ip4:192.168.0.1 -all',
                        host: 'mail.example.com',
                        type: 'txt',
                        valid: false,
                      },
                    },
                    domain: 'example.com',
                    id: 1,
                    ips: [],
                    legacy: false,
                    subdomain: 'mail',
                    user_id: 7,
                    username: 'mail@example.com',
                    valid: false,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DomainAuthenticationDomainSpfSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove an IP from an authenticated domain.',
      tags: ['Domain Authentication'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          ip: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/domains/:id/validate',
    describeRoute({
      description:
        '**This endpoint allows you to validate an authenticated domain. If it fails, it will return an error message describing why the domain could not be validated.**',
      operationId: 'POST_whitelabel-domains-id-validate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 1,
                    valid: true,
                    validation_resuts: {
                      dkim1: { reason: null, valid: true },
                      dkim2: { reason: null, valid: true },
                      mail_cname: {
                        reason:
                          'Expected your MX record to be "mx.sendgrid.net" but found "example.com".',
                        valid: false,
                      },
                      spf: { reason: null, valid: true },
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.Integer({ description: 'The ID of the authenticated domain.' }),
                    ),
                    valid: Type.Optional(
                      Type.Boolean({
                        description: 'Indicates if this is a valid authenticated domain.',
                      }),
                    ),
                    validation_results: Type.Optional(
                      Type.Object(
                        {
                          dkim1: Type.Optional(
                            Type.Object(
                              {
                                reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                valid: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates if the DNS record is valid.',
                                  }),
                                ),
                              },
                              { description: 'A DNS record for this authenticated domain.' },
                            ),
                          ),
                          dkim2: Type.Optional(
                            Type.Object(
                              {
                                reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                valid: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates if the DNS record is valid.',
                                  }),
                                ),
                              },
                              { description: 'A DNS record for this authenticated domain.' },
                            ),
                          ),
                          mail_cname: Type.Optional(
                            Type.Object(
                              {
                                reason: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'The reason this record is invalid.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                valid: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates if this DNS record is valid.',
                                  }),
                                ),
                              },
                              { description: 'The CNAME record for the authenticated domain.' },
                            ),
                          ),
                          spf: Type.Optional(
                            Type.Object(
                              {
                                reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                valid: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates if the SPF record is valid.',
                                  }),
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
                ),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ message: 'internal error getting TXT' }] } },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          message: Type.String({
                            description: 'A message explaining the reason for the error.',
                          }),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Validate a domain authentication.',
      tags: ['Domain Authentication'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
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
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/ips',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve all of the Reverse DNS records created by this account.**\n\nYou may include a search key by using the `ip` query string parameter. This enables you to perform a prefix search for a given IP segment (e.g., `?ip="192."`).\n\nUse the `limit` query string parameter to reduce the number of records returned. All records will be returned if you have fewer records than the specified limit.\n\nThe `offset` query string parameter allows you to specify a non-zero index from which records will be returned. For example, if you have ten records, `?offset=5` will return the last five records (at indexes 5 through 9). The list starts at index zero.',
      operationId: 'GET_whitelabel-ips',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      a_record: {
                        data: '192.168.1.1',
                        host: 'o1.email.example.com',
                        type: 'a',
                        valid: true,
                      },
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
                    {
                      a_record: {
                        data: '192.168.1.2',
                        host: 'o2.email.example.com',
                        type: 'a',
                        valid: true,
                      },
                      domain: 'example.com',
                      id: 2,
                      ip: '192.168.1.2',
                      legacy: false,
                      rdns: 'o2.email.example.com',
                      subdomain: 'email',
                      users: [
                        { user_id: 7, username: 'john@example.com' },
                        { user_id: 9, username: 'jane@example2.com' },
                      ],
                      valid: true,
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ReverseDnsSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all reverse DNS records',
      tags: ['Reverse DNS'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ip: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/ips',
    describeRoute({
      description: '**This endpoint allows you to set up reverse DNS.**',
      operationId: 'POST_whitelabel-ips',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    a_record: {
                      data: '192.168.1.2',
                      host: 'o1.email.example.com',
                      type: 'a',
                      valid: true,
                    },
                    domain: 'example.com',
                    id: 123,
                    ip: '192.168.1.2',
                    legacy: false,
                    rdns: 'o1.email.example.com',
                    subdomain: 'email',
                    users: [],
                    valid: true,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ReverseDnsSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Set up reverse DNS',
      tags: ['Reverse DNS'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            domain: Type.String({
              description:
                'The root, or sending, domain that will be used to send message from the IP address.',
            }),
            ip: Type.String({
              description: 'The IP address for which you want to set up reverse DNS.',
            }),
            subdomain: Type.Optional(
              Type.String({
                description:
                  'The subdomain that will be used to send emails from the IP address. This should be the same as the subdomain used to set up an authenticated domain.',
              }),
            ),
          },
          { examples: [{ domain: 'example.com', ip: '192.168.1.1', subdomain: 'email' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/ips/:id',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a reverse DNS record.**\n\nYou can retrieve the IDs associated with all your reverse DNS records using the "Retrieve all reverse DNS records" endpoint.',
      operationId: 'GET_whitelabel-ips-id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    a_record: {
                      data: '192.168.1.1',
                      host: 'o1.email.example.com',
                      type: 'a',
                      valid: true,
                    },
                    domain: 'example.com',
                    id: 123,
                    ip: '192.168.1.1',
                    legacy: false,
                    rdns: 'o1.email.example.com',
                    subdomain: 'email',
                    users: [{ user_id: 7, username: 'john@example.com' }],
                    valid: true,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ReverseDnsSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a reverse DNS record',
      tags: ['Reverse DNS'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/ips/:id',
    describeRoute({
      description:
        '**This endpoint allows you to delete a reverse DNS record.**\n\nA call to this endpoint will respond with a 204 status code if the deletion was successful.\n\nYou can retrieve the IDs associated with all your reverse DNS records using the "Retrieve all reverse DNS records" endpoint.',
      operationId: 'DELETE_whitelabel-ips-id',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a reverse DNS record',
      tags: ['Reverse DNS'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/ips/:id/validate',
    describeRoute({
      description:
        '**This endpoint allows you to validate a reverse DNS record.**\n\nAlways check the `valid` property of the response’s `validation_results.a_record` object. This field will indicate whether it was possible to validate the reverse DNS record. If the `validation_results.a_record.valid` is `false`, this indicates only that Twilio SendGrid could not determine the validity your reverse DNS record — it may still be valid.\n\nIf validity couldn’t be determined, you can check the value of `validation_results.a_record.reason` to find out why.\n\nYou can retrieve the IDs associated with all your reverse DNS records using the "Retrieve all reverse DNS records" endpoint.',
      operationId: 'POST_whitelabel-ips-id-validate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 123456,
                    valid: false,
                    validation_results: {
                      a_record: {
                        reason:
                          'Failed to resolve A Record at o1.ptr4283.example.com: lookup o1.ptr4283.example.com on 192.168.0.10:53: no such host',
                        valid: false,
                      },
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Integer({ description: 'The ID of the reverse DNS record.' }),
                    valid: Type.Union([Type.Literal(true), Type.Literal(false)], {
                      description: 'Indicates if the reverse DNS record is valid.',
                    }),
                    validation_results: Type.Object(
                      {
                        a_record: Type.Optional(
                          Type.Object({
                            reason: Type.Union([
                              Type.String({
                                description:
                                  'The reason the reverse DNS record could not be validated. Is `null` if the reverse DNS record was validated.',
                              }),
                              Type.Null(),
                            ]),
                            valid: Type.Union([Type.Literal(true), Type.Literal(false)], {
                              description:
                                'Indicates if the reverse DNS record could be validated.',
                            }),
                          }),
                        ),
                      },
                      { description: 'The specific results of the validation.' },
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ message: 'Reverse DNS record not found.' }] } },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({
                          description:
                            'A message describing why the reverse DNS could not be validated.',
                        }),
                      }),
                      { description: 'The error messages for the failed validation.' },
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unexpected error in API call. See HTTP response body for details.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ message: 'internal error getting rDNS' }] } },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({
                          description:
                            'A message describing why the IP whitelabel could not be validated.',
                        }),
                      }),
                      { description: 'The error messages for the failed validation.' },
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Validate a reverse DNS record',
      tags: ['Reverse DNS'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/links',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve all branded links**.\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
      operationId: 'GET_whitelabel-links',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      default: true,
                      dns: {
                        domain_cname: {
                          data: 'sendgrid.net',
                          host: 'mail.example.com',
                          type: 'cname',
                          valid: true,
                        },
                        owner_cname: {
                          data: 'sendgrid.net',
                          host: '7.example.com',
                          type: 'cname',
                          valid: true,
                        },
                      },
                      domain: 'example.com',
                      id: 1,
                      legacy: false,
                      subdomain: 'mail',
                      user_id: 7,
                      username: 'john@example.com',
                      valid: true,
                    },
                    {
                      default: false,
                      dns: {
                        domain_cname: {
                          data: 'sendgrid.net',
                          host: 'news.example2.com',
                          type: 'cname',
                          valid: true,
                        },
                        owner_cname: {
                          data: 'sendgrid.net',
                          host: '8.example2.com',
                          type: 'cname',
                          valid: false,
                        },
                      },
                      domain: 'example2.com',
                      id: 2,
                      legacy: false,
                      subdomain: 'news',
                      user_id: 8,
                      username: 'john@example.com',
                      valid: false,
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(LinkBranding200ResponseSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all branded links',
      tags: ['Link branding'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/links',
    describeRoute({
      description:
        '**This endpoint allows you to create a new branded link.**\n\nTo create the link branding, supply the root domain and, optionally, the subdomain — these go into separate fields in your request body. The root domain should match your FROM email address. If you provide a  subdomain, it must be different from the subdomain you used for authenticating your domain.\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
      operationId: 'POST_whitelabel-links',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    default: false,
                    dns: {
                      domain_cname: {
                        data: 'sendgrid.net',
                        host: 'mail.example.com',
                        type: 'cname',
                        valid: true,
                      },
                      owner_cname: {
                        data: 'sendgrid.net',
                        host: '7.example.com',
                        type: 'cname',
                        valid: true,
                      },
                    },
                    domain: 'example.com',
                    id: 1,
                    legacy: false,
                    subdomain: 'mail',
                    user_id: 7,
                    username: 'john@example.com',
                    valid: true,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(LinkBranding200ResponseSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create a branded link',
      tags: ['Link branding'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            default: Type.Optional(
              Type.Union([Type.Literal(true), Type.Literal(false)], {
                description:
                  'Indicates if you want to use this link branding as the default or fallback. When setting a new default, the existing default link branding will have its default status removed automatically.',
              }),
            ),
            domain: Type.String({
              description:
                'The root domain for the subdomain that you are creating the link branding for. This should match your FROM email address.',
            }),
            subdomain: Type.Optional(
              Type.String({
                description:
                  'The subdomain to create the link branding for. Must be different from the subdomain you used for authenticating your domain.',
              }),
            ),
          },
          { examples: [{ default: true, domain: 'example.com', subdomain: 'mail' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/links/default',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve the default branded link.**\n\nThe default branded link is the actual URL to be used when sending messages. If you have more than one branded link, the default is determined by the following order:\n\n* The validated branded link marked as `default` (set when you call the "Create a branded link" endpoint or by calling the "Update a branded link" endpoint on an existing link)\n* Legacy branded links (migrated from the whitelabel wizard)\n* Default SendGrid-branded links (i.e., `100.ct.sendgrid.net`)\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
      operationId: 'GET_whitelabel-links-default',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    default: false,
                    dns: {
                      domain_cname: {
                        data: 'sendgrid.net',
                        host: 'mail.example.com',
                        type: 'cname',
                        valid: true,
                      },
                      owner_cname: {
                        data: 'sendgrid.net',
                        host: '7.example.com',
                        type: 'cname',
                        valid: true,
                      },
                    },
                    domain: 'example.com',
                    id: 1,
                    legacy: false,
                    subdomain: 'mail',
                    user_id: 7,
                    username: 'john@example.com',
                    valid: true,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(LinkBranding200ResponseSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve the default branded link',
      tags: ['Link branding'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ domain: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/links/subuser',
    describeRoute({
      description:
        "**This endpoint allows you to retrieve the branded link associated with a subuser.**\n\nLink branding can be associated with subusers from the parent account. This functionality allows subusers to send mail using their parent's link branding. To associate link branding, the parent account must first create a branded link and then validate it. The parent may then associate that branded link with a subuser via the API or the [Subuser Management page of the Twilio SendGrid App](https://app.sendgrid.com/settings/subusers).",
      operationId: 'GET_whitelabel-links-subuser',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    default: false,
                    dns: {
                      domain_cname: {
                        data: 'sendgrid.net',
                        host: 'mail.example.com',
                        type: 'cname',
                        valid: true,
                      },
                      owner_cname: {
                        data: 'sendgrid.net',
                        host: '7.example.com',
                        type: 'cname',
                        valid: true,
                      },
                    },
                    domain: 'example.com',
                    id: 1,
                    legacy: false,
                    subdomain: 'mail',
                    user_id: 7,
                    username: 'john@example.com',
                    valid: true,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(LinkBranding200ResponseSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: "Retrieve a subuser's branded link",
      tags: ['Link branding'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/links/subuser',
    describeRoute({
      description:
        "**This endpoint allows you to take a branded link away from a subuser.**\n\nLink branding can be associated with subusers from the parent account. This functionality allows subusers to send mail using their parent's link branding. To associate link branding, the parent account must first create a branded link and validate it. The parent may then associate that branded link with a subuser via the API or the [Subuser Management page of the Twilio SendGrid App](https://app.sendgrid.com/settings/subusers).\n\nYour request will receive a response with a 204 status code if the disassociation was successful.",
      operationId: 'DELETE_whitelabel-links-subuser',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Disassociate a branded link from a subuser',
      tags: ['Link branding'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/links/:id',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a specific branded link by providing its ID.**\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
      operationId: 'GET_whitelabel-links-id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    default: false,
                    dns: {
                      domain_cname: {
                        data: 'sendgrid.net',
                        host: 'mail.example.com',
                        type: 'cname',
                        valid: true,
                      },
                      owner_cname: {
                        data: 'sendgrid.net',
                        host: '7.example.com',
                        type: 'cname',
                        valid: true,
                      },
                    },
                    domain: 'example.com',
                    id: 1,
                    legacy: false,
                    subdomain: 'mail',
                    user_id: 7,
                    username: 'john@example.com',
                    valid: true,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(LinkBranding200ResponseSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a branded link',
      tags: ['Link branding'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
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
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/links/:id',
    describeRoute({
      description:
        '**This endpoint allows you to delete a branded link.**\n\nYour request will receive a response with a 204 status code if the deletion was successful. The call does not return the link\'s details, so if you wish to record these make sure you call the  "Retrieve a branded link" endpoint *before* you request its deletion.\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
      operationId: 'DELETE_whitelabel-links-id',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a branded link',
      tags: ['Link branding'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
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
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/whitelabel/links/:id',
    describeRoute({
      description:
        "**This endpoint allows you to update a specific branded link. You can use this endpoint to change a branded link's default status.**\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.",
      operationId: 'PATCH_whitelabel-links-id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    default: true,
                    dns: {
                      domain_cname: {
                        data: 'sendgrid.net',
                        host: 'mail.example.com',
                        type: 'cname',
                        valid: true,
                      },
                      owner_cname: {
                        data: 'sendgrid.net',
                        host: '7.example.com',
                        type: 'cname',
                        valid: true,
                      },
                    },
                    domain: 'example.com',
                    id: 1,
                    legacy: false,
                    subdomain: 'mail',
                    user_id: 7,
                    username: 'john@example.com',
                    valid: true,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(LinkBranding200ResponseSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update a branded link',
      tags: ['Link branding'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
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
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            default: Type.Optional(
              Type.Union([Type.Literal(true), Type.Literal(false)], {
                description:
                  'Indicates if the branded link is set as the default. When setting a new default, the existing default link branding will have its default status removed automatically.',
              }),
            ),
          },
          { examples: [{ default: true }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/links/:id/validate',
    describeRoute({
      description:
        '**This endpoint allows you to validate a branded link.**\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
      operationId: 'POST_whitelabel-links-id-validate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 1,
                    valid: true,
                    validation_results: {
                      domain_cname: {
                        reason: 'Expected CNAME to match "sendgrid.net." but found "example.com.".',
                        valid: false,
                      },
                      owner_cname: { reason: null, valid: true },
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Integer({ description: 'The ID of the branded link.' }),
                    valid: Type.Union([Type.Literal(true), Type.Literal(false)], {
                      description: 'Indicates if the link branding is valid.',
                    }),
                    validation_results: Type.Object(
                      {
                        domain_cname: Type.Object(
                          {
                            reason: Type.Union([
                              Type.String({
                                description:
                                  'Null if the DNS record is valid. If the DNS record is invalid, this will explain why.',
                              }),
                              Type.Null(),
                            ]),
                            valid: Type.Union([Type.Literal(true), Type.Literal(false)], {
                              description: 'Indicates if this DNS record is valid.',
                            }),
                          },
                          {
                            description:
                              'The DNS record generated for the sending domain used for this branded link.',
                          },
                        ),
                        owner_cname: Type.Optional(
                          Type.Object(
                            {
                              reason: Type.Union([
                                Type.String({
                                  description:
                                    'Null if valid. If the DNS record is invalid, this will explain why.',
                                }),
                                Type.Null(),
                              ]),
                              valid: Type.Union([Type.Literal(true), Type.Literal(false)], {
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
                ),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ message: 'internal error getting CNAME' }] } },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({
                          description: 'The reason why the link whitelabel could not be validated.',
                        }),
                      }),
                      { description: 'The reasons why the validation failed.' },
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Validate a branded link',
      tags: ['Link branding'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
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
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/links/:link_id/subuser',
    describeRoute({
      description:
        "**This endpoint allows you to associate a branded link with a subuser account.**\n\nLink branding can be associated with subusers from the parent account. This functionality allows subusers to send mail using their parent's link branding. To associate link branding, the parent account must first create a branded link and validate it. The parent may then associate that branded link with a subuser via the API or the [Subuser Management page of the Twilio SendGrid App](https://app.sendgrid.com/settings/subusers).",
      operationId: 'POST_whitelabel-links-link_id-subuser',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    default: false,
                    dns: {
                      domain_cname: {
                        data: 'sendgrid.net',
                        host: 'mail.example.com',
                        type: 'cname',
                        valid: true,
                      },
                      owner_cname: {
                        data: 'sendgrid.net',
                        host: '7.example.com',
                        type: 'cname',
                        valid: true,
                      },
                    },
                    domain: 'example.com',
                    id: 1,
                    legacy: false,
                    subdomain: 'mail',
                    user_id: 7,
                    username: 'john@example.com',
                    valid: true,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(LinkBranding200ResponseSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Associate a branded link with a subuser',
      tags: ['Link branding'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          link_id: Codec(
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
        Type.Object(
          {
            username: Type.Optional(
              Type.String({
                description:
                  'The username of the subuser account that you want to associate the branded link with.',
              }),
            ),
          },
          { examples: [{ username: 'jane@example.com' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
