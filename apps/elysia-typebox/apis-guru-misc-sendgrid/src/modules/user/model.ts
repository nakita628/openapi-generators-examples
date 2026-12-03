import { t, type UnwrapSchema } from 'elysia'
import { ParseSettingSchema, UserScheduledSendStatusSchema } from '../../components/schemas'

export const UserModel = {
  GETUserAccountHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETUserAccountResponse200: t.Object(
    {
      reputation: t.Number({ description: 'The sender reputation for this user.' }),
      type: t.UnionEnum(['free', 'paid'], {
        description: 'The type of account for this user.',
        default: undefined,
      }),
    },
    { title: 'GET User Account response' },
  ),
  GETUserCreditsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETUserCreditsResponse200: t.Object({
    last_reset: t.String({ description: 'The date that your credit balance was last reset.' }),
    next_reset: t.String({ description: 'The next date that your credit balance will be reset.' }),
    overage: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of overdrawn credits for your account.',
    }),
    remain: t.Integer({
      maximum: 9007199254740991,
      description: 'The remaining number of credits available on your account.',
    }),
    reset_frequency: t.String({
      description: 'The frequency at which your credit balance will be reset.',
    }),
    total: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of credits assigned to your account.',
    }),
    used: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of credits that you have used.',
    }),
  }),
  GETUserEmailHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETUserEmailResponse200: t.Object({
    email: t.String({
      format: 'email',
      description: 'The email address currently on file for your account.',
    }),
  }),
  PUTUserEmailHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PUTUserEmailBody: t.Object(
    {
      email: t.Optional(
        t.String({
          description: 'The new email address that you would like to use for your account.',
        }),
      ),
    },
    { example: { email: 'example@example.com' } },
  ),
  PUTUserEmailResponse200: t.Object({
    email: t.String({
      format: 'email',
      description: 'The current email address on file for your account.',
    }),
  }),
  PUTUserPasswordHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PUTUserPasswordBody: t.Object(
    {
      new_password: t.String({
        description: 'The new password you would like to use for your account.',
      }),
      old_password: t.String({ description: 'The old password for your account.' }),
    },
    { example: { new_password: 'new_password', old_password: 'old_password' } },
  ),
  PUTUserPasswordResponse200: t.Object({}),
  GETUserProfileHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETUserProfileResponse200: t.Object(
    {
      address: t.String({ description: "The user's address." }),
      address2: t.Optional(t.String({ description: "The second line of the user's address." })),
      city: t.String({ description: "The user's city." }),
      company: t.String({ description: "The name of the user's company." }),
      country: t.String({ description: "The user's country." }),
      first_name: t.String({ description: "The user's first name." }),
      last_name: t.String({ description: "The user's last name." }),
      phone: t.String({ description: "The user's phone number." }),
      state: t.String({ description: "The user's state." }),
      website: t.String({ description: "The user's website URL." }),
      zip: t.String({ description: "The user's zip code." }),
    },
    { title: 'GET User Profile response' },
  ),
  PATCHUserProfileHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETUserScheduledSendsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETUserScheduledSendsResponse200: t.Array(UserScheduledSendStatusSchema),
  GETUserScheduledSendsResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String()),
          help: t.Optional(t.Object({})),
          message: t.Optional(t.String()),
        }),
      ),
    ),
    id: t.Optional(t.String()),
  }),
  GETUserScheduledSendsResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  POSTUserScheduledSendsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTUserScheduledSendsBody: t.Object(
    {
      batch_id: t.String({
        pattern: '^[a-zA-Z0-9]',
        description: 'The batch ID is the identifier that your scheduled mail sends share.',
      }),
      status: t.UnionEnum(['pause', 'cancel'], {
        description:
          'The status of the send you would like to implement. This can be pause or cancel. To delete a pause or cancel status see DELETE /v3/user/scheduled_sends/{batch_id}',
        default: 'pause',
      }),
    },
    {
      example: { batch_id: 'YOUR_BATCH_ID', status: 'pause' },
      title: 'Cancel or pause a scheduled send request',
    },
  ),
  POSTUserScheduledSendsResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String()),
          help: t.Optional(t.Object({})),
          message: t.Optional(t.String()),
        }),
      ),
    ),
    id: t.Optional(t.String()),
  }),
  POSTUserScheduledSendsResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETUserScheduledSendsBatchIdParams: t.Object({ batch_id: t.String() }),
  GETUserScheduledSendsBatchIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETUserScheduledSendsBatchIdResponse200: t.Array(UserScheduledSendStatusSchema, {
    title: 'Retrieve scheduled send response',
  }),
  GETUserScheduledSendsBatchIdResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String()),
          help: t.Optional(t.Object({})),
          message: t.Optional(t.String()),
        }),
      ),
    ),
    id: t.Optional(t.String()),
  }),
  GETUserScheduledSendsBatchIdResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  DELETEUserScheduledSendsBatchIdParams: t.Object({ batch_id: t.String() }),
  DELETEUserScheduledSendsBatchIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEUserScheduledSendsBatchIdResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String()),
          help: t.Optional(t.Object({})),
          message: t.Optional(t.String()),
        }),
      ),
    ),
    id: t.Optional(t.String()),
  }),
  DELETEUserScheduledSendsBatchIdResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  PATCHUserScheduledSendsBatchIdParams: t.Object({ batch_id: t.String() }),
  PATCHUserScheduledSendsBatchIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHUserScheduledSendsBatchIdBody: t.Object(
    {
      status: t.UnionEnum(['cancel', 'pause'], {
        description: 'The status you would like the scheduled send to have.',
        default: undefined,
      }),
    },
    { example: { status: 'pause' } },
  ),
  PATCHUserScheduledSendsBatchIdResponse204: t.Unknown(),
  PATCHUserScheduledSendsBatchIdResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String()),
          help: t.Optional(t.Object({})),
          message: t.Optional(t.String()),
        }),
      ),
    ),
    id: t.Optional(t.String()),
  }),
  PATCHUserScheduledSendsBatchIdResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETUserSettingsEnforcedTlsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETUserSettingsEnforcedTlsResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  PATCHUserSettingsEnforcedTlsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHUserSettingsEnforcedTlsResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETUserUsernameHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETUserUsernameResponse200: t.Object({
    user_id: t.Integer({ maximum: 9007199254740991, description: 'The user ID for your account.' }),
    username: t.String({ description: 'Your account username.' }),
  }),
  PUTUserUsernameHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PUTUserUsernameBody: t.Object(
    {
      username: t.Optional(
        t.String({ description: 'The new username you would like to use for your account.' }),
      ),
    },
    { example: { username: 'test_username' } },
  ),
  PUTUserUsernameResponse200: t.Object({
    username: t.String({ description: 'The current username on file for your account.' }),
  }),
  GETUserWebhooksEventSettingsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHUserWebhooksEventSettingsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETUserWebhooksEventSettingsSignedHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETUserWebhooksEventSettingsSignedResponse200: t.Object({
    public_key: t.String({
      description: 'The public key you can use to verify the Twilio SendGrid signature.',
    }),
  }),
  PATCHUserWebhooksEventSettingsSignedHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHUserWebhooksEventSettingsSignedBody: t.Object(
    { enabled: t.Boolean() },
    { example: { enabled: true } },
  ),
  PATCHUserWebhooksEventSettingsSignedResponse200: t.Object({
    public_key: t.String({
      description: 'The public key you can use to verify the Twilio SendGrid signature.',
    }),
  }),
  PATCHUserWebhooksEventSettingsSignedResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({ field: t.Optional(t.Union([t.String(), t.Null()])), message: t.String() }),
      ),
    ),
  }),
  PATCHUserWebhooksEventSettingsSignedResponse401: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({ field: t.Optional(t.Union([t.String(), t.Null()])), message: t.String() }),
      ),
    ),
  }),
  PATCHUserWebhooksEventSettingsSignedResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({ field: t.Optional(t.Union([t.String(), t.Null()])), message: t.String() }),
      ),
    ),
  }),
  POSTUserWebhooksEventTestHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTUserWebhooksEventTestBody: t.Object(
    {
      oauth_client_id: t.Optional(
        t.String({
          description:
            'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_client_secret and oauth_token_url fields.',
        }),
      ),
      oauth_client_secret: t.Optional(
        t.String({
          description:
            'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
        }),
      ),
      oauth_token_url: t.Optional(
        t.String({
          description:
            'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.  When passing data in this field, you must also include the oauth_client_id and oauth_client_secret fields.',
        }),
      ),
      url: t.Optional(
        t.String({ description: 'The URL where you would like the test notification to be sent.' }),
      ),
    },
    {
      example: {
        oauth_client_id: 'nisi',
        oauth_client_secret: 'veniam commodo ex sunt',
        oauth_token_url: 'dolor Duis',
        url: 'mollit non ipsum magna',
      },
    },
  ),
  GETUserWebhooksParseSettingsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETUserWebhooksParseSettingsResponse200: t.Object({
    result: t.Optional(
      t.Array(ParseSettingSchema, {
        description: 'The list of your current inbound parse settings.',
      }),
    ),
  }),
  GETUserWebhooksParseSettingsResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  POSTUserWebhooksParseSettingsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTUserWebhooksParseSettingsResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETUserWebhooksParseSettingsHostnameParams: t.Object({ hostname: t.String() }),
  GETUserWebhooksParseSettingsHostnameHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETUserWebhooksParseSettingsHostnameResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  DELETEUserWebhooksParseSettingsHostnameParams: t.Object({ hostname: t.String() }),
  DELETEUserWebhooksParseSettingsHostnameHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEUserWebhooksParseSettingsHostnameResponse204: t.Object({}),
  DELETEUserWebhooksParseSettingsHostnameResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  PATCHUserWebhooksParseSettingsHostnameParams: t.Object({ hostname: t.String() }),
  PATCHUserWebhooksParseSettingsHostnameHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHUserWebhooksParseSettingsHostnameResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETUserWebhooksParseStatsQuery: t.Object({
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
    aggregated_by: t.Optional(t.UnionEnum(['day', 'week', 'month'], { default: undefined })),
    start_date: t.String(),
    end_date: t.Optional(t.String({ default: 'The day the request is made.' })),
  }),
  GETUserWebhooksParseStatsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETUserWebhooksParseStatsResponse200: t.Array(
    t.Object({
      date: t.String({ description: 'The date that the stats were collected.' }),
      stats: t.Array(
        t.Object({
          metrics: t.Optional(
            t.Object({
              received: t.Number({
                description: 'The number of emails received and parsed by the Parse Webhook.',
              }),
            }),
          ),
        }),
        { description: 'The Parse Webhook usage statistics.' },
      ),
    }),
  ),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
