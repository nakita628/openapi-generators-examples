import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  MailSettingsAddressWhitelabelSchema,
  MailSettingsBouncePurgeSchema,
  MailSettingsFooterSchema,
  MailSettingsForwardBounceSchema,
  MailSettingsForwardSpamSchema,
  MailSettingsTemplateSchema,
  TraitMakoErrorResponse400Response,
  TraitMakoErrorResponse401Response,
  TraitMakoErrorResponse403Response,
  TraitMakoErrorResponse404Response,
  TraitMakoErrorResponse500Response,
} from '../components'

export const mailSettingsHandler = new Hono()
  .get(
    '/mail_settings',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of all mail settings.**\n\nEach setting will be returned with an `enabled` status set to `true` or `false` and a short description that explains what the setting does.',
      operationId: 'GET_mail_settings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    result: [
                      {
                        description: 'Address / domains that should never have email suppressed.',
                        enabled: false,
                        name: 'address_whitelist',
                        title: 'Address Whitelist',
                      },
                      {
                        description:
                          'Allows you to automatically purge bounce records from SendGrid after a specified number of days.',
                        enabled: false,
                        name: 'bounce_purge',
                        title: 'Bounce Purge',
                      },
                      {
                        description:
                          'Controls notifications for events, such as bounces, clicks, and opens.',
                        enabled: true,
                        name: 'event_notify',
                        title: 'Event Notification',
                      },
                      {
                        description: 'Allows you to add a custom footer to outgoing email.',
                        enabled: false,
                        name: 'footer',
                        title: 'Footer',
                      },
                      {
                        description: 'Allows you to forward bounces to a specific email address.',
                        enabled: true,
                        name: 'forward_bounce',
                        title: 'Forward Bounce',
                      },
                      {
                        description:
                          'Allows for a copy of spam reports to be forwarded to an email address.',
                        enabled: false,
                        name: 'forward_spam',
                        title: 'Forward Spam',
                      },
                      {
                        description: 'Allows you to customize your outgoing HTML emails.',
                        enabled: true,
                        name: 'template',
                        title: 'Legacy Email Template',
                      },
                      {
                        description: 'Convert your plain text emails to HTML.',
                        enabled: false,
                        name: 'plain_content',
                        title: 'Plain Content',
                      },
                      {
                        description: 'Check outbound messages for spam content.',
                        enabled: true,
                        name: 'spam_check',
                        title: 'Spam Checker',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.Array(
                      Schema.Struct({
                        description: Schema.String.annotate({
                          description: 'A description of the mail setting.',
                        }),
                        enabled: Schema.Boolean.annotate({
                          description: 'Indicates if this mail setting is currently enabled.',
                        }),
                        name: Schema.String.annotate({
                          description: 'The name of the mail setting.',
                        }),
                        title: Schema.String.annotate({
                          description: 'The title of the mail setting.',
                        }),
                      }),
                    ).annotate({ description: 'The list of all mail settings.' }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': TraitMakoErrorResponse400Response,
        '401': TraitMakoErrorResponse401Response,
        '403': TraitMakoErrorResponse403Response,
        '404': TraitMakoErrorResponse404Response,
        '500': TraitMakoErrorResponse500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all mail settings',
      tags: ['Settings - Mail'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/address_whitelist',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your current email address whitelist settings.**\n\nThe Address Whitelist setting allows you to specify email addresses or domains for which mail should never be suppressed.\n\nFor example, if you own the domain `example.com`, and one or more of your recipients use `email@example.com` addresses, placing `example.com` in the address whitelist setting instructs Twilio SendGrid to ignore all bounces, blocks, and unsubscribes logged for that domain. In other words, all bounces, blocks, and unsubscribes will still be sent to `example.com` as if they were sent under normal sending conditions.',
      operationId: 'GET_mail_settings-address_whitelist',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { enabled: true, list: ['example.com', 'jane_doe@example1.com'] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(MailSettingsAddressWhitelabelSchema)),
            },
          },
          description: '',
        },
        '400': TraitMakoErrorResponse400Response,
        '401': TraitMakoErrorResponse401Response,
        '403': TraitMakoErrorResponse403Response,
        '404': TraitMakoErrorResponse404Response,
        '500': TraitMakoErrorResponse500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve address whitelist mail settings',
      tags: ['Settings - Mail'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/address_whitelist',
    describeRoute({
      description:
        "**This endpoint allows you to update your current email address whitelist settings.**\n\nYou can select whether or not this setting should be enabled by assigning the `enabled` field a `true` or `false` value.\n\nPassing only the `enabled` field to this endpoint will not alter your current `list` of whitelist entries. However, any modifications to your `list` of entries will overwrite the entire list. For this reason, you must included all existing entries you wish to retain in your `list` in addition to any new entries you intend to add. To remove one or more `list` entries, pass a `list` with only the entries you wish to retain.\n\nYou should not add generic domains such as `gmail.com` or `yahoo.com`  in your `list` because your emails will not honor recipients' unsubscribes. This may cause a legal violation of [CAN-SPAM](https://sendgrid.com/docs/glossary/can-spam/) and could damage your sending reputation.\n\nThe Address Whitelist setting allows you to specify email addresses or domains for which mail should never be suppressed.\n\nFor example, if you own the domain `example.com`, and one or more of your recipients use `email@example.com` addresses, placing `example.com` in the address whitelist setting instructs Twilio SendGrid to ignore all bounces, blocks, and unsubscribes logged for that domain. In other words, all bounces, blocks, and unsubscribes will still be sent to `example.com` as if they were sent under normal sending conditions.",
      operationId: 'PATCH_mail_settings-address_whitelist',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { enabled: true, list: ['email1@example.com'] } } },
              schema: resolver(Schema.toStandardSchemaV1(MailSettingsAddressWhitelabelSchema)),
            },
          },
          description: '',
        },
        '400': TraitMakoErrorResponse400Response,
        '401': TraitMakoErrorResponse401Response,
        '403': TraitMakoErrorResponse403Response,
        '404': TraitMakoErrorResponse404Response,
        '500': TraitMakoErrorResponse500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Update address whitelist mail settings',
      tags: ['Settings - Mail'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if your email address whitelist is enabled.',
            }),
          ),
          list: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Either a single email address that you want whitelisted or a domain, for which all email addresses belonging to this domain will be whitelisted.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ enabled: true, list: ['email1@example.com', 'example.com'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/bounce_purge',
    describeRoute({
      description:
        "**This endpoint allows you to retrieve your current bounce and purge settings.**\n\nThe Bounce Perge setting allows you to set a schedule that Twilio SendGrid will use to automatically delete contacts from your soft and hard bounce suppression lists.\n\nA hard bounce occurs when an email message has been returned to the sender because the recipient's address is invalid. A hard bounce might occur because the domain name doesn't exist or because the recipient is unknown.\n\nA soft bounce occurs when an email message reaches the recipient's mail server but is bounced back undelivered before it actually reaches the recipient. A soft bounce might occur because the recipient's inbox is full.\n\nYou can also manage this setting in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings). You can manage your bounces manually using the [Bounces API](https://sendgrid.api-docs.io/v3.0/bounces-api) or the [Bounces menu in the Twilio SendGrid App](https://app.sendgrid.com/suppressions/bounces).",
      operationId: 'GET_mail_settings-bounce_purge',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: { enabled: false, hard_bounces: 5, soft_bounces: 5 } },
              },
              schema: resolver(Schema.toStandardSchemaV1(MailSettingsBouncePurgeSchema)),
            },
          },
          description: '',
        },
        '400': TraitMakoErrorResponse400Response,
        '401': TraitMakoErrorResponse401Response,
        '403': TraitMakoErrorResponse403Response,
        '404': TraitMakoErrorResponse404Response,
        '500': TraitMakoErrorResponse500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve bounce purge mail settings',
      tags: ['Settings - Mail'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/bounce_purge',
    describeRoute({
      description:
        "**This endpoint allows you to update your current bounce and purge settings.**\n\nThe Bounce Perge setting allows you to set a schedule that Twilio SendGrid will use to automatically delete contacts from your soft and hard bounce suppression lists. The schedule is set in full days by assigning the number of days, an integer, to the `soft_bounces` and/or `hard_bounces` fields.\n\nA hard bounce occurs when an email message has been returned to the sender because the recipient's address is invalid. A hard bounce might occur because the domain name doesn't exist or because the recipient is unknown.\n\nA soft bounce occurs when an email message reaches the recipient's mail server but is bounced back undelivered before it actually reaches the recipient. A soft bounce might occur because the recipient's inbox is full.\n\nYou can also manage this setting in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings). You can manage your bounces manually using the [Bounces API](https://sendgrid.api-docs.io/v3.0/bounces-api) or the [Bounces menu in the Twilio SendGrid App](https://app.sendgrid.com/suppressions/bounces).",
      operationId: 'PATCH_mail_settings-bounce_purge',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: { enabled: false, hard_bounces: 5, soft_bounces: 5 } },
              },
              schema: resolver(Schema.toStandardSchemaV1(MailSettingsBouncePurgeSchema)),
            },
          },
          description: '',
        },
        '400': TraitMakoErrorResponse400Response,
        '401': TraitMakoErrorResponse401Response,
        '403': TraitMakoErrorResponse403Response,
        '404': TraitMakoErrorResponse404Response,
        '500': TraitMakoErrorResponse500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Update bounce purge mail settings',
      tags: ['Settings - Mail'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MailSettingsBouncePurgeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/footer',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your current Footer mail settings.**\n\nThe Footer setting will insert a custom footer at the bottom of your text and HTML email message bodies.\n\nYou can insert your HTML or plain text directly using the "Update footer mail settings" endpoint, or you can create the footer using the [Mail Settings menu in the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).',
      operationId: 'GET_mail_settings-footer',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    enabled: true,
                    html_content:
                      '<p><a href="http://example.com" target="_blank">Ahoy, World!</a></p>\n',
                    plain_content: '',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(MailSettingsFooterSchema)),
            },
          },
          description: '',
        },
        '400': TraitMakoErrorResponse400Response,
        '401': TraitMakoErrorResponse401Response,
        '403': TraitMakoErrorResponse403Response,
        '404': TraitMakoErrorResponse404Response,
        '500': TraitMakoErrorResponse500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve footer mail settings',
      tags: ['Settings - Mail'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/footer',
    describeRoute({
      description:
        '**This endpoint allows you to update your current Footer mail settings.**\n\nThe Footer setting will insert a custom footer at the bottom of your text and HTML email message bodies.\n\nYou can insert your HTML or plain text directly using this endpoint, or you can create the footer using the [Mail Settings menu in the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).',
      operationId: 'PATCH_mail_settings-footer',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    enabled: true,
                    html_content:
                      '<p><a href="http://example.com" target="_blank">Ahoy, World!</a></p>\n',
                    plain_content: '',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(MailSettingsFooterSchema)),
            },
          },
          description: '',
        },
        '400': TraitMakoErrorResponse400Response,
        '401': TraitMakoErrorResponse401Response,
        '403': TraitMakoErrorResponse403Response,
        '404': TraitMakoErrorResponse404Response,
        '500': TraitMakoErrorResponse500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Update footer mail settings',
      tags: ['Settings - Mail'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MailSettingsFooterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/forward_bounce',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your current bounce forwarding mail settings.**\n\nEnabling the Forward Bounce setting allows you to specify `email` addresses to which bounce reports will be forwarded. This endpoint returns the email address you have set to receive forwarded bounces and an `enabled` status indicating if the setting is active.',
      operationId: 'GET_mail_settings-forward_bounce',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { email: 'bounces@example.com', enabled: true } } },
              schema: resolver(Schema.toStandardSchemaV1(MailSettingsForwardBounceSchema)),
            },
          },
          description: '',
        },
        '400': TraitMakoErrorResponse400Response,
        '401': TraitMakoErrorResponse401Response,
        '403': TraitMakoErrorResponse403Response,
        '404': TraitMakoErrorResponse404Response,
        '500': TraitMakoErrorResponse500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve forward bounce mail settings',
      tags: ['Settings - Mail'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/forward_bounce',
    describeRoute({
      description:
        '**This endpoint allows you to update your current bounce forwarding mail settings.**\n\nEnabling the Forward Bounce setting allows you to specify an `email` address to which bounce reports will be forwarded.\n\nYou can also configure the Forward Spam mail settings in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).',
      operationId: 'PATCH_mail_settings-forward_bounce',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { email: 'bounces@example.com', enabled: true } } },
              schema: resolver(Schema.toStandardSchemaV1(MailSettingsForwardBounceSchema)),
            },
          },
          description: '',
        },
        '400': TraitMakoErrorResponse400Response,
        '401': TraitMakoErrorResponse401Response,
        '403': TraitMakoErrorResponse403Response,
        '404': TraitMakoErrorResponse404Response,
        '500': TraitMakoErrorResponse500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Update forward bounce mail settings',
      tags: ['Settings - Mail'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MailSettingsForwardBounceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/forward_spam',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your current Forward Spam mail settings.**\n\nEnabling the Forward Spam setting allows you to specify `email` addresses to which spam reports will be forwarded. This endpoint returns any email address(es) you have set to receive forwarded spam and an `enabled` status indicating if the setting is active.',
      operationId: 'GET_mail_settings-forward_spam',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { email: 'abuse@example.com', enabled: true } } },
              schema: resolver(Schema.toStandardSchemaV1(MailSettingsForwardSpamSchema)),
            },
          },
          description: '',
        },
        '400': TraitMakoErrorResponse400Response,
        '401': TraitMakoErrorResponse401Response,
        '403': TraitMakoErrorResponse403Response,
        '404': TraitMakoErrorResponse404Response,
        '500': TraitMakoErrorResponse500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve forward spam mail settings',
      tags: ['Settings - Mail'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/forward_spam',
    describeRoute({
      description:
        '**This endpoint allows you to update your current Forward Spam mail settings.**\n\nEnabling the Forward Spam setting allows you to specify `email` addresses to which spam reports will be forwarded. You can set multiple addresses by passing this endpoint a comma separated list of emails in a single string.\n\n```\n{\n  "email": "address1@example.com, address2@exapmle.com",\n  "enabled": true\n}\n```\n\nThe Forward Spam setting may also be used to receive emails sent to `abuse@` and `postmaster@` role addresses if you have authenticated your domain.\n\nFor example, if you authenticated `example.com` as your root domain and set a custom return path of `sub` for that domain, you could turn on Forward Spam, and any emails sent to `abuse@sub.example.com` or `postmaster@sub.example.com` would be forwarded to the email address you entered in the `email` field.\n\nYou can authenticate your domain using the "Authenticate a domain" endpoint or in the [Sender Authentication section of the Twilio SendGrid App](https://app.sendgrid.com/settings/sender_auth). You can also configure the Forward Spam mail settings in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).',
      operationId: 'PATCH_mail_settings-forward_spam',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { email: 'abuse@example.com', enabled: true } } },
              schema: resolver(Schema.toStandardSchemaV1(MailSettingsForwardSpamSchema)),
            },
          },
          description: '',
        },
        '400': TraitMakoErrorResponse400Response,
        '401': TraitMakoErrorResponse401Response,
        '403': TraitMakoErrorResponse403Response,
        '404': TraitMakoErrorResponse404Response,
        '500': TraitMakoErrorResponse500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Update forward spam mail settings',
      tags: ['Settings - Mail'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MailSettingsForwardSpamSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/template',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your current legacy email template settings.**\n\nThis setting refers to our original email templates. We currently support more fully featured [Dynamic Transactional Templates](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/).\n\nThe legacy email template setting wraps an HTML template around your email content. This can be useful for sending out marketing email and/or other HTML formatted messages. For instructions on using legacy templates, see how to ["Create and Edit Legacy Transactional Templates](https://sendgrid.com/docs/ui/sending-email/create-and-edit-legacy-transactional-templates/). For help migrating to our current template system, see ["Migrating from Legacy Templates"](https://sendgrid.com/docs/ui/sending-email/migrating-from-legacy-templates/).',
      operationId: 'GET_mail_settings-template',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: { enabled: false, html_content: '<p><% body %>Example</p>\n' } },
              },
              schema: resolver(Schema.toStandardSchemaV1(MailSettingsTemplateSchema)),
            },
          },
          description: '',
        },
        '400': TraitMakoErrorResponse400Response,
        '401': TraitMakoErrorResponse401Response,
        '403': TraitMakoErrorResponse403Response,
        '404': TraitMakoErrorResponse404Response,
        '500': TraitMakoErrorResponse500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve legacy template mail settings',
      tags: ['Settings - Mail'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/template',
    describeRoute({
      description:
        '**This endpoint allows you to update your current legacy email template settings.**\n\nThis setting refers to our original email templates. We currently support more fully featured [Dynamic Transactional Templates](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/).\n\nThe legacy email template setting wraps an HTML template around your email content. This can be useful for sending out marketing email and/or other HTML formatted messages. For instructions on using legacy templates, see how to ["Create and Edit Legacy Transactional Templates](https://sendgrid.com/docs/ui/sending-email/create-and-edit-legacy-transactional-templates/). For help migrating to our current template system, see ["Migrating from Legacy Templates"](https://sendgrid.com/docs/ui/sending-email/migrating-from-legacy-templates/).',
      operationId: 'PATCH_mail_settings-template',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: { enabled: false, html_content: '<p><% body %>Example</p>\n' } },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    enabled: Schema.Boolean.annotate({
                      description:
                        'Indicates if the legacy email template mail setting is enabled.',
                    }),
                    html_content: Schema.String.annotate({
                      description: 'The HTML content of your legacy email template.',
                    }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': TraitMakoErrorResponse400Response,
        '401': TraitMakoErrorResponse401Response,
        '403': TraitMakoErrorResponse403Response,
        '404': TraitMakoErrorResponse404Response,
        '500': TraitMakoErrorResponse500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Update template mail settings',
      tags: ['Settings - Mail'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if you want to enable the legacy email template mail setting.',
            }),
          ),
          html_content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new HTML content for your legacy email template.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ enabled: true, html_content: '<% body %>' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
