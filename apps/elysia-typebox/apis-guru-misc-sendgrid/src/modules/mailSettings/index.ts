import { Elysia } from 'elysia'
import {
  MailSettingsAddressWhitelabelSchema,
  MailSettingsBouncePurgeSchema,
  MailSettingsFooterSchema,
  MailSettingsForwardBounceSchema,
  MailSettingsForwardSpamSchema,
  MailSettingsTemplateSchema,
} from '../../components/schemas'
import { MailSettingsModel } from './model'

export const mailSettings = new Elysia()
  .model({
    MailSettingsAddressWhitelabel: MailSettingsAddressWhitelabelSchema,
    MailSettingsBouncePurge: MailSettingsBouncePurgeSchema,
    MailSettingsFooter: MailSettingsFooterSchema,
    MailSettingsForwardBounce: MailSettingsForwardBounceSchema,
    MailSettingsForwardSpam: MailSettingsForwardSpamSchema,
    MailSettingsTemplate: MailSettingsTemplateSchema,
  })
  .get('/mail_settings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: MailSettingsModel.GET_mail_settingsQuery,
    headers: MailSettingsModel.GET_mail_settingsHeaders,
    response: {
      200: MailSettingsModel.GET_mail_settingsResponse200,
      400: MailSettingsModel.GET_mail_settingsResponse400,
      401: MailSettingsModel.GET_mail_settingsResponse401,
      403: MailSettingsModel.GET_mail_settingsResponse403,
      404: MailSettingsModel.GET_mail_settingsResponse404,
      500: MailSettingsModel.GET_mail_settingsResponse500,
    },
    detail: {
      tags: ['Settings - Mail'],
      summary: 'Retrieve all mail settings',
      description:
        '**This endpoint allows you to retrieve a list of all mail settings.**\n\nEach setting will be returned with an `enabled` status set to `true` or `false` and a short description that explains what the setting does.',
      operationId: 'GET_mail_settings',
      security: [{ Authorization: [] }],
    },
  })
  .get('/mail_settings/address_whitelist', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MailSettingsModel.GETMailSettingsAddressWhitelistHeaders,
    response: {
      200: 'MailSettingsAddressWhitelabel',
      400: MailSettingsModel.GETMailSettingsAddressWhitelistResponse400,
      401: MailSettingsModel.GETMailSettingsAddressWhitelistResponse401,
      403: MailSettingsModel.GETMailSettingsAddressWhitelistResponse403,
      404: MailSettingsModel.GETMailSettingsAddressWhitelistResponse404,
      500: MailSettingsModel.GETMailSettingsAddressWhitelistResponse500,
    },
    detail: {
      tags: ['Settings - Mail'],
      summary: 'Retrieve address whitelist mail settings',
      description:
        '**This endpoint allows you to retrieve your current email address whitelist settings.**\n\nThe Address Whitelist setting allows you to specify email addresses or domains for which mail should never be suppressed.\n\nFor example, if you own the domain `example.com`, and one or more of your recipients use `email@example.com` addresses, placing `example.com` in the address whitelist setting instructs Twilio SendGrid to ignore all bounces, blocks, and unsubscribes logged for that domain. In other words, all bounces, blocks, and unsubscribes will still be sent to `example.com` as if they were sent under normal sending conditions.',
      operationId: 'GET_mail_settings-address_whitelist',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/mail_settings/address_whitelist', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MailSettingsModel.PATCHMailSettingsAddressWhitelistHeaders,
    body: MailSettingsModel.PATCHMailSettingsAddressWhitelistBody,
    response: {
      200: 'MailSettingsAddressWhitelabel',
      400: MailSettingsModel.PATCHMailSettingsAddressWhitelistResponse400,
      401: MailSettingsModel.PATCHMailSettingsAddressWhitelistResponse401,
      403: MailSettingsModel.PATCHMailSettingsAddressWhitelistResponse403,
      404: MailSettingsModel.PATCHMailSettingsAddressWhitelistResponse404,
      500: MailSettingsModel.PATCHMailSettingsAddressWhitelistResponse500,
    },
    detail: {
      tags: ['Settings - Mail'],
      summary: 'Update address whitelist mail settings',
      description:
        "**This endpoint allows you to update your current email address whitelist settings.**\n\nYou can select whether or not this setting should be enabled by assigning the `enabled` field a `true` or `false` value.\n\nPassing only the `enabled` field to this endpoint will not alter your current `list` of whitelist entries. However, any modifications to your `list` of entries will overwrite the entire list. For this reason, you must included all existing entries you wish to retain in your `list` in addition to any new entries you intend to add. To remove one or more `list` entries, pass a `list` with only the entries you wish to retain.\n\nYou should not add generic domains such as `gmail.com` or `yahoo.com`  in your `list` because your emails will not honor recipients' unsubscribes. This may cause a legal violation of [CAN-SPAM](https://sendgrid.com/docs/glossary/can-spam/) and could damage your sending reputation.\n\nThe Address Whitelist setting allows you to specify email addresses or domains for which mail should never be suppressed.\n\nFor example, if you own the domain `example.com`, and one or more of your recipients use `email@example.com` addresses, placing `example.com` in the address whitelist setting instructs Twilio SendGrid to ignore all bounces, blocks, and unsubscribes logged for that domain. In other words, all bounces, blocks, and unsubscribes will still be sent to `example.com` as if they were sent under normal sending conditions.",
      operationId: 'PATCH_mail_settings-address_whitelist',
      security: [{ Authorization: [] }],
    },
  })
  .get('/mail_settings/bounce_purge', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MailSettingsModel.GETMailSettingsBouncePurgeHeaders,
    response: {
      200: 'MailSettingsBouncePurge',
      400: MailSettingsModel.GETMailSettingsBouncePurgeResponse400,
      401: MailSettingsModel.GETMailSettingsBouncePurgeResponse401,
      403: MailSettingsModel.GETMailSettingsBouncePurgeResponse403,
      404: MailSettingsModel.GETMailSettingsBouncePurgeResponse404,
      500: MailSettingsModel.GETMailSettingsBouncePurgeResponse500,
    },
    detail: {
      tags: ['Settings - Mail'],
      summary: 'Retrieve bounce purge mail settings',
      description:
        "**This endpoint allows you to retrieve your current bounce and purge settings.**\n\nThe Bounce Perge setting allows you to set a schedule that Twilio SendGrid will use to automatically delete contacts from your soft and hard bounce suppression lists.\n\nA hard bounce occurs when an email message has been returned to the sender because the recipient's address is invalid. A hard bounce might occur because the domain name doesn't exist or because the recipient is unknown.\n\nA soft bounce occurs when an email message reaches the recipient's mail server but is bounced back undelivered before it actually reaches the recipient. A soft bounce might occur because the recipient's inbox is full.\n\nYou can also manage this setting in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings). You can manage your bounces manually using the [Bounces API](https://sendgrid.api-docs.io/v3.0/bounces-api) or the [Bounces menu in the Twilio SendGrid App](https://app.sendgrid.com/suppressions/bounces).",
      operationId: 'GET_mail_settings-bounce_purge',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/mail_settings/bounce_purge', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MailSettingsModel.PATCHMailSettingsBouncePurgeHeaders,
    body: 'MailSettingsBouncePurge',
    response: {
      200: 'MailSettingsBouncePurge',
      400: MailSettingsModel.PATCHMailSettingsBouncePurgeResponse400,
      401: MailSettingsModel.PATCHMailSettingsBouncePurgeResponse401,
      403: MailSettingsModel.PATCHMailSettingsBouncePurgeResponse403,
      404: MailSettingsModel.PATCHMailSettingsBouncePurgeResponse404,
      500: MailSettingsModel.PATCHMailSettingsBouncePurgeResponse500,
    },
    detail: {
      tags: ['Settings - Mail'],
      summary: 'Update bounce purge mail settings',
      description:
        "**This endpoint allows you to update your current bounce and purge settings.**\n\nThe Bounce Perge setting allows you to set a schedule that Twilio SendGrid will use to automatically delete contacts from your soft and hard bounce suppression lists. The schedule is set in full days by assigning the number of days, an integer, to the `soft_bounces` and/or `hard_bounces` fields.\n\nA hard bounce occurs when an email message has been returned to the sender because the recipient's address is invalid. A hard bounce might occur because the domain name doesn't exist or because the recipient is unknown.\n\nA soft bounce occurs when an email message reaches the recipient's mail server but is bounced back undelivered before it actually reaches the recipient. A soft bounce might occur because the recipient's inbox is full.\n\nYou can also manage this setting in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings). You can manage your bounces manually using the [Bounces API](https://sendgrid.api-docs.io/v3.0/bounces-api) or the [Bounces menu in the Twilio SendGrid App](https://app.sendgrid.com/suppressions/bounces).",
      operationId: 'PATCH_mail_settings-bounce_purge',
      security: [{ Authorization: [] }],
    },
  })
  .get('/mail_settings/footer', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MailSettingsModel.GETMailSettingsFooterHeaders,
    response: {
      200: 'MailSettingsFooter',
      400: MailSettingsModel.GETMailSettingsFooterResponse400,
      401: MailSettingsModel.GETMailSettingsFooterResponse401,
      403: MailSettingsModel.GETMailSettingsFooterResponse403,
      404: MailSettingsModel.GETMailSettingsFooterResponse404,
      500: MailSettingsModel.GETMailSettingsFooterResponse500,
    },
    detail: {
      tags: ['Settings - Mail'],
      summary: 'Retrieve footer mail settings',
      description:
        '**This endpoint allows you to retrieve your current Footer mail settings.**\n\nThe Footer setting will insert a custom footer at the bottom of your text and HTML email message bodies.\n\nYou can insert your HTML or plain text directly using the "Update footer mail settings" endpoint, or you can create the footer using the [Mail Settings menu in the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).',
      operationId: 'GET_mail_settings-footer',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/mail_settings/footer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MailSettingsModel.PATCHMailSettingsFooterHeaders,
    body: 'MailSettingsFooter',
    response: {
      200: 'MailSettingsFooter',
      400: MailSettingsModel.PATCHMailSettingsFooterResponse400,
      401: MailSettingsModel.PATCHMailSettingsFooterResponse401,
      403: MailSettingsModel.PATCHMailSettingsFooterResponse403,
      404: MailSettingsModel.PATCHMailSettingsFooterResponse404,
      500: MailSettingsModel.PATCHMailSettingsFooterResponse500,
    },
    detail: {
      tags: ['Settings - Mail'],
      summary: 'Update footer mail settings',
      description:
        '**This endpoint allows you to update your current Footer mail settings.**\n\nThe Footer setting will insert a custom footer at the bottom of your text and HTML email message bodies.\n\nYou can insert your HTML or plain text directly using this endpoint, or you can create the footer using the [Mail Settings menu in the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).',
      operationId: 'PATCH_mail_settings-footer',
      security: [{ Authorization: [] }],
    },
  })
  .get('/mail_settings/forward_bounce', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MailSettingsModel.GETMailSettingsForwardBounceHeaders,
    response: {
      200: 'MailSettingsForwardBounce',
      400: MailSettingsModel.GETMailSettingsForwardBounceResponse400,
      401: MailSettingsModel.GETMailSettingsForwardBounceResponse401,
      403: MailSettingsModel.GETMailSettingsForwardBounceResponse403,
      404: MailSettingsModel.GETMailSettingsForwardBounceResponse404,
      500: MailSettingsModel.GETMailSettingsForwardBounceResponse500,
    },
    detail: {
      tags: ['Settings - Mail'],
      summary: 'Retrieve forward bounce mail settings',
      description:
        '**This endpoint allows you to retrieve your current bounce forwarding mail settings.**\n\nEnabling the Forward Bounce setting allows you to specify `email` addresses to which bounce reports will be forwarded. This endpoint returns the email address you have set to receive forwarded bounces and an `enabled` status indicating if the setting is active.',
      operationId: 'GET_mail_settings-forward_bounce',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/mail_settings/forward_bounce', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MailSettingsModel.PATCHMailSettingsForwardBounceHeaders,
    body: 'MailSettingsForwardBounce',
    response: {
      200: 'MailSettingsForwardBounce',
      400: MailSettingsModel.PATCHMailSettingsForwardBounceResponse400,
      401: MailSettingsModel.PATCHMailSettingsForwardBounceResponse401,
      403: MailSettingsModel.PATCHMailSettingsForwardBounceResponse403,
      404: MailSettingsModel.PATCHMailSettingsForwardBounceResponse404,
      500: MailSettingsModel.PATCHMailSettingsForwardBounceResponse500,
    },
    detail: {
      tags: ['Settings - Mail'],
      summary: 'Update forward bounce mail settings',
      description:
        '**This endpoint allows you to update your current bounce forwarding mail settings.**\n\nEnabling the Forward Bounce setting allows you to specify an `email` address to which bounce reports will be forwarded.\n\nYou can also configure the Forward Spam mail settings in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).',
      operationId: 'PATCH_mail_settings-forward_bounce',
      security: [{ Authorization: [] }],
    },
  })
  .get('/mail_settings/forward_spam', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MailSettingsModel.GETMailSettingsForwardSpamHeaders,
    response: {
      200: 'MailSettingsForwardSpam',
      400: MailSettingsModel.GETMailSettingsForwardSpamResponse400,
      401: MailSettingsModel.GETMailSettingsForwardSpamResponse401,
      403: MailSettingsModel.GETMailSettingsForwardSpamResponse403,
      404: MailSettingsModel.GETMailSettingsForwardSpamResponse404,
      500: MailSettingsModel.GETMailSettingsForwardSpamResponse500,
    },
    detail: {
      tags: ['Settings - Mail'],
      summary: 'Retrieve forward spam mail settings',
      description:
        '**This endpoint allows you to retrieve your current Forward Spam mail settings.**\n\nEnabling the Forward Spam setting allows you to specify `email` addresses to which spam reports will be forwarded. This endpoint returns any email address(es) you have set to receive forwarded spam and an `enabled` status indicating if the setting is active.',
      operationId: 'GET_mail_settings-forward_spam',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/mail_settings/forward_spam', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MailSettingsModel.PATCHMailSettingsForwardSpamHeaders,
    body: 'MailSettingsForwardSpam',
    response: {
      200: 'MailSettingsForwardSpam',
      400: MailSettingsModel.PATCHMailSettingsForwardSpamResponse400,
      401: MailSettingsModel.PATCHMailSettingsForwardSpamResponse401,
      403: MailSettingsModel.PATCHMailSettingsForwardSpamResponse403,
      404: MailSettingsModel.PATCHMailSettingsForwardSpamResponse404,
      500: MailSettingsModel.PATCHMailSettingsForwardSpamResponse500,
    },
    detail: {
      tags: ['Settings - Mail'],
      summary: 'Update forward spam mail settings',
      description:
        '**This endpoint allows you to update your current Forward Spam mail settings.**\n\nEnabling the Forward Spam setting allows you to specify `email` addresses to which spam reports will be forwarded. You can set multiple addresses by passing this endpoint a comma separated list of emails in a single string.\n\n```\n{\n  "email": "address1@example.com, address2@exapmle.com",\n  "enabled": true\n}\n```\n\nThe Forward Spam setting may also be used to receive emails sent to `abuse@` and `postmaster@` role addresses if you have authenticated your domain.\n\nFor example, if you authenticated `example.com` as your root domain and set a custom return path of `sub` for that domain, you could turn on Forward Spam, and any emails sent to `abuse@sub.example.com` or `postmaster@sub.example.com` would be forwarded to the email address you entered in the `email` field.\n\nYou can authenticate your domain using the "Authenticate a domain" endpoint or in the [Sender Authentication section of the Twilio SendGrid App](https://app.sendgrid.com/settings/sender_auth). You can also configure the Forward Spam mail settings in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).',
      operationId: 'PATCH_mail_settings-forward_spam',
      security: [{ Authorization: [] }],
    },
  })
  .get('/mail_settings/template', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MailSettingsModel.GETMailSettingsTemplateHeaders,
    response: {
      200: 'MailSettingsTemplate',
      400: MailSettingsModel.GETMailSettingsTemplateResponse400,
      401: MailSettingsModel.GETMailSettingsTemplateResponse401,
      403: MailSettingsModel.GETMailSettingsTemplateResponse403,
      404: MailSettingsModel.GETMailSettingsTemplateResponse404,
      500: MailSettingsModel.GETMailSettingsTemplateResponse500,
    },
    detail: {
      tags: ['Settings - Mail'],
      summary: 'Retrieve legacy template mail settings',
      description:
        '**This endpoint allows you to retrieve your current legacy email template settings.**\n\nThis setting refers to our original email templates. We currently support more fully featured [Dynamic Transactional Templates](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/).\n\nThe legacy email template setting wraps an HTML template around your email content. This can be useful for sending out marketing email and/or other HTML formatted messages. For instructions on using legacy templates, see how to ["Create and Edit Legacy Transactional Templates](https://sendgrid.com/docs/ui/sending-email/create-and-edit-legacy-transactional-templates/). For help migrating to our current template system, see ["Migrating from Legacy Templates"](https://sendgrid.com/docs/ui/sending-email/migrating-from-legacy-templates/).',
      operationId: 'GET_mail_settings-template',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/mail_settings/template', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MailSettingsModel.PATCHMailSettingsTemplateHeaders,
    body: MailSettingsModel.PATCHMailSettingsTemplateBody,
    response: {
      200: MailSettingsModel.PATCHMailSettingsTemplateResponse200,
      400: MailSettingsModel.PATCHMailSettingsTemplateResponse400,
      401: MailSettingsModel.PATCHMailSettingsTemplateResponse401,
      403: MailSettingsModel.PATCHMailSettingsTemplateResponse403,
      404: MailSettingsModel.PATCHMailSettingsTemplateResponse404,
      500: MailSettingsModel.PATCHMailSettingsTemplateResponse500,
    },
    detail: {
      tags: ['Settings - Mail'],
      summary: 'Update template mail settings',
      description:
        '**This endpoint allows you to update your current legacy email template settings.**\n\nThis setting refers to our original email templates. We currently support more fully featured [Dynamic Transactional Templates](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/).\n\nThe legacy email template setting wraps an HTML template around your email content. This can be useful for sending out marketing email and/or other HTML formatted messages. For instructions on using legacy templates, see how to ["Create and Edit Legacy Transactional Templates](https://sendgrid.com/docs/ui/sending-email/create-and-edit-legacy-transactional-templates/). For help migrating to our current template system, see ["Migrating from Legacy Templates"](https://sendgrid.com/docs/ui/sending-email/migrating-from-legacy-templates/).',
      operationId: 'PATCH_mail_settings-template',
      security: [{ Authorization: [] }],
    },
  })
