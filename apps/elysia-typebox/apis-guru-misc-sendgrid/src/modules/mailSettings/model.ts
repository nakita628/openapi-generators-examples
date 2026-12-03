import { t, type UnwrapSchema } from 'elysia'

export const MailSettingsModel = {
  GET_mail_settingsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GET_mail_settingsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GET_mail_settingsResponse200: t.Object({
    result: t.Array(
      t.Object({
        description: t.String({ description: 'A description of the mail setting.' }),
        enabled: t.Boolean({ description: 'Indicates if this mail setting is currently enabled.' }),
        name: t.String({ description: 'The name of the mail setting.' }),
        title: t.String({ description: 'The title of the mail setting.' }),
      }),
      { description: 'The list of all mail settings.' },
    ),
  }),
  GET_mail_settingsResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GET_mail_settingsResponse401: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GET_mail_settingsResponse403: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GET_mail_settingsResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GET_mail_settingsResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsAddressWhitelistHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETMailSettingsAddressWhitelistResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsAddressWhitelistResponse401: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsAddressWhitelistResponse403: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsAddressWhitelistResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsAddressWhitelistResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsAddressWhitelistHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHMailSettingsAddressWhitelistBody: t.Object(
    {
      enabled: t.Optional(
        t.Boolean({ description: 'Indicates if your email address whitelist is enabled.' }),
      ),
      list: t.Optional(
        t.Array(t.String(), {
          description:
            'Either a single email address that you want whitelisted or a domain, for which all email addresses belonging to this domain will be whitelisted.',
        }),
      ),
    },
    { example: { enabled: true, list: ['email1@example.com', 'example.com'] } },
  ),
  PATCHMailSettingsAddressWhitelistResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsAddressWhitelistResponse401: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsAddressWhitelistResponse403: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsAddressWhitelistResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsAddressWhitelistResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsBouncePurgeHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETMailSettingsBouncePurgeResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsBouncePurgeResponse401: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsBouncePurgeResponse403: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsBouncePurgeResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsBouncePurgeResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsBouncePurgeHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHMailSettingsBouncePurgeResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsBouncePurgeResponse401: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsBouncePurgeResponse403: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsBouncePurgeResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsBouncePurgeResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsFooterHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETMailSettingsFooterResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsFooterResponse401: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsFooterResponse403: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsFooterResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsFooterResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsFooterHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHMailSettingsFooterResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsFooterResponse401: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsFooterResponse403: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsFooterResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsFooterResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsForwardBounceHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETMailSettingsForwardBounceResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsForwardBounceResponse401: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsForwardBounceResponse403: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsForwardBounceResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsForwardBounceResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsForwardBounceHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHMailSettingsForwardBounceResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsForwardBounceResponse401: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsForwardBounceResponse403: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsForwardBounceResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsForwardBounceResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsForwardSpamHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETMailSettingsForwardSpamResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsForwardSpamResponse401: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsForwardSpamResponse403: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsForwardSpamResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsForwardSpamResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsForwardSpamHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHMailSettingsForwardSpamResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsForwardSpamResponse401: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsForwardSpamResponse403: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsForwardSpamResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsForwardSpamResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsTemplateHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETMailSettingsTemplateResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsTemplateResponse401: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsTemplateResponse403: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsTemplateResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMailSettingsTemplateResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsTemplateHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHMailSettingsTemplateBody: t.Object(
    {
      enabled: t.Optional(
        t.Boolean({
          description: 'Indicates if you want to enable the legacy email template mail setting.',
        }),
      ),
      html_content: t.Optional(
        t.String({ description: 'The new HTML content for your legacy email template.' }),
      ),
    },
    { example: { enabled: true, html_content: '<% body %>' } },
  ),
  PATCHMailSettingsTemplateResponse200: t.Object({
    enabled: t.Boolean({
      description: 'Indicates if the legacy email template mail setting is enabled.',
    }),
    html_content: t.String({ description: 'The HTML content of your legacy email template.' }),
  }),
  PATCHMailSettingsTemplateResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsTemplateResponse401: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsTemplateResponse403: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsTemplateResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMailSettingsTemplateResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
          field: t.Optional(
            t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
          ),
          message: t.String({ description: 'The error message.' }),
          parameter: t.Optional(t.String()),
        }),
      ),
    ),
  }),
} as const

export type MailSettingsModel = {
  [k in keyof typeof MailSettingsModel]: UnwrapSchema<(typeof MailSettingsModel)[k]>
}
