import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CaptchaFeatureSchema = type({
  enabled: type('boolean').describe('Whether captcha is enabled'),
  key: type('string').describe('Client key used for solving captcha'),
})

export type CaptchaFeature = typeof CaptchaFeatureSchema.infer

export const FeatureSchema = type({
  enabled: type('boolean').describe('Whether the service is enabled'),
  url: type('string').describe('URL pointing to the service'),
})

export type Feature = typeof FeatureSchema.infer

export const VoiceNodeSchema = type({
  name: 'string',
  lat: 'number',
  lon: 'number',
  public_url: 'string',
})

export type VoiceNode = typeof VoiceNodeSchema.infer

export const VoiceFeatureSchema = type({
  enabled: type('boolean').describe('Whether voice is enabled'),
  nodes: type(VoiceNodeSchema).array().describe('All livekit nodes'),
})

export type VoiceFeature = typeof VoiceFeatureSchema.infer

export const GlobalLimitsSchema = type({
  group_size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('max group size'),
  message_embeds: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('max message embeds'),
  message_replies: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('max replies'),
  message_reactions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('max reactions per message'),
  server_emoji: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('max server emoji'),
  server_roles: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('max server roles'),
  server_channels: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('max server channels'),
  body_limit_size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  restrict_server_creation: type('string[]').describe(
    'restrict server creation to these users. if blank, all users can create servers',
  ),
  new_user_hours: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('New user hours'),
  max_invite_duration_days: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of days after creation before an invite expires'),
})

export type GlobalLimits = typeof GlobalLimitsSchema.infer

export const UserLimitsSchema = type({
  outgoing_friend_requests: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Max Outgoing Friend Requests'),
  bots: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Max Owned Bots'),
  message_length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Max message content length'),
  message_attachments: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('max message attachments'),
  servers: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('max servers'),
  voice_quality: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('max audio quality'),
  video: type('boolean').describe('video streaming enabled'),
  video_resolution: type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
    .and(type('unknown[] == 2'))
    .describe('max video resolution (vertical, horizontal)'),
  video_aspect_ratio: type('number[]')
    .and(type('unknown[] == 2'))
    .describe('min/max aspect ratios'),
  file_upload_size_limits: type({ '[string]': 'number.integer >= 0' }),
})

export type UserLimits = typeof UserLimitsSchema.infer

export const LimitsConfigSchema = type({
  global: GlobalLimitsSchema.describe('Global Limits'),
  new_user: UserLimitsSchema.describe('New User Limits'),
  default: UserLimitsSchema.describe('Default User Limits'),
})

export type LimitsConfig = typeof LimitsConfigSchema.infer

export const LegalLinksSchema = type({
  terms_of_service: type('string').describe('Terms of Service URL'),
  privacy_policy: type('string').describe('Privacy Policy URL'),
  guidelines: type('string').describe('Guidelines URL'),
})

export type LegalLinks = typeof LegalLinksSchema.infer

export const RevoltFeaturesSchema = type({
  captcha: CaptchaFeatureSchema.describe('hCaptcha configuration'),
  email: type('boolean').describe('Whether email verification is enabled'),
  invite_only: type('boolean').describe('Whether this server is invite only'),
  autumn: FeatureSchema.describe('File server service configuration'),
  january: FeatureSchema.describe('Proxy service configuration'),
  livekit: VoiceFeatureSchema.describe('Voice server configuration'),
  limits: LimitsConfigSchema.describe('Limits'),
  legal_links: LegalLinksSchema.describe('Legal links'),
  assets: type('string').describe('Asset link'),
})

export type RevoltFeatures = typeof RevoltFeaturesSchema.infer

export const RevoltConfigSchema = type({
  stoat: type('string').describe('Stoat API Version'),
  revolt: 'string',
  features: RevoltFeaturesSchema.describe('Features enabled on this Stoat node'),
  ws: type('string').describe('WebSocket URL'),
  app: type('string').describe('URL pointing to the client serving this node'),
  vapid: type('string').describe('Web Push VAPID public key'),
})

export type RevoltConfig = typeof RevoltConfigSchema.infer

export const ErrorSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type(
                                                                                type(
                                                                                  type(
                                                                                    type(
                                                                                      type(
                                                                                        type(
                                                                                          type(
                                                                                            type(
                                                                                              type(
                                                                                                type(
                                                                                                  type(
                                                                                                    type(
                                                                                                      type(
                                                                                                        type(
                                                                                                          type(
                                                                                                            type(
                                                                                                              type(
                                                                                                                type(
                                                                                                                  type(
                                                                                                                    type(
                                                                                                                      type(
                                                                                                                        type(
                                                                                                                          type(
                                                                                                                            type(
                                                                                                                              type(
                                                                                                                                type(
                                                                                                                                  type(
                                                                                                                                    type(
                                                                                                                                      type(
                                                                                                                                        type(
                                                                                                                                          type(
                                                                                                                                            type(
                                                                                                                                              type(
                                                                                                                                                type(
                                                                                                                                                  type(
                                                                                                                                                    type(
                                                                                                                                                      type(
                                                                                                                                                        type(
                                                                                                                                                          type(
                                                                                                                                                            type(
                                                                                                                                                              type(
                                                                                                                                                                type(
                                                                                                                                                                  type(
                                                                                                                                                                    type(
                                                                                                                                                                      type(
                                                                                                                                                                        type(
                                                                                                                                                                          type(
                                                                                                                                                                            type(
                                                                                                                                                                              type(
                                                                                                                                                                                type(
                                                                                                                                                                                  type(
                                                                                                                                                                                    type(
                                                                                                                                                                                      type(
                                                                                                                                                                                        type(
                                                                                                                                                                                          type(
                                                                                                                                                                                            type(
                                                                                                                                                                                              type(
                                                                                                                                                                                                type(
                                                                                                                                                                                                  type(
                                                                                                                                                                                                    {
                                                                                                                                                                                                      type: "'LabelMe'",
                                                                                                                                                                                                    },
                                                                                                                                                                                                  ).describe(
                                                                                                                                                                                                    'This error was not labeled :(',
                                                                                                                                                                                                  ),
                                                                                                                                                                                                ).or(
                                                                                                                                                                                                  type(
                                                                                                                                                                                                    {
                                                                                                                                                                                                      type: "'ContactSupport'",
                                                                                                                                                                                                      locale:
                                                                                                                                                                                                        'string',
                                                                                                                                                                                                      msg: 'string',
                                                                                                                                                                                                    },
                                                                                                                                                                                                  ),
                                                                                                                                                                                                ),
                                                                                                                                                                                              ).or(
                                                                                                                                                                                                type(
                                                                                                                                                                                                  {
                                                                                                                                                                                                    type: "'AlreadyOnboarded'",
                                                                                                                                                                                                  },
                                                                                                                                                                                                ),
                                                                                                                                                                                              ),
                                                                                                                                                                                            ).or(
                                                                                                                                                                                              type(
                                                                                                                                                                                                {
                                                                                                                                                                                                  type: "'UsernameTaken'",
                                                                                                                                                                                                },
                                                                                                                                                                                              ),
                                                                                                                                                                                            ),
                                                                                                                                                                                          ).or(
                                                                                                                                                                                            type(
                                                                                                                                                                                              {
                                                                                                                                                                                                type: "'InvalidUsername'",
                                                                                                                                                                                              },
                                                                                                                                                                                            ),
                                                                                                                                                                                          ),
                                                                                                                                                                                        ).or(
                                                                                                                                                                                          type(
                                                                                                                                                                                            {
                                                                                                                                                                                              type: "'DiscriminatorChangeRatelimited'",
                                                                                                                                                                                            },
                                                                                                                                                                                          ),
                                                                                                                                                                                        ),
                                                                                                                                                                                      ).or(
                                                                                                                                                                                        type(
                                                                                                                                                                                          {
                                                                                                                                                                                            type: "'UnknownUser'",
                                                                                                                                                                                          },
                                                                                                                                                                                        ),
                                                                                                                                                                                      ),
                                                                                                                                                                                    ).or(
                                                                                                                                                                                      type(
                                                                                                                                                                                        {
                                                                                                                                                                                          type: "'AlreadyFriends'",
                                                                                                                                                                                        },
                                                                                                                                                                                      ),
                                                                                                                                                                                    ),
                                                                                                                                                                                  ).or(
                                                                                                                                                                                    type(
                                                                                                                                                                                      {
                                                                                                                                                                                        type: "'AlreadySentRequest'",
                                                                                                                                                                                      },
                                                                                                                                                                                    ),
                                                                                                                                                                                  ),
                                                                                                                                                                                ).or(
                                                                                                                                                                                  type(
                                                                                                                                                                                    {
                                                                                                                                                                                      type: "'Blocked'",
                                                                                                                                                                                    },
                                                                                                                                                                                  ),
                                                                                                                                                                                ),
                                                                                                                                                                              ).or(
                                                                                                                                                                                type(
                                                                                                                                                                                  {
                                                                                                                                                                                    type: "'BlockedByOther'",
                                                                                                                                                                                  },
                                                                                                                                                                                ),
                                                                                                                                                                              ),
                                                                                                                                                                            ).or(
                                                                                                                                                                              type(
                                                                                                                                                                                {
                                                                                                                                                                                  type: "'NotFriends'",
                                                                                                                                                                                },
                                                                                                                                                                              ),
                                                                                                                                                                            ),
                                                                                                                                                                          ).or(
                                                                                                                                                                            type(
                                                                                                                                                                              {
                                                                                                                                                                                type: "'TooManyPendingFriendRequests'",
                                                                                                                                                                                max: 'number.integer >= 0',
                                                                                                                                                                              },
                                                                                                                                                                            ),
                                                                                                                                                                          ),
                                                                                                                                                                        ).or(
                                                                                                                                                                          type(
                                                                                                                                                                            {
                                                                                                                                                                              type: "'UnknownChannel'",
                                                                                                                                                                            },
                                                                                                                                                                          ),
                                                                                                                                                                        ),
                                                                                                                                                                      ).or(
                                                                                                                                                                        type(
                                                                                                                                                                          {
                                                                                                                                                                            type: "'UnknownAttachment'",
                                                                                                                                                                          },
                                                                                                                                                                        ),
                                                                                                                                                                      ),
                                                                                                                                                                    ).or(
                                                                                                                                                                      type(
                                                                                                                                                                        {
                                                                                                                                                                          type: "'UnknownMessage'",
                                                                                                                                                                        },
                                                                                                                                                                      ),
                                                                                                                                                                    ),
                                                                                                                                                                  ).or(
                                                                                                                                                                    type(
                                                                                                                                                                      {
                                                                                                                                                                        type: "'CannotDeleteMessage'",
                                                                                                                                                                      },
                                                                                                                                                                    ),
                                                                                                                                                                  ),
                                                                                                                                                                ).or(
                                                                                                                                                                  type(
                                                                                                                                                                    {
                                                                                                                                                                      type: "'CannotEditMessage'",
                                                                                                                                                                    },
                                                                                                                                                                  ),
                                                                                                                                                                ),
                                                                                                                                                              ).or(
                                                                                                                                                                type(
                                                                                                                                                                  {
                                                                                                                                                                    type: "'CannotJoinCall'",
                                                                                                                                                                  },
                                                                                                                                                                ),
                                                                                                                                                              ),
                                                                                                                                                            ).or(
                                                                                                                                                              type(
                                                                                                                                                                {
                                                                                                                                                                  type: "'TooManyAttachments'",
                                                                                                                                                                  max: 'number.integer >= 0',
                                                                                                                                                                },
                                                                                                                                                              ),
                                                                                                                                                            ),
                                                                                                                                                          ).or(
                                                                                                                                                            type(
                                                                                                                                                              {
                                                                                                                                                                type: "'TooManyEmbeds'",
                                                                                                                                                                max: 'number.integer >= 0',
                                                                                                                                                              },
                                                                                                                                                            ),
                                                                                                                                                          ),
                                                                                                                                                        ).or(
                                                                                                                                                          type(
                                                                                                                                                            {
                                                                                                                                                              type: "'TooManyReplies'",
                                                                                                                                                              max: 'number.integer >= 0',
                                                                                                                                                            },
                                                                                                                                                          ),
                                                                                                                                                        ),
                                                                                                                                                      ).or(
                                                                                                                                                        type(
                                                                                                                                                          {
                                                                                                                                                            type: "'TooManyChannels'",
                                                                                                                                                            max: 'number.integer >= 0',
                                                                                                                                                          },
                                                                                                                                                        ),
                                                                                                                                                      ),
                                                                                                                                                    ).or(
                                                                                                                                                      type(
                                                                                                                                                        {
                                                                                                                                                          type: "'EmptyMessage'",
                                                                                                                                                        },
                                                                                                                                                      ),
                                                                                                                                                    ),
                                                                                                                                                  ).or(
                                                                                                                                                    type(
                                                                                                                                                      {
                                                                                                                                                        type: "'PayloadTooLarge'",
                                                                                                                                                      },
                                                                                                                                                    ),
                                                                                                                                                  ),
                                                                                                                                                ).or(
                                                                                                                                                  type(
                                                                                                                                                    {
                                                                                                                                                      type: "'CannotRemoveYourself'",
                                                                                                                                                    },
                                                                                                                                                  ),
                                                                                                                                                ),
                                                                                                                                              ).or(
                                                                                                                                                type(
                                                                                                                                                  {
                                                                                                                                                    type: "'GroupTooLarge'",
                                                                                                                                                    max: 'number.integer >= 0',
                                                                                                                                                  },
                                                                                                                                                ),
                                                                                                                                              ),
                                                                                                                                            ).or(
                                                                                                                                              type(
                                                                                                                                                {
                                                                                                                                                  type: "'AlreadyInGroup'",
                                                                                                                                                },
                                                                                                                                              ),
                                                                                                                                            ),
                                                                                                                                          ).or(
                                                                                                                                            type(
                                                                                                                                              {
                                                                                                                                                type: "'NotInGroup'",
                                                                                                                                              },
                                                                                                                                            ),
                                                                                                                                          ),
                                                                                                                                        ).or(
                                                                                                                                          type(
                                                                                                                                            {
                                                                                                                                              type: "'AlreadyPinned'",
                                                                                                                                            },
                                                                                                                                          ),
                                                                                                                                        ),
                                                                                                                                      ).or(
                                                                                                                                        type(
                                                                                                                                          {
                                                                                                                                            type: "'NotPinned'",
                                                                                                                                          },
                                                                                                                                        ),
                                                                                                                                      ),
                                                                                                                                    ).or(
                                                                                                                                      type(
                                                                                                                                        {
                                                                                                                                          type: "'InSlowmode'",
                                                                                                                                          retry_after:
                                                                                                                                            type(
                                                                                                                                              'bigint | number.integer',
                                                                                                                                            )
                                                                                                                                              .or(
                                                                                                                                                /^-?\d+$/,
                                                                                                                                              )
                                                                                                                                              .pipe(
                                                                                                                                                (
                                                                                                                                                  data,
                                                                                                                                                ) =>
                                                                                                                                                  BigInt(
                                                                                                                                                    data,
                                                                                                                                                  ),
                                                                                                                                              )
                                                                                                                                              .narrow(
                                                                                                                                                (
                                                                                                                                                  data,
                                                                                                                                                  ctx,
                                                                                                                                                ) =>
                                                                                                                                                  (data >=
                                                                                                                                                    0n &&
                                                                                                                                                    data <=
                                                                                                                                                      18446744073709551615n) ||
                                                                                                                                                  ctx.mustBe(
                                                                                                                                                    'a uint64',
                                                                                                                                                  ),
                                                                                                                                              )
                                                                                                                                              .narrow(
                                                                                                                                                (
                                                                                                                                                  data,
                                                                                                                                                  ctx,
                                                                                                                                                ) =>
                                                                                                                                                  data >=
                                                                                                                                                    0n ||
                                                                                                                                                  ctx.mustBe(
                                                                                                                                                    'at least 0',
                                                                                                                                                  ),
                                                                                                                                              ),
                                                                                                                                        },
                                                                                                                                      ),
                                                                                                                                    ),
                                                                                                                                  ).or(
                                                                                                                                    type(
                                                                                                                                      {
                                                                                                                                        type: "'CantCreateServers'",
                                                                                                                                      },
                                                                                                                                    ),
                                                                                                                                  ),
                                                                                                                                ).or(
                                                                                                                                  type(
                                                                                                                                    {
                                                                                                                                      type: "'UnknownServer'",
                                                                                                                                    },
                                                                                                                                  ),
                                                                                                                                ),
                                                                                                                              ).or(
                                                                                                                                type(
                                                                                                                                  {
                                                                                                                                    type: "'InvalidRole'",
                                                                                                                                  },
                                                                                                                                ),
                                                                                                                              ),
                                                                                                                            ).or(
                                                                                                                              type(
                                                                                                                                {
                                                                                                                                  type: "'Banned'",
                                                                                                                                },
                                                                                                                              ),
                                                                                                                            ),
                                                                                                                          ).or(
                                                                                                                            type(
                                                                                                                              {
                                                                                                                                type: "'TooManyServers'",
                                                                                                                                max: 'number.integer >= 0',
                                                                                                                              },
                                                                                                                            ),
                                                                                                                          ),
                                                                                                                        ).or(
                                                                                                                          type(
                                                                                                                            {
                                                                                                                              type: "'TooManyEmoji'",
                                                                                                                              max: 'number.integer >= 0',
                                                                                                                            },
                                                                                                                          ),
                                                                                                                        ),
                                                                                                                      ).or(
                                                                                                                        type(
                                                                                                                          {
                                                                                                                            type: "'TooManyRoles'",
                                                                                                                            max: 'number.integer >= 0',
                                                                                                                          },
                                                                                                                        ),
                                                                                                                      ),
                                                                                                                    ).or(
                                                                                                                      type(
                                                                                                                        {
                                                                                                                          type: "'AlreadyInServer'",
                                                                                                                        },
                                                                                                                      ),
                                                                                                                    ),
                                                                                                                  ).or(
                                                                                                                    type(
                                                                                                                      {
                                                                                                                        type: "'CannotTimeoutYourself'",
                                                                                                                      },
                                                                                                                    ),
                                                                                                                  ),
                                                                                                                ).or(
                                                                                                                  type(
                                                                                                                    {
                                                                                                                      type: "'ReachedMaximumBots'",
                                                                                                                    },
                                                                                                                  ),
                                                                                                                ),
                                                                                                              ).or(
                                                                                                                type(
                                                                                                                  {
                                                                                                                    type: "'IsBot'",
                                                                                                                  },
                                                                                                                ),
                                                                                                              ),
                                                                                                            ).or(
                                                                                                              type(
                                                                                                                {
                                                                                                                  type: "'IsNotBot'",
                                                                                                                },
                                                                                                              ),
                                                                                                            ),
                                                                                                          ).or(
                                                                                                            type(
                                                                                                              {
                                                                                                                type: "'BotIsPrivate'",
                                                                                                              },
                                                                                                            ),
                                                                                                          ),
                                                                                                        ).or(
                                                                                                          type(
                                                                                                            {
                                                                                                              type: "'CannotReportYourself'",
                                                                                                            },
                                                                                                          ),
                                                                                                        ),
                                                                                                      ).or(
                                                                                                        type(
                                                                                                          {
                                                                                                            type: "'MissingPermission'",
                                                                                                            permission:
                                                                                                              'string',
                                                                                                          },
                                                                                                        ),
                                                                                                      ),
                                                                                                    ).or(
                                                                                                      type(
                                                                                                        {
                                                                                                          type: "'MissingUserPermission'",
                                                                                                          permission:
                                                                                                            'string',
                                                                                                        },
                                                                                                      ),
                                                                                                    ),
                                                                                                  ).or(
                                                                                                    type(
                                                                                                      {
                                                                                                        type: "'NotElevated'",
                                                                                                      },
                                                                                                    ),
                                                                                                  ),
                                                                                                ).or(
                                                                                                  type(
                                                                                                    {
                                                                                                      type: "'NotPrivileged'",
                                                                                                    },
                                                                                                  ),
                                                                                                ),
                                                                                              ).or(
                                                                                                type(
                                                                                                  {
                                                                                                    type: "'CannotGiveMissingPermissions'",
                                                                                                  },
                                                                                                ),
                                                                                              ),
                                                                                            ).or(
                                                                                              type({
                                                                                                type: "'NotOwner'",
                                                                                              }),
                                                                                            ),
                                                                                          ).or(
                                                                                            type({
                                                                                              type: "'IsElevated'",
                                                                                            }),
                                                                                          ),
                                                                                        ).or(
                                                                                          type({
                                                                                            type: "'CannotRemoveOwnChannelView'",
                                                                                          }),
                                                                                        ),
                                                                                      ).or(
                                                                                        type({
                                                                                          type: "'DatabaseError'",
                                                                                          operation:
                                                                                            'string',
                                                                                          collection:
                                                                                            'string',
                                                                                        }),
                                                                                      ),
                                                                                    ).or(
                                                                                      type({
                                                                                        type: "'InternalError'",
                                                                                      }),
                                                                                    ),
                                                                                  ).or(
                                                                                    type({
                                                                                      type: "'InvalidOperation'",
                                                                                    }),
                                                                                  ),
                                                                                ).or(
                                                                                  type({
                                                                                    type: "'InvalidCredentials'",
                                                                                  }),
                                                                                ),
                                                                              ).or(
                                                                                type({
                                                                                  type: "'InvalidProperty'",
                                                                                }),
                                                                              ),
                                                                            ).or(
                                                                              type({
                                                                                type: "'InvalidSession'",
                                                                              }),
                                                                            ),
                                                                          ).or(
                                                                            type({
                                                                              type: "'InvalidFlagValue'",
                                                                            }),
                                                                          ),
                                                                        ).or(
                                                                          type({
                                                                            type: "'NotAuthenticated'",
                                                                          }),
                                                                        ),
                                                                      ).or(
                                                                        type({
                                                                          type: "'DuplicateNonce'",
                                                                        }),
                                                                      ),
                                                                    ).or(
                                                                      type({ type: "'NotFound'" }),
                                                                    ),
                                                                  ).or(
                                                                    type({ type: "'NoEffect'" }),
                                                                  ),
                                                                ).or(
                                                                  type({
                                                                    type: "'FailedValidation'",
                                                                    error: 'string',
                                                                  }),
                                                                ),
                                                              ).or(
                                                                type({ type: "'HeaderTooLarge'" }),
                                                              ),
                                                            ).or(
                                                              type({ type: "'OperationFailed'" }),
                                                            ),
                                                          ).or(
                                                            type({
                                                              type: "'IncorrectData'",
                                                              with: 'string',
                                                            }),
                                                          ),
                                                        ).or(
                                                          type({ type: "'LiveKitUnavailable'" }),
                                                        ),
                                                      ).or(type({ type: "'NotAVoiceChannel'" })),
                                                    ).or(type({ type: "'AlreadyConnected'" })),
                                                  ).or(type({ type: "'NotConnected'" })),
                                                ).or(type({ type: "'UnknownNode'" })),
                                              ).or(type({ type: "'ProxyError'" })),
                                            ).or(type({ type: "'FileTooSmall'" })),
                                          ).or(
                                            type({
                                              type: "'FileTooLarge'",
                                              max: 'number.integer >= 0',
                                            }),
                                          ),
                                        ).or(type({ type: "'FileTypeNotAllowed'" })),
                                      ).or(type({ type: "'ImageProcessingFailed'" })),
                                    ).or(type({ type: "'ImageResolutionNotAllowed'" })),
                                  ).or(type({ type: "'NoEmbedData'" })),
                                ).or(type({ type: "'VosoUnavailable'" })),
                              ).or(type({ type: "'FeatureDisabled'", feature: 'string' })),
                            ).or(type({ type: "'RenderFail'" })),
                          ).or(type({ type: "'MissingHeaders'" })),
                        ).or(type({ type: "'CaptchaFailed'" })),
                      ).or(type({ type: "'BlockedByShield'" })),
                    ).or(type({ type: "'UnverifiedAccount'" })),
                  ).or(type({ type: "'EmailFailed'" })),
                ).or(type({ type: "'InvalidToken'" })),
              ).or(type({ type: "'MissingInvite'" })),
            ).or(type({ type: "'InvalidInvite'" })),
          ).or(type({ type: "'CompromisedPassword'" })),
        ).or(type({ type: "'ShortPassword'" })),
      ).or(type({ type: "'Blacklisted'" })),
    ).or(type({ type: "'LockedOut'" })),
  ).or(type({ type: "'TotpAlreadyEnabled'" })),
)
  .or(type({ type: "'DisallowedMFAMethod'" }))
  .describe('Error information')

export type Error = typeof ErrorSchema.infer

export const MetadataSchema = type(
  type(
    type(
      type(type({ type: "'File'" }).describe('File is just a generic uncategorised file')).or(
        type({ type: "'Text'" }).describe(
          'File contains textual data and should be displayed as such',
        ),
      ),
    ).or(
      type({
        type: "'Image'",
        width: 'number.integer >= 0',
        height: 'number.integer >= 0',
        'thumbhash?': 'number.integer >= 0[] | null',
        'animated?': 'boolean | null',
      }).describe('File is an image with specific dimensions, and may be animated'),
    ),
  ).or(
    type({ type: "'Video'", width: 'number.integer >= 0', height: 'number.integer >= 0' }).describe(
      'File is a video with specific dimensions',
    ),
  ),
)
  .or(type({ type: "'Audio'" }).describe('File is audio'))
  .describe('Metadata associated with a file')

export type Metadata = typeof MetadataSchema.infer

export const FileSchema = type({
  _id: type('string').describe('Unique Id'),
  tag: type('string').describe('Tag / bucket this file was uploaded to'),
  filename: type('string').describe('Original filename'),
  metadata: MetadataSchema.describe('Parsed metadata of this file'),
  content_type: type('string').describe('Raw content type of this file'),
  size: type('number.integer').describe('Size of this file (in bytes)'),
  'deleted?': type('boolean | null').describe('Whether this file was deleted'),
  'reported?': type('boolean | null').describe('Whether this file was reported'),
  'message_id?': 'string | null',
  'user_id?': 'string | null',
  'server_id?': 'string | null',
  'object_id?': type('string | null').describe('Id of the object this file is associated with'),
}).describe('File')

export type File = typeof FileSchema.infer

export const RelationshipStatusSchema = type(
  type(
    type(
      type(
        type(
          type(type("'None'").describe('No relationship with other user')).or(
            type("'User'").describe('Other user is us'),
          ),
        ).or(type("'Friend'").describe('Friends with the other user')),
      ).or(type("'Outgoing'").describe('Pending friend request to user')),
    ).or(type("'Incoming'").describe('Incoming friend request from user')),
  ).or(type("'Blocked'").describe('Blocked this user')),
)
  .or(type("'BlockedOther'").describe('Blocked by this user'))
  .describe("User's relationship with another user (or themselves)")

export type RelationshipStatus = typeof RelationshipStatusSchema.infer

export const RelationshipSchema = type({
  _id: type('string').describe("Other user's Id"),
  status: RelationshipStatusSchema.describe('Relationship status with them'),
}).describe('Relationship entry indicating current status with other user')

export type Relationship = typeof RelationshipSchema.infer

export const PresenceSchema = type(
  type(
    type(
      type(type("'Online'").describe('User is online')).or(
        type("'Idle'").describe('User is not currently available'),
      ),
    ).or(type("'Focus'").describe('User is focusing / will only receive mentions')),
  ).or(type("'Busy'").describe('User is busy / will not receive any notifications')),
)
  .or(type("'Invisible'").describe('User appears to be offline'))
  .describe('Presence status')

export type Presence = typeof PresenceSchema.infer

export const UserStatusSchema = type({
  'text?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  )
    .or('null')
    .describe('Custom status text'),
  'presence?': type(PresenceSchema).or('null').describe('Current presence option'),
}).describe("User's active status")

export type UserStatus = typeof UserStatusSchema.infer

export const BotInformationSchema = type({
  owner: type('string').describe('Id of the owner of this bot'),
}).describe('Bot information for if the user is a bot')

export type BotInformation = typeof BotInformationSchema.infer

export const UserSchema = type({
  _id: type('string').describe('Unique Id'),
  username: type('string').describe('Username'),
  discriminator: type('string').describe('Discriminator'),
  'display_name?': type('string | null').describe('Display name'),
  'pronouns?': type('string | null').describe("User's pronouns"),
  'avatar?': type(FileSchema).or('null').describe('Avatar attachment'),
  'relations?': type(RelationshipSchema).array().describe('Relationships with other users'),
  'badges?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  ).describe(
    'Bitfield of user badges\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.UserBadges.html',
  ),
  'status?': type(UserStatusSchema).or('null').describe("User's current status"),
  'flags?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  ).describe(
    'Enum of user flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.UserFlags.html',
  ),
  'privileged?': type('boolean').describe('Whether this user is privileged'),
  'bot?': type(BotInformationSchema).or('null').describe('Bot information'),
  relationship: RelationshipStatusSchema.describe(
    "Current session user's relationship with this user",
  ),
  online: type('boolean').describe('Whether this user is currently online'),
}).describe('User')

export type User = typeof UserSchema.infer

export const IdSchema = type('string')

export type Id = typeof IdSchema.infer

export const FlagResponseSchema = type({
  flags: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Flags'),
}).describe('User flag reponse')

export type FlagResponse = typeof FlagResponseSchema.infer

export const DataUserProfileSchema = type({
  'content?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
  )
    .or('null')
    .describe('Text to set as user profile description'),
  'background?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  )
    .or('null')
    .describe('Attachment Id for background'),
}).describe('New user profile data')

export type DataUserProfile = typeof DataUserProfileSchema.infer

export const FieldsUserSchema = type(
  "'Avatar' | 'StatusText' | 'StatusPresence' | 'ProfileContent' | 'ProfileBackground' | 'DisplayName' | 'Pronouns'",
)
  .or(type("'Internal'").describe('Internal field, ignore this.'))
  .describe('Optional fields on user object')

export type FieldsUser = typeof FieldsUserSchema.infer

export const DataEditUserSchema = type({
  'display_name?': type(
    type('string')
      .and(/^[^\u200B\n\r]+$/)
      .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  )
    .or('null')
    .describe('New display name'),
  'pronouns?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters')),
  )
    .or('null')
    .describe('New pronouns'),
  'avatar?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  )
    .or('null')
    .describe('Attachment Id for avatar'),
  'status?': type(UserStatusSchema).or('null').describe('New user status'),
  'profile?': type(DataUserProfileSchema)
    .or('null')
    .describe('New user profile data\n\nThis is applied as a partial.'),
  'badges?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Bitfield of user badges',
  ),
  'flags?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Enum of user flags',
  ),
  'remove?': type(FieldsUserSchema).array().describe('Fields to remove from user object'),
}).describe('New user information')

export type DataEditUser = typeof DataEditUserSchema.infer

export const DataChangeUsernameSchema = type({
  username: type('string')
    .and(/^(\p{L}|[\d_.-])+$/u)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('New username'),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Current account password'),
})

export type DataChangeUsername = typeof DataChangeUsernameSchema.infer

export const UserProfileSchema = type({
  'content?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
  )
    .or('null')
    .describe("Text content on user's profile"),
  'background?': type(FileSchema).or('null').describe("Background visible on user's profile"),
}).describe("User's profile")

export type UserProfile = typeof UserProfileSchema.infer

export const OverrideFieldSchema = type({
  a: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Allow bit flags'),
  d: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Disallow bit flags'),
}).describe(
  'Representation of a single permission override as it appears on models and in the database',
)

export type OverrideField = typeof OverrideFieldSchema.infer

export const VoiceInformationSchema = type({
  'max_users?': type('number.integer >= 1 | null').describe(
    'Maximium amount of users allowed in the voice channel at once',
  ),
}).describe('Voice information for a channel')

export type VoiceInformation = typeof VoiceInformationSchema.infer

export const ChannelSchema = type(
  type(
    type(
      type({
        channel_type: "'SavedMessages'",
        _id: type('string').describe('Unique Id'),
        user: type('string').describe('Id of the user this channel belongs to'),
      }).describe('Personal "Saved Notes" channel which allows users to save messages'),
    ).or(
      type({
        channel_type: "'DirectMessage'",
        _id: type('string').describe('Unique Id'),
        active: type('boolean').describe(
          'Whether this direct message channel is currently open on both sides',
        ),
        recipients: type('string[]').describe(
          '2-tuple of user ids participating in direct message',
        ),
        'last_message_id?': type('string | null').describe(
          'Id of the last message sent in this channel',
        ),
      }).describe('Direct message channel between two users'),
    ),
  ).or(
    type({
      channel_type: "'Group'",
      _id: type('string').describe('Unique Id'),
      name: type('string').describe('Display name of the channel'),
      owner: type('string').describe('User id of the owner of the group'),
      'description?': type('string | null').describe('Channel description'),
      recipients: type('string[]').describe('Array of user ids participating in channel'),
      'icon?': type(FileSchema).or('null').describe('Custom icon attachment'),
      'last_message_id?': type('string | null').describe(
        'Id of the last message sent in this channel',
      ),
      'permissions?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe(
          'Permissions assigned to members of this group (does not apply to the owner of the group)',
        ),
      'nsfw?': type('boolean').describe('Whether this group is marked as not safe for work'),
    }).describe('Group channel between 1 or more participants'),
  ),
)
  .or(
    type({
      channel_type: "'TextChannel'",
      _id: type('string').describe('Unique Id'),
      server: type('string').describe('Id of the server this channel belongs to'),
      name: type('string').describe('Display name of the channel'),
      'description?': type('string | null').describe('Channel description'),
      'icon?': type(FileSchema).or('null').describe('Custom icon attachment'),
      'last_message_id?': type('string | null').describe(
        'Id of the last message sent in this channel',
      ),
      'default_permissions?': type(OverrideFieldSchema)
        .or('null')
        .describe('Default permissions assigned to users in this channel'),
      'role_permissions?': type({ '[string]': OverrideFieldSchema }).describe(
        'Permissions assigned based on role to this channel',
      ),
      'nsfw?': type('boolean').describe('Whether this channel is marked as not safe for work'),
      'voice?': type(VoiceInformationSchema)
        .or('null')
        .describe('Voice Information for when this channel is also a voice channel'),
      'slowmode?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      )
        .or('null')
        .describe("The channel's slowmode delay in seconds"),
    }).describe('Text channel belonging to a server'),
  )
  .describe('Channel')

export type Channel = typeof ChannelSchema.infer

export const MutualResponseSchema = type({
  users: type('string[]').describe('Array of mutual user IDs that both users are friends with'),
  servers: type('string[]').describe('Array of mutual server IDs that both users are in'),
  channels: type('string[]').describe('Array of mutual group and dm IDs that both users are in'),
}).describe('Mutual friends, servers, groups and DMs response')

export type MutualResponse = typeof MutualResponseSchema.infer

export const DataSendFriendRequestSchema = type({
  username: type('string').describe('Username and discriminator combo separated by #'),
}).describe('User lookup information')

export type DataSendFriendRequest = typeof DataSendFriendRequestSchema.infer

export const BotWithUserResponseSchema = type({
  user: UserSchema,
  _id: type('string').describe('Bot Id'),
  owner: type('string').describe('User Id of the bot owner'),
  token: type('string').describe('Token used to authenticate requests for this bot'),
  public: type('boolean').describe('Whether the bot is public (may be invited by anyone)'),
  'default_permissions?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The permissions the bot will ask to have upon being invited to a server,'),
  'analytics?': type('boolean').describe('Whether to enable analytics'),
  'discoverable?': type('boolean').describe('Whether this bot should be publicly discoverable'),
  'interactions_url?': type('string').describe('Reserved; URL for handling interactions'),
  'terms_of_service_url?': type('string').describe('URL for terms of service'),
  'privacy_policy_url?': type('string').describe('URL for privacy policy'),
  'flags?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  ).describe('Enum of bot flags'),
}).describe('Bot with user response')

export type BotWithUserResponse = typeof BotWithUserResponseSchema.infer

export const DataCreateBotSchema = type({
  name: type('string')
    .and(/^(\p{L}|[\d_.-])+$/u)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Bot username'),
}).describe('Bot Details')

export type DataCreateBot = typeof DataCreateBotSchema.infer

export const InviteBotDestinationSchema = type(
  type({ server: type('string').describe('Server Id') }).describe('Invite to a server'),
)
  .or(type({ group: type('string').describe('Group Id') }).describe('Invite to a group'))
  .describe('Where we are inviting a bot to')

export type InviteBotDestination = typeof InviteBotDestinationSchema.infer

export const PublicBotSchema = type({
  _id: type('string').describe('Bot Id'),
  username: type('string').describe('Bot Username'),
  'avatar?': type('string').describe('Profile Avatar'),
  'description?': type('string').describe('Profile Description'),
  'privacy_policy_url?': type('string').describe('URL for privacy policy'),
  'terms_of_service_url?': type('string').describe('URL for terms of service'),
  'default_permissions?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Permissions the bot will ask for'),
}).describe('Public Bot')

export type PublicBot = typeof PublicBotSchema.infer

export const BotSchema = type({
  _id: type('string').describe('Bot Id'),
  owner: type('string').describe('User Id of the bot owner'),
  token: type('string').describe('Token used to authenticate requests for this bot'),
  public: type('boolean').describe('Whether the bot is public (may be invited by anyone)'),
  'default_permissions?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The permissions the bot will ask to have upon being invited to a server,'),
  'analytics?': type('boolean').describe('Whether to enable analytics'),
  'discoverable?': type('boolean').describe('Whether this bot should be publicly discoverable'),
  'interactions_url?': type('string').describe('Reserved; URL for handling interactions'),
  'terms_of_service_url?': type('string').describe('URL for terms of service'),
  'privacy_policy_url?': type('string').describe('URL for privacy policy'),
  'flags?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  ).describe('Enum of bot flags'),
}).describe('Bot')

export type Bot = typeof BotSchema.infer

export const FetchBotResponseSchema = type({
  bot: BotSchema.describe('Bot object'),
  user: UserSchema.describe('User object'),
}).describe('Bot Response')

export type FetchBotResponse = typeof FetchBotResponseSchema.infer

export const OwnedBotsResponseSchema = type({
  bots: type(BotSchema).array().describe('Bot objects'),
  users: type(UserSchema).array().describe('User objects'),
}).describe(
  'Owned Bots Response\n\nBoth lists are sorted by their IDs.\n\nTODO: user should be in bot object',
)

export type OwnedBotsResponse = typeof OwnedBotsResponseSchema.infer

export const FieldsBotSchema = type("'Token' | 'InteractionsURL'").describe(
  'Optional fields on bot object',
)

export type FieldsBot = typeof FieldsBotSchema.infer

export const DataEditBotSchema = type({
  'name?': type(
    type('string')
      .and(/^(\p{L}|[\d_.-])+$/u)
      .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  )
    .or('null')
    .describe('Bot username'),
  'public?': type('boolean | null').describe('Whether the bot can be added by anyone'),
  'default_permissions?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The permissions the bot will ask to have upon being invited to a server,'),
  'analytics?': type('boolean | null').describe(
    'Whether analytics should be gathered for this bot\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
  ),
  'interactions_url?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
  )
    .or('null')
    .describe('Interactions URL'),
  'remove?': type(FieldsBotSchema).array().describe('Fields to remove from bot object'),
}).describe('New Bot Details')

export type DataEditBot = typeof DataEditBotSchema.infer

export const DiscoverRequestTypeSchema = type("'Bot' | 'Server'")

export type DiscoverRequestType = typeof DiscoverRequestTypeSchema.infer

export const DiscoverRequestStatusSchema = type(
  type(type("'Pending' | 'UnderReview'").or(type({ Removed: 'string | null', '+': 'reject' }))).or(
    type({ Denied: 'string | null', '+': 'reject' }),
  ),
).or(type({ Approved: 'string | null', '+': 'reject' }))

export type DiscoverRequestStatus = typeof DiscoverRequestStatusSchema.infer

export const DiscoverRequestSchema = type({
  type: DiscoverRequestTypeSchema.describe('The type of request.'),
  id: type('string').describe('The ID of the bot/server'),
  status: DiscoverRequestStatusSchema.describe('status of the request'),
}).describe('Discover request')

export type DiscoverRequest = typeof DiscoverRequestSchema.infer

export const FieldsChannelSchema = type(
  "'Description' | 'Icon' | 'DefaultPermissions' | 'Voice' | 'Slowmode'",
).describe('Optional fields on channel object')

export type FieldsChannel = typeof FieldsChannelSchema.infer

export const DataEditChannelSchema = type({
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  )
    .or('null')
    .describe('Channel name'),
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Channel description'),
  'owner?': type('string | null').describe('Group owner'),
  'icon?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  )
    .or('null')
    .describe('Icon\n\nProvide an Autumn attachment Id.'),
  'nsfw?': type('boolean | null').describe('Whether this channel is age-restricted'),
  'archived?': type('boolean | null').describe('Whether this channel is archived'),
  'voice?': type(VoiceInformationSchema)
    .or('null')
    .describe('Voice Information for voice channels'),
  'slowmode?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 21600n || ctx.mustBe('at most 21600')),
  )
    .or('null')
    .describe("The channel's slow mode delay in seconds, up to 6 hours"),
  'remove?': type(FieldsChannelSchema).array().describe('Fields to remove from channel'),
}).describe('New webhook information')

export type DataEditChannel = typeof DataEditChannelSchema.infer

export const ISO8601TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('ISO8601 formatted timestamp')

export type ISO8601Timestamp = typeof ISO8601TimestampSchema.infer

export const InviteSchema = type(
  type({
    type: "'Server'",
    _id: type('string').describe('Invite code'),
    server: type('string').describe('Id of the server this invite points to'),
    creator: type('string').describe('Id of user who created this invite'),
    channel: type('string').describe('Id of the server channel this invite points to'),
    'max_uses?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    )
      .or('null')
      .describe('Maximum number of times this invite can be used'),
    uses: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .describe('Number of times this invite has been used'),
    'expires?': type(ISO8601TimestampSchema)
      .or('null')
      .describe('Timestamp at which this invite expires'),
  }).describe('Invite to a specific server channel'),
)
  .or(
    type({
      type: "'Group'",
      _id: type('string').describe('Invite code'),
      creator: type('string').describe('Id of user who created this invite'),
      channel: type('string').describe('Id of the group channel this invite points to'),
      'max_uses?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      )
        .or('null')
        .describe('Maximum number of times this invite can be used'),
      uses: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Number of times this invite has been used'),
      'expires?': type(ISO8601TimestampSchema)
        .or('null')
        .describe('Timestamp at which this invite expires'),
    }).describe('Invite to a group channel'),
  )
  .describe('Invite')

export type Invite = typeof InviteSchema.infer

export const DataCreateInviteSchema = type({
  'max_uses?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
  )
    .or('null')
    .describe('Maximum number of times this invite can be used'),
  'expires?': type(ISO8601TimestampSchema)
    .or('null')
    .describe('Number of seconds until this invite expires'),
}).describe('Create Invite')

export type DataCreateInvite = typeof DataCreateInviteSchema.infer

export const MemberCompositeKeySchema = type({
  server: type('string').describe('Server Id'),
  user: type('string').describe('User Id'),
}).describe('Composite primary key consisting of server and user id')

export type MemberCompositeKey = typeof MemberCompositeKeySchema.infer

export const MemberSchema = type({
  _id: MemberCompositeKeySchema.describe('Unique member id'),
  joined_at: ISO8601TimestampSchema.describe('Time at which this user joined the server'),
  'nickname?': type('string | null').describe("Member's nickname"),
  'pronouns?': type('string | null').describe("Member's pronouns"),
  'avatar?': type(FileSchema).or('null').describe('Avatar attachment'),
  'roles?': type('string[]').describe("Member's roles"),
  'timeout?': type(ISO8601TimestampSchema)
    .or('null')
    .describe('Timestamp this member is timed out until'),
  'can_publish?': type('boolean').describe('Whether the member is server-wide voice muted'),
  'can_receive?': type('boolean').describe('Whether the member is server-wide voice deafened'),
}).describe('Server Member')

export type Member = typeof MemberSchema.infer

export const MessageWebhookSchema = type({ name: 'string', 'avatar?': 'string | null' }).describe(
  'Information about the webhook bundled with Message',
)

export type MessageWebhook = typeof MessageWebhookSchema.infer

export const SystemMessageSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(type({ type: "'text'", content: 'string' })).or(
                          type({ type: "'user_added'", id: 'string', by: 'string' }),
                        ),
                      ).or(type({ type: "'user_remove'", id: 'string', by: 'string' })),
                    ).or(type({ type: "'user_joined'", id: 'string' })),
                  ).or(type({ type: "'user_left'", id: 'string' })),
                ).or(type({ type: "'user_kicked'", id: 'string' })),
              ).or(type({ type: "'user_banned'", id: 'string' })),
            ).or(type({ type: "'channel_renamed'", name: 'string', by: 'string' })),
          ).or(type({ type: "'channel_description_changed'", by: 'string' })),
        ).or(type({ type: "'channel_icon_changed'", by: 'string' })),
      ).or(type({ type: "'channel_ownership_changed'", from: 'string', to: 'string' })),
    ).or(type({ type: "'message_pinned'", id: 'string', by: 'string' })),
  ).or(type({ type: "'message_unpinned'", id: 'string', by: 'string' })),
)
  .or(
    type({
      type: "'call_started'",
      by: 'string',
      'finished_at?': type(ISO8601TimestampSchema).or('null'),
    }),
  )
  .describe('System Event')

export type SystemMessage = typeof SystemMessageSchema.infer

export const LightspeedTypeSchema = type("'Channel'").describe(
  'Type of remote Lightspeed.tv content',
)

export type LightspeedType = typeof LightspeedTypeSchema.infer

export const TwitchTypeSchema = type("'Channel' | 'Video' | 'Clip'").describe(
  'Type of remote Twitch content',
)

export type TwitchType = typeof TwitchTypeSchema.infer

export const BandcampTypeSchema = type("'Album' | 'Track'").describe(
  'Type of remote Bandcamp content',
)

export type BandcampType = typeof BandcampTypeSchema.infer

export const SpecialSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type({ type: "'None'" }).describe('No remote content')).or(
                      type({ type: "'GIF'" }).describe(
                        'Content hint that this contains a GIF\n\nUse metadata to find video or image to play',
                      ),
                    ),
                  ).or(
                    type({
                      type: "'YouTube'",
                      id: 'string',
                      'creator_name?': 'string | null',
                      'creator_url?': 'string | null',
                      'timestamp?': 'string | null',
                    }).describe('YouTube video'),
                  ),
                ).or(
                  type({
                    type: "'Lightspeed'",
                    content_type: LightspeedTypeSchema,
                    id: 'string',
                  }).describe('Lightspeed.tv stream'),
                ),
              ).or(
                type({ type: "'Twitch'", content_type: TwitchTypeSchema, id: 'string' }).describe(
                  'Twitch stream or clip',
                ),
              ),
            ).or(
              type({
                type: "'XApp'",
                id: 'string',
                text: 'string',
                author_name: 'string',
                author_handle: 'string',
                author_url: 'string',
                'author_avatar_url?': 'string | null',
                created_timestamp: 'number.integer >= 0',
                'quote_id?': 'string | null',
                'quote_text?': 'string | null',
                'quote_author_handle?': 'string | null',
                'quote_author_name?': 'string | null',
                'quote_author_url?': 'string | null',
                replies: 'number.integer >= 0',
                reposts: 'number.integer >= 0',
                likes: 'number.integer >= 0',
                views: 'number.integer >= 0',
              }).describe('X/Twitter post'),
            ),
          ).or(
            type({ type: "'Spotify'", content_type: 'string', id: 'string' }).describe(
              'Spotify track',
            ),
          ),
        ).or(type({ type: "'Soundcloud'" }).describe('Soundcloud track')),
      ).or(
        type({ type: "'Bandcamp'", content_type: BandcampTypeSchema, id: 'string' }).describe(
          'Bandcamp track',
        ),
      ),
    ).or(type({ type: "'AppleMusic'", album_id: 'string', 'track_id?': 'string | null' })),
  ).or(type({ type: "'Streamable'", id: 'string' }).describe('Streamable Video')),
)
  .or(type({ type: "'Gifbox'", 'poster_url?': 'string | null' }).describe('Gifbox'))
  .describe('Information about special remote content')

export type Special = typeof SpecialSchema.infer

export const ImageSizeSchema = type(
  type("'Large'").describe('Show large preview at the bottom of the embed'),
)
  .or(type("'Preview'").describe('Show small preview to the side of the embed'))
  .describe('Image positioning and size')

export type ImageSize = typeof ImageSizeSchema.infer

export const ImageSchema = type({
  url: type('string').describe('URL to the original image'),
  width: type('number.integer >= 0').describe('Width of the image'),
  height: type('number.integer >= 0').describe('Height of the image'),
  size: ImageSizeSchema.describe('Positioning and size'),
  'animated?': type('boolean').describe(
    'Whether the image is animated (GIF, APNG or animated WebP)\n\n`false` if this could not be determined',
  ),
}).describe('Image')

export type Image = typeof ImageSchema.infer

export const VideoSchema = type({
  url: type('string').describe('URL to the original video'),
  width: type('number.integer >= 0').describe('Width of the video'),
  height: type('number.integer >= 0').describe('Height of the video'),
}).describe('Video')

export type Video = typeof VideoSchema.infer

export const EmbedSchema = type(
  type(
    type(
      type(
        type({
          type: "'Website'",
          'url?': type('string | null').describe('Direct URL to web page'),
          'original_url?': type('string | null').describe('Original direct URL'),
          'special?': type(SpecialSchema).or('null').describe('Remote content'),
          'title?': type('string | null').describe('Title of website'),
          'description?': type('string | null').describe('Description of website'),
          'image?': type(ImageSchema).or('null').describe('Embedded image'),
          'video?': type(VideoSchema).or('null').describe('Embedded video'),
          'site_name?': type('string | null').describe('Site name'),
          'icon_url?': type('string | null').describe('URL to site icon'),
          'colour?': type('string | null').describe('CSS Colour'),
        }).describe('Website metadata'),
      ).or(
        type({
          type: "'Image'",
          url: type('string').describe('URL to the original image'),
          width: type('number.integer >= 0').describe('Width of the image'),
          height: type('number.integer >= 0').describe('Height of the image'),
          size: ImageSizeSchema.describe('Positioning and size'),
          'animated?': type('boolean').describe(
            'Whether the image is animated (GIF, APNG or animated WebP)\n\n`false` if this could not be determined',
          ),
        }).describe('Image'),
      ),
    ).or(
      type({
        type: "'Video'",
        url: type('string').describe('URL to the original video'),
        width: type('number.integer >= 0').describe('Width of the video'),
        height: type('number.integer >= 0').describe('Height of the video'),
      }).describe('Video'),
    ),
  ).or(
    type({
      type: "'Text'",
      'icon_url?': type('string | null').describe('URL to icon'),
      'url?': type('string | null').describe('URL for title'),
      'title?': type('string | null').describe('Title of text embed'),
      'description?': type('string | null').describe('Description of text embed'),
      'media?': type(FileSchema).or('null').describe('ID of uploaded autumn file'),
      'colour?': type('string | null').describe('CSS Colour'),
    }).describe('Text Embed'),
  ),
)
  .or(type({ type: "'None'" }))
  .describe('Embed')

export type Embed = typeof EmbedSchema.infer

export const InteractionsSchema = type({
  'reactions?': type(
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe('Reactions which should always appear and be distinct'),
  'restrict_reactions?': type('boolean').describe(
    'Whether reactions should be restricted to the given list\n\nCan only be set to true if reactions list is of at least length 1',
  ),
}).describe('Information to guide interactions on this message')

export type Interactions = typeof InteractionsSchema.infer

export const MasqueradeSchema = type({
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  )
    .or('null')
    .describe('Replace the display name shown on this message'),
  'avatar?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Replace the avatar shown on this message (URL to image file)'),
  'colour?': type(
    type('string')
      .and(
        /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
      )
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  )
    .or('null')
    .describe(
      'Replace the display role colour shown on this message\n\nMust have `ManageRole` permission to use',
    ),
}).describe('Name and / or avatar override information')

export type Masquerade = typeof MasqueradeSchema.infer

export const MessageSchema = type({
  _id: type('string').describe('Unique Id'),
  'nonce?': type('string | null').describe('Unique value generated by client sending this message'),
  channel: type('string').describe('Id of the channel this message was sent in'),
  author: type('string').describe('Id of the user or webhook that sent this message'),
  'user?': type(UserSchema).or('null').describe('The user that sent this message'),
  'member?': type(MemberSchema).or('null').describe('The member that sent this message'),
  'webhook?': type(MessageWebhookSchema).or('null').describe('The webhook that sent this message'),
  'content?': type('string | null').describe('Message content'),
  'system?': type(SystemMessageSchema).or('null').describe('System message'),
  'attachments?': type(type(FileSchema).array()).or('null').describe('Array of attachments'),
  'edited?': type(ISO8601TimestampSchema)
    .or('null')
    .describe('Time at which this message was last edited'),
  'embeds?': type(type(EmbedSchema).array()).or('null').describe('Attached embeds to this message'),
  'mentions?': type('string[] | null').describe('Array of user ids mentioned in this message'),
  'role_mentions?': type('string[] | null').describe('Array of role ids mentioned in this message'),
  'replies?': type('string[] | null').describe('Array of message ids this message is replying to'),
  'reactions?': type({
    '[string]': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ),
  }).describe('Hashmap of emoji IDs to array of user IDs'),
  'interactions?': InteractionsSchema.describe(
    'Information about how this message should be interacted with',
  ),
  'masquerade?': type(MasqueradeSchema)
    .or('null')
    .describe('Name and / or avatar overrides for this message'),
  'pinned?': type('boolean | null').describe('Whether or not the message in pinned'),
  'flags?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  ).describe(
    'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
  ),
}).describe('Message')

export type Message = typeof MessageSchema.infer

export const ReplyIntentSchema = type({
  id: type('string').describe('Message Id'),
  mention: type('boolean').describe("Whether this reply should mention the message's author"),
  'fail_if_not_exists?': type('boolean | null').describe(
    "Whether to error if the referenced message doesn't exist. Otherwise, send a message without this reply. Default is true.",
  ),
}).describe('What this message should reply to and how')

export type ReplyIntent = typeof ReplyIntentSchema.infer

export const SendableEmbedSchema = type({
  'icon_url?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  'url?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  'title?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  ).or('null'),
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
  ).or('null'),
  'media?': 'string | null',
  'colour?': type(
    type('string')
      .and(
        /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
      )
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  ).or('null'),
}).describe('Representation of a text embed before it is sent.')

export type SendableEmbed = typeof SendableEmbedSchema.infer

export const DataMessageSendSchema = type({
  'nonce?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  )
    .or('null')
    .describe(
      'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
    ),
  'content?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
    ),
  )
    .or('null')
    .describe('Message content to send'),
  'attachments?': type('string[] | null').describe('Attachments to include in message'),
  'replies?': type(type(ReplyIntentSchema).array()).or('null').describe('Messages to reply to'),
  'embeds?': type(type(SendableEmbedSchema).array())
    .or('null')
    .describe(
      'Embeds to include in message\n\nText embed content contributes to the content length cap',
    ),
  'masquerade?': type(MasqueradeSchema).or('null').describe('Masquerade to apply to this message'),
  'interactions?': type(InteractionsSchema)
    .or('null')
    .describe('Information about how this message should be interacted with'),
  'flags?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0 | null',
  ).describe(
    'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
  ),
}).describe('Message to send')

export type DataMessageSend = typeof DataMessageSendSchema.infer

export const BulkMessageResponseSchema = type(type(MessageSchema).array())
  .or(
    type({
      messages: type(MessageSchema).array().describe('List of messages'),
      users: type(UserSchema).array().describe('List of users'),
      'members?': type(type(MemberSchema).array()).or('null').describe('List of members'),
    }),
  )
  .describe('Bulk Message Response')

export type BulkMessageResponse = typeof BulkMessageResponseSchema.infer

export const MessageSortSchema = type(
  type(type("'Relevance'").describe('Sort by the most relevant messages')).or(
    type("'Latest'").describe('Sort by the newest messages first'),
  ),
)
  .or(type("'Oldest'").describe('Sort by the oldest messages first'))
  .describe('Message Sort\n\nSort used for retrieving messages')

export type MessageSort = typeof MessageSortSchema.infer

export const DataMessageSearchSchema = type({
  'query?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  )
    .or('null')
    .describe(
      'Full-text search query\n\nSee [MongoDB documentation](https://docs.mongodb.com/manual/text-search/#-text-operator) for more information.',
    ),
  'pinned?': type('boolean | null').describe(
    'Whether to only search for pinned messages, cannot be sent with `query`.',
  ),
  'limit?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
  )
    .or('null')
    .describe('Maximum number of messages to fetch'),
  'before?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('Message id before which messages should be fetched'),
  'after?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('Message id after which messages should be fetched'),
  'sort?': MessageSortSchema.describe(
    'Message sort direction\n\nBy default, it will be sorted by latest.',
  ),
  'include_users?': type('boolean | null').describe(
    'Whether to include user (and member, if server channel) objects',
  ),
}).describe('Options for searching for messages')

export type DataMessageSearch = typeof DataMessageSearchSchema.infer

export const DataEditMessageSchema = type({
  'content?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe('New message content'),
  'embeds?': type(type(type(SendableEmbedSchema).array()).and(type('0 <= unknown[] <= 10')))
    .or('null')
    .describe('Embeds to include in the message'),
}).describe('Changes to make to message')

export type DataEditMessage = typeof DataEditMessageSchema.infer

export const OptionsBulkDeleteSchema = type({
  ids: type('string[]').and(type('1 <= unknown[] <= 100')).describe('Message IDs'),
}).describe('Options for bulk deleting messages')

export type OptionsBulkDelete = typeof OptionsBulkDeleteSchema.infer

export const DataCreateGroupSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Group name'),
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Group description'),
  'icon?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  )
    .or('null')
    .describe('Group icon'),
  'users?': type('string[]')
    .and(type('0 <= unknown[] <= 49'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Array of user IDs to add to the group\n\nMust be friends with these users.'),
  'nsfw?': type('boolean | null').describe('Whether this group is age-restricted'),
}).describe('Create new group')

export type DataCreateGroup = typeof DataCreateGroupSchema.infer

export const CreateVoiceUserResponseSchema = type({
  token: type('string').describe('Token for authenticating with the voice server'),
  url: type('string').describe('Url of the livekit server to connect to'),
}).describe('Voice server token response')

export type CreateVoiceUserResponse = typeof CreateVoiceUserResponseSchema.infer

export const DataJoinCallSchema = type({
  'node?': type('string | null').describe('Name of the node to join'),
  'force_disconnect?': type('boolean | null').describe(
    'Whether to force disconnect any other existing voice connections\n\nUseful for disconnecting on another device and joining on a new.',
  ),
  'recipients?': type('string[] | null').describe(
    'Users which should be notified of the call starting\n\nOnly used when the user is the first one connected.',
  ),
}).describe('Join a voice channel')

export type DataJoinCall = typeof DataJoinCallSchema.infer

export const OverrideSchema = type({
  allow: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Allow bit flags'),
  deny: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Disallow bit flags'),
}).describe('Representation of a single permission override')

export type Override = typeof OverrideSchema.infer

export const DataSetRolePermissionsSchema = type({
  permissions: OverrideSchema.describe('Allow / deny values to set for this role'),
}).describe('New role permissions')

export type DataSetRolePermissions = typeof DataSetRolePermissionsSchema.infer

export const DataDefaultChannelPermissionsSchema = type(
  type({
    permissions: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .describe('Permission values to set for members in a `Group`'),
  }),
)
  .or(
    type({
      permissions: OverrideSchema.describe(
        'Allow / deny values to set for members in this server channel',
      ),
    }),
  )
  .describe('New default permissions')

export type DataDefaultChannelPermissions = typeof DataDefaultChannelPermissionsSchema.infer

export const WebhookSchema = type({
  id: type('string').describe('Webhook Id'),
  name: type('string').describe('The name of the webhook'),
  'avatar?': type(FileSchema).or('null').describe('The avatar of the webhook'),
  creator_id: type('string').describe('User that created this webhook'),
  channel_id: type('string').describe('The channel this webhook belongs to'),
  permissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('The permissions for the webhook'),
  'token?': type('string | null').describe('The private token for the webhook'),
}).describe('Webhook')

export type Webhook = typeof WebhookSchema.infer

export const CreateWebhookBodySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  'avatar?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  ).or('null'),
}).describe('Information for the webhook')

export type CreateWebhookBody = typeof CreateWebhookBodySchema.infer

export const CategorySchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Unique ID for this category'),
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Title for this category'),
  channels: type('string[]').describe('Channels in this category'),
}).describe('Channel category')

export type Category = typeof CategorySchema.infer

export const SystemMessageChannelsSchema = type({
  'user_joined?': type('string | null').describe('ID of channel to send user join messages in'),
  'user_left?': type('string | null').describe('ID of channel to send user left messages in'),
  'user_kicked?': type('string | null').describe('ID of channel to send user kicked messages in'),
  'user_banned?': type('string | null').describe('ID of channel to send user banned messages in'),
}).describe('System message channel assignments')

export type SystemMessageChannels = typeof SystemMessageChannelsSchema.infer

export const RoleSchema = type({
  _id: type('string').describe('Unique Id'),
  name: type('string').describe('Role name'),
  permissions: OverrideFieldSchema.describe('Permissions available to this role'),
  'colour?': type('string | null').describe(
    'Colour used for this role\n\nThis can be any valid CSS colour',
  ),
  'hoist?': type('boolean').describe(
    'Whether this role should be shown separately on the member sidebar',
  ),
  'rank?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Ranking of this role'),
  'icon?': type(FileSchema).or('null').describe('Role icon'),
  'owner?': type('string | null').describe(
    'Id of the bot that owns this role, if it is a managed role',
  ),
}).describe('Role')

export type Role = typeof RoleSchema.infer

export const ServerSchema = type({
  _id: type('string').describe('Unique Id'),
  owner: type('string').describe('User id of the owner'),
  name: type('string').describe('Name of the server'),
  'description?': type('string | null').describe('Description for the server'),
  channels: type('string[]').describe('Channels within this server'),
  'categories?': type(type(CategorySchema).array())
    .or('null')
    .describe('Categories for this server'),
  'system_messages?': type(SystemMessageChannelsSchema)
    .or('null')
    .describe('Configuration for sending system event messages'),
  'roles?': type({ '[string]': RoleSchema }).describe('Roles for this server'),
  default_permissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Default set of server and channel permissions'),
  'icon?': type(FileSchema).or('null').describe('Icon attachment'),
  'banner?': type(FileSchema).or('null').describe('Banner attachment'),
  'flags?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  ).describe('Bitfield of server flags'),
  'nsfw?': type('boolean').describe('Whether this server is flagged as not safe for work'),
  'analytics?': type('boolean').describe('Whether to enable analytics'),
  'discoverable?': type('boolean').describe('Whether this server should be publicly discoverable'),
  approximate_member_count: type('number.integer >= 0').describe(
    'Approximate amount of members in the server',
  ),
}).describe('Server')

export type Server = typeof ServerSchema.infer

export const CreateServerLegacyResponseSchema = type({
  server: ServerSchema.describe('Server object'),
  channels: type(ChannelSchema).array().describe('Default channels'),
}).describe('Information returned when creating server')

export type CreateServerLegacyResponse = typeof CreateServerLegacyResponseSchema.infer

export const DataCreateServerSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Server name'),
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Server description'),
  'nsfw?': type('boolean | null').describe('Whether this server is age-restricted'),
}).describe('Information about new server to create')

export type DataCreateServer = typeof DataCreateServerSchema.infer

export const FetchServerResponseSchema = type(ServerSchema)
  .or(
    type({
      channels: type('string[]').describe('Channels within this server'),
      _id: type('string').describe('Unique Id'),
      owner: type('string').describe('User id of the owner'),
      name: type('string').describe('Name of the server'),
      'description?': type('string | null').describe('Description for the server'),
      'categories?': type(type(CategorySchema).array())
        .or('null')
        .describe('Categories for this server'),
      'system_messages?': type(SystemMessageChannelsSchema)
        .or('null')
        .describe('Configuration for sending system event messages'),
      'roles?': type({ '[string]': RoleSchema }).describe('Roles for this server'),
      default_permissions: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Default set of server and channel permissions'),
      'icon?': type(FileSchema).or('null').describe('Icon attachment'),
      'banner?': type(FileSchema).or('null').describe('Banner attachment'),
      'flags?': type(
        'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
      ).describe('Bitfield of server flags'),
      'nsfw?': type('boolean').describe('Whether this server is flagged as not safe for work'),
      'analytics?': type('boolean').describe('Whether to enable analytics'),
      'discoverable?': type('boolean').describe(
        'Whether this server should be publicly discoverable',
      ),
      approximate_member_count: type('number.integer >= 0').describe(
        'Approximate amount of members in the server',
      ),
    }).describe('Server'),
  )
  .describe('Fetch server information')

export type FetchServerResponse = typeof FetchServerResponseSchema.infer

export const FieldsServerSchema = type(
  "'Description' | 'Categories' | 'SystemMessages' | 'Icon' | 'Banner'",
).describe('Optional fields on server object')

export type FieldsServer = typeof FieldsServerSchema.infer

export const DataEditServerSchema = type({
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  )
    .or('null')
    .describe('Server name'),
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Server description'),
  'icon?': type('string | null').describe('Attachment Id for icon'),
  'banner?': type('string | null').describe('Attachment Id for banner'),
  'categories?': type(type(CategorySchema).array())
    .or('null')
    .describe('Category structure for server'),
  'system_messages?': type(SystemMessageChannelsSchema)
    .or('null')
    .describe('System message configuration'),
  'flags?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Bitfield of server flags',
  ),
  'discoverable?': type('boolean | null').describe(
    'Whether this server is public and should show up on [Revolt Discover](https://rvlt.gg)',
  ),
  'analytics?': type('boolean | null').describe(
    'Whether analytics should be collected for this server\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
  ),
  'owner?': type('string | null').describe('User id of the new owner'),
  'remove?': type(FieldsServerSchema).array().describe('Fields to remove from server object'),
}).describe('New server information')

export type DataEditServer = typeof DataEditServerSchema.infer

export const LegacyServerChannelTypeSchema = type(type("'Text'").describe('Text Channel'))
  .or(type("'Voice'").describe('Voice Channel'))
  .describe('Server Channel Type')

export type LegacyServerChannelType = typeof LegacyServerChannelTypeSchema.infer

export const DataCreateServerChannelSchema = type({
  'type?': LegacyServerChannelTypeSchema.describe('Channel type'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Channel name'),
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Channel description'),
  'nsfw?': type('boolean | null').describe('Whether this channel is age restricted'),
  'voice?': type(VoiceInformationSchema)
    .or('null')
    .describe('Voice Information for when this channel is also a voice channel'),
}).describe('Create new server channel')

export type DataCreateServerChannel = typeof DataCreateServerChannelSchema.infer

export const AllMemberResponseSchema = type({
  members: type(MemberSchema).array().describe('List of members'),
  users: type(UserSchema).array().describe('List of users'),
}).describe('Response with all members')

export type AllMemberResponse = typeof AllMemberResponseSchema.infer

export const MemberResponseSchema = type(MemberSchema)
  .or(type({ member: MemberSchema, roles: type({ '[string]': RoleSchema }) }))
  .describe('Member response')

export type MemberResponse = typeof MemberResponseSchema.infer

export const FieldsMemberSchema = type(
  "'Nickname' | 'Pronouns' | 'Avatar' | 'Roles' | 'Timeout' | 'CanReceive' | 'CanPublish' | 'JoinedAt' | 'VoiceChannel'",
).describe('Optional fields on server member object')

export type FieldsMember = typeof FieldsMemberSchema.infer

export const DataMemberEditSchema = type({
  'nickname?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  )
    .or('null')
    .describe('Member nickname'),
  'pronouns?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters')),
  )
    .or('null')
    .describe('Member pronouns'),
  'avatar?': type('string | null').describe('Attachment Id to set for avatar'),
  'roles?': type('string[] | null').describe('Array of role ids'),
  'timeout?': type(ISO8601TimestampSchema)
    .or('null')
    .describe('Timestamp this member is timed out until'),
  'can_publish?': type('boolean | null').describe('server-wide voice muted'),
  'can_receive?': type('boolean | null').describe('server-wide voice deafened'),
  'voice_channel?': type('string | null').describe(
    'voice channel to move to if already in a voice channel',
  ),
  'remove?': type(FieldsMemberSchema).array().describe('Fields to remove from channel object'),
}).describe('New member information')

export type DataMemberEdit = typeof DataMemberEditSchema.infer

export const MemberQueryResponseSchema = type({
  members: type(MemberSchema).array().describe('List of members'),
  users: type(UserSchema).array().describe('List of users'),
})

export type MemberQueryResponse = typeof MemberQueryResponseSchema.infer

export const ServerBanSchema = type({
  _id: MemberCompositeKeySchema.describe('Unique member id'),
  'reason?': type('string | null').describe('Reason for ban creation'),
}).describe('Server Ban')

export type ServerBan = typeof ServerBanSchema.infer

export const DataBanCreateSchema = type({
  'reason?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Ban reason'),
  'delete_message_seconds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 604800n || ctx.mustBe('at most 604800')),
  )
    .or('null')
    .describe('Messages to delete in seconds'),
}).describe('Information for new server ban')

export type DataBanCreate = typeof DataBanCreateSchema.infer

export const BannedUserSchema = type({
  _id: type('string').describe('Id of the banned user'),
  username: type('string').describe('Username of the banned user'),
  discriminator: type('string').describe('Discriminator of the banned user'),
  'avatar?': type(FileSchema).or('null').describe('Avatar of the banned user'),
}).describe('Just enough information to list a ban')

export type BannedUser = typeof BannedUserSchema.infer

export const BanListResultSchema = type({
  users: type(BannedUserSchema).array().describe('Users objects'),
  bans: type(ServerBanSchema).array().describe('Ban objects'),
}).describe('Ban list result')

export type BanListResult = typeof BanListResultSchema.infer

export const NewRoleResponseSchema = type({
  id: type('string').describe('Id of the role'),
  role: RoleSchema.describe('New role'),
}).describe('Response after creating new role')

export type NewRoleResponse = typeof NewRoleResponseSchema.infer

export const DataCreateRoleSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Role name'),
  'rank?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'Ranking position\n\nSmaller values take priority.\n\n**Removed** - no effect, use the edit server role positions route',
    ),
}).describe('Information about new role to create')

export type DataCreateRole = typeof DataCreateRoleSchema.infer

export const FieldsRoleSchema = type("'Colour' | 'Icon'").describe(
  'Optional fields on server object',
)

export type FieldsRole = typeof FieldsRoleSchema.infer

export const DataEditRoleSchema = type({
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  )
    .or('null')
    .describe('Role name'),
  'colour?': type(
    type('string')
      .and(
        /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
      )
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  )
    .or('null')
    .describe('Role colour'),
  'hoist?': type('boolean | null').describe('Whether this role should be displayed separately'),
  'rank?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'Ranking position\n\n**Removed** - no effect, use the edit server role positions route',
    ),
  'icon?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  )
    .or('null')
    .describe('Role icon\n\nProvide an Autumn attachment Id.'),
  'remove?': type(FieldsRoleSchema).array().describe('Fields to remove from role object'),
}).describe('New role information')

export type DataEditRole = typeof DataEditRoleSchema.infer

export const DataSetServerRolePermissionSchema = type({
  permissions: OverrideSchema.describe('Allow / deny values for the role in this server.'),
}).describe('New role permissions')

export type DataSetServerRolePermission = typeof DataSetServerRolePermissionSchema.infer

export const DataPermissionsValueSchema = type({
  permissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
}).describe('Data permissions Value - contains allow')

export type DataPermissionsValue = typeof DataPermissionsValueSchema.infer

export const EmojiParentSchema = type(type({ type: "'Server'", id: 'string' }))
  .or(type({ type: "'Detached'" }))
  .describe('Parent Id of the emoji')

export type EmojiParent = typeof EmojiParentSchema.infer

export const EmojiSchema = type({
  _id: type('string').describe('Unique Id'),
  parent: EmojiParentSchema.describe('What owns this emoji'),
  creator_id: type('string').describe('Uploader user id'),
  name: type('string').describe('Emoji name'),
  'animated?': type('boolean').describe('Whether the emoji is animated'),
  'nsfw?': type('boolean').describe('Whether the emoji is marked as nsfw'),
}).describe('Emoji')

export type Emoji = typeof EmojiSchema.infer

export const DataEditRoleRanksSchema = type({ ranks: 'string[]' }).describe('New role positions')

export type DataEditRoleRanks = typeof DataEditRoleRanksSchema.infer

export const PartialChannelSchema = type({
  'name?': 'string | null',
  'owner?': 'string | null',
  'description?': 'string | null',
  'icon?': type(FileSchema).or('null'),
  'nsfw?': 'boolean | null',
  'active?': 'boolean | null',
  'permissions?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'role_permissions?': type(type({ '[string]': OverrideFieldSchema })).or('null'),
  'default_permissions?': type(OverrideFieldSchema).or('null'),
  'last_message_id?': 'string | null',
  'voice?': type(VoiceInformationSchema).or('null'),
  'slowmode?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  ).or('null'),
}).describe('Partial representation of a channel')

export type PartialChannel = typeof PartialChannelSchema.infer

export const PartialMemberSchema = type({
  'id?': type(MemberCompositeKeySchema).or('null'),
  'joined_at?': type(ISO8601TimestampSchema).or('null'),
  'nickname?': 'string | null',
  'pronouns?': 'string | null',
  'avatar?': type(FileSchema).or('null'),
  'roles?': 'string[] | null',
  'timeout?': type(ISO8601TimestampSchema).or('null'),
  'can_publish?': 'boolean | null',
  'can_receive?': 'boolean | null',
})

export type PartialMember = typeof PartialMemberSchema.infer

export const PartialServerSchema = type({
  'id?': 'string | null',
  'owner?': 'string | null',
  'name?': 'string | null',
  'description?': 'string | null',
  'channels?': 'string[] | null',
  'categories?': type(type(CategorySchema).array()).or('null'),
  'system_messages?': type(SystemMessageChannelsSchema).or('null'),
  'roles?': type(type({ '[string]': RoleSchema })).or('null'),
  'default_permissions?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'icon?': type(FileSchema).or('null'),
  'banner?': type(FileSchema).or('null'),
  'flags?': 'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0 | null',
  'nsfw?': 'boolean | null',
  'analytics?': 'boolean | null',
  'discoverable?': 'boolean | null',
  'approximate_member_count?': 'number.integer >= 0 | null',
})

export type PartialServer = typeof PartialServerSchema.infer

export const PartialRoleSchema = type({
  'id?': 'string | null',
  'name?': 'string | null',
  'permissions?': type(OverrideFieldSchema).or('null'),
  'colour?': 'string | null',
  'hoist?': 'boolean | null',
  'rank?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'icon?': type(FileSchema).or('null'),
  'owner?': 'string | null',
})

export type PartialRole = typeof PartialRoleSchema.infer

export const PartialEmojiSchema = type({ 'name?': 'string | null' }).describe(
  'Partial emoji representation',
)

export type PartialEmoji = typeof PartialEmojiSchema.infer

export const AuditLogEntryActionSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type({
                                                type: "'MessageDelete'",
                                                author: 'string',
                                                channel: 'string',
                                              }),
                                            ).or(
                                              type({
                                                type: "'MessageBulkDelete'",
                                                channel: 'string',
                                                count: 'number.integer >= 0',
                                              }),
                                            ),
                                          ).or(
                                            type({
                                              type: "'MessagePin'",
                                              message: 'string',
                                              author: 'string',
                                              channel: 'string',
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            type: "'MessageUnpin'",
                                            message: 'string',
                                            author: 'string',
                                            channel: 'string',
                                          }),
                                        ),
                                      ).or(type({ type: "'BanCreate'", user: 'string' })),
                                    ).or(type({ type: "'BanDelete'", user: 'string' })),
                                  ).or(
                                    type({
                                      type: "'ChannelCreate'",
                                      channel: 'string',
                                      name: 'string',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    type: "'ChannelEdit'",
                                    channel: 'string',
                                    before: PartialChannelSchema,
                                    after: PartialChannelSchema,
                                  }),
                                ),
                              ).or(
                                type({
                                  type: "'ChannelRolePermissionsEdit'",
                                  channel: 'string',
                                  role: 'string',
                                  permissions: OverrideSchema,
                                }),
                              ),
                            ).or(
                              type({ type: "'ChannelDelete'", channel: 'string', name: 'string' }),
                            ),
                          ).or(
                            type({
                              type: "'MemberEdit'",
                              user: 'string',
                              before: PartialMemberSchema,
                              after: PartialMemberSchema,
                            }),
                          ),
                        ).or(type({ type: "'MemberKick'", user: 'string' })),
                      ).or(
                        type({
                          type: "'ServerEdit'",
                          before: PartialServerSchema,
                          after: PartialServerSchema,
                        }),
                      ),
                    ).or(
                      type({
                        type: "'RoleEdit'",
                        role: 'string',
                        before: PartialRoleSchema,
                        after: PartialRoleSchema,
                      }),
                    ),
                  ).or(type({ type: "'RoleCreate'", role: 'string', name: 'string' })),
                ).or(type({ type: "'RoleDelete'", role: 'string', name: 'string' })),
              ).or(type({ type: "'RolesReorder'", before: 'string[]', after: 'string[]' })),
            ).or(type({ type: "'InviteCreate'", invite: 'string', channel: 'string' })),
          ).or(type({ type: "'InviteDelete'", invite: 'string', channel: 'string' })),
        ).or(
          type({ type: "'WebhookCreate'", webhook: 'string', name: 'string', channel: 'string' }),
        ),
      ).or(type({ type: "'WebhookDelete'", webhook: 'string', name: 'string', channel: 'string' })),
    ).or(type({ type: "'EmojiCreate'", emoji: 'string', name: 'string' })),
  ).or(
    type({
      type: "'EmojiUpdate'",
      emoji: 'string',
      before: PartialEmojiSchema,
      after: PartialEmojiSchema,
    }),
  ),
)
  .or(type({ type: "'EmojiDelete'", emoji: 'string', name: 'string' }))
  .describe('Indivual action stored on the audit log')

export type AuditLogEntryAction = typeof AuditLogEntryActionSchema.infer

export const AuditLogEntrySchema = type({
  _id: type('string').describe('Unique ID'),
  server: type('string').describe('The server the entry happened in'),
  'reason?': type('string | null').describe('User provided reason'),
  user: type('string').describe('User who ran the action'),
  'target?': type('string | null').describe('User this action is targetting'),
  action: AuditLogEntryActionSchema.describe('The action ran'),
}).describe('Audit log entry')

export type AuditLogEntry = typeof AuditLogEntrySchema.infer

export const AuditLogQueryResponseSchema = type({
  audit_logs: type(AuditLogEntrySchema).array().describe('List of audit logs'),
  users: type(UserSchema).array().describe('List of users'),
  members: type(MemberSchema).array().describe('List of members'),
}).describe('Response containing the audit log entries and the users involved')

export type AuditLogQueryResponse = typeof AuditLogQueryResponseSchema.infer

export const InviteResponseSchema = type(
  type({
    type: "'Server'",
    code: type('string').describe('Invite code'),
    server_id: type('string').describe('Id of the server'),
    server_name: type('string').describe('Name of the server'),
    'server_icon?': type(FileSchema).or('null').describe('Attachment for server icon'),
    'server_banner?': type(FileSchema).or('null').describe('Attachment for server banner'),
    'server_flags?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    ).describe('Enum of server flags'),
    channel_id: type('string').describe('Id of server channel'),
    channel_name: type('string').describe('Name of server channel'),
    'channel_description?': type('string | null').describe('Description of server channel'),
    user_name: type('string').describe('Name of user who created the invite'),
    'user_avatar?': type(FileSchema)
      .or('null')
      .describe('Avatar of the user who created the invite'),
    member_count: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Number of members in this server'),
  }).describe('Server channel invite'),
)
  .or(
    type({
      type: "'Group'",
      code: type('string').describe('Invite code'),
      channel_id: type('string').describe('Id of group channel'),
      channel_name: type('string').describe('Name of group channel'),
      'channel_description?': type('string | null').describe('Description of group channel'),
      user_name: type('string').describe('Name of user who created the invite'),
      'user_avatar?': type(FileSchema)
        .or('null')
        .describe('Avatar of the user who created the invite'),
    }).describe('Group channel invite'),
  )
  .describe('Public invite response')

export type InviteResponse = typeof InviteResponseSchema.infer

export const InviteJoinResponseSchema = type(
  type({
    type: "'Server'",
    channels: type(ChannelSchema).array().describe('Channels in the server'),
    server: ServerSchema.describe('Server we are joining'),
  }),
)
  .or(
    type({
      type: "'Group'",
      channel: ChannelSchema.describe('Group channel we are joining'),
      users: type(UserSchema).array().describe('Members of this group'),
    }),
  )
  .describe('Invite join response')

export type InviteJoinResponse = typeof InviteJoinResponseSchema.infer

export const DataCreateEmojiSchema = type({
  name: type('string')
    .and(/^[a-z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Server name'),
  parent: EmojiParentSchema.describe('Parent information'),
  'nsfw?': type('boolean').describe('Whether the emoji is mature'),
}).describe('Create a new emoji')

export type DataCreateEmoji = typeof DataCreateEmojiSchema.infer

export const DataEditEmojiSchema = type({
  'name?': type(
    type('string')
      .and(/^[a-z0-9_]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  )
    .or('null')
    .describe('Emoji name'),
}).describe('Edit emoji information')

export type DataEditEmoji = typeof DataEditEmojiSchema.infer

export const ContentReportReasonSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(type("'NoneSpecified'").describe('No reason has been specified')).or(
                          type("'Illegal'").describe('Illegal content catch-all reason'),
                        ),
                      ).or(
                        type("'IllegalGoods'").describe(
                          'Selling or facilitating use of drugs or other illegal goods',
                        ),
                      ),
                    ).or(type("'IllegalExtortion'").describe('Extortion or blackmail')),
                  ).or(type("'IllegalPornography'").describe('Revenge or child pornography')),
                ).or(type("'IllegalHacking'").describe('Illegal hacking activity')),
              ).or(
                type("'ExtremeViolence'").describe(
                  'Extreme violence, gore, or animal cruelty With exception to violence potrayed in media / creative arts',
                ),
              ),
            ).or(type("'PromotesHarm'").describe('Content that promotes harm to others / self')),
          ).or(type("'UnsolicitedSpam'").describe('Unsolicited advertisements')),
        ).or(type("'Raid'").describe('This is a raid')),
      ).or(type("'SpamAbuse'").describe('Spam or platform abuse')),
    ).or(type("'ScamsFraud'").describe('Scams or fraud')),
  ).or(type("'Malware'").describe('Distribution of malware or malicious links')),
)
  .or(type("'Harassment'").describe('Harassment or abuse targeted at another user'))
  .describe('Reason for reporting content (message or server)')

export type ContentReportReason = typeof ContentReportReasonSchema.infer

export const UserReportReasonSchema = type(
  type(
    type(
      type(
        type(
          type(type("'NoneSpecified'").describe('No reason has been specified')).or(
            type("'UnsolicitedSpam'").describe('Unsolicited advertisements'),
          ),
        ).or(
          type("'SpamAbuse'").describe('User is sending spam or otherwise abusing the platform'),
        ),
      ).or(
        type("'InappropriateProfile'").describe(
          "User's profile contains inappropriate content for a general audience",
        ),
      ),
    ).or(type("'Impersonation'").describe('User is impersonating another user')),
  ).or(type("'BanEvasion'").describe('User is evading a ban')),
)
  .or(type("'Underage'").describe('User is not of minimum age to use the platform'))
  .describe('Reason for reporting a user')

export type UserReportReason = typeof UserReportReasonSchema.infer

export const ReportedContentSchema = type(
  type(
    type({
      type: "'Message'",
      id: type('string').describe('ID of the message'),
      report_reason: ContentReportReasonSchema.describe('Reason for reporting message'),
    }).describe('Report a message'),
  ).or(
    type({
      type: "'Server'",
      id: type('string').describe('ID of the server'),
      report_reason: ContentReportReasonSchema.describe('Reason for reporting server'),
    }).describe('Report a server'),
  ),
)
  .or(
    type({
      type: "'User'",
      id: type('string').describe('ID of the user'),
      report_reason: UserReportReasonSchema.describe('Reason for reporting a user'),
      'message_id?': type('string | null').describe('Message context'),
    }).describe('Report a user'),
  )
  .describe('The content being reported')

export type ReportedContent = typeof ReportedContentSchema.infer

export const DataReportContentSchema = type({
  content: ReportedContentSchema.describe('Content being reported'),
  'additional_context?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Additional report description'),
})

export type DataReportContent = typeof DataReportContentSchema.infer

export const DataCreateAccountSchema = type({
  email: type('string').describe('Valid email address'),
  password: type('string').describe('Password'),
  'invite?': type('string | null').describe('Invite code'),
  'captcha?': type('string | null').describe('Captcha verification code'),
})

export type DataCreateAccount = typeof DataCreateAccountSchema.infer

export const DataResendVerificationSchema = type({
  email: type('string').describe('Email associated with the account'),
  'captcha?': type('string | null').describe('Captcha verification code'),
})

export type DataResendVerification = typeof DataResendVerificationSchema.infer

export const DataAccountDeletionSchema = type({ token: type('string').describe('Deletion token') })

export type DataAccountDeletion = typeof DataAccountDeletionSchema.infer

export const AccountInfoSchema = type({ _id: 'string', email: 'string' })

export type AccountInfo = typeof AccountInfoSchema.infer

export const DataChangePasswordSchema = type({
  password: type('string').describe('New password'),
  current_password: type('string').describe('Current password'),
})

export type DataChangePassword = typeof DataChangePasswordSchema.infer

export const DataChangeEmailSchema = type({
  email: type('string').describe('Valid email address'),
  current_password: type('string').describe('Current password'),
})

export type DataChangeEmail = typeof DataChangeEmailSchema.infer

export const MFATicketSchema = type({
  _id: type('string').describe('Unique Id'),
  account_id: type('string').describe('Account Id'),
  token: type('string').describe('Unique Token'),
  validated: type('boolean').describe(
    'Whether this ticket has been validated (can be used for account actions)',
  ),
  authorised: type('boolean').describe(
    'Whether this ticket is authorised (can be used to log a user in)',
  ),
  'last_totp_code?': type('string | null').describe('TOTP code at time of ticket creation'),
})

export type MFATicket = typeof MFATicketSchema.infer

export const ResponseVerifySchema = type('null').or(
  type({ ticket: MFATicketSchema.describe('Authorised MFA ticket, can be used to log in') }),
)

export type ResponseVerify = typeof ResponseVerifySchema.infer

export const DataPasswordResetSchema = type({
  token: type('string').describe('Reset token'),
  password: type('string').describe('New password'),
  'remove_sessions?': type('boolean').describe('Whether to logout all sessions'),
})

export type DataPasswordReset = typeof DataPasswordResetSchema.infer

export const DataSendPasswordResetSchema = type({
  email: type('string').describe('Email associated with the account'),
  'captcha?': type('string | null').describe('Captcha verification code'),
})

export type DataSendPasswordReset = typeof DataSendPasswordResetSchema.infer

export const WebPushSubscriptionSchema = type({
  endpoint: 'string',
  p256dh: 'string',
  auth: 'string',
}).describe('Web Push subscription')

export type WebPushSubscription = typeof WebPushSubscriptionSchema.infer

export const MFAMethodSchema = type("'Password' | 'Recovery' | 'Totp'")

export type MFAMethod = typeof MFAMethodSchema.infer

export const ResponseLoginSchema = type(
  type(
    type({
      result: "'Success'",
      _id: type('string').describe('Unique Id'),
      user_id: type('string').describe('User Id'),
      token: type('string').describe('Session token'),
      name: type('string').describe('Display name'),
      last_seen: ISO8601TimestampSchema.describe('When the session was last logged in'),
      'origin?': type('string | null').describe('Where the session is originating from'),
      'subscription?': type(WebPushSubscriptionSchema).or('null').describe('Web Push subscription'),
    }),
  ).or(type({ result: "'MFA'", ticket: 'string', allowed_methods: type(MFAMethodSchema).array() })),
).or(type({ result: "'Disabled'", user_id: 'string' }))

export type ResponseLogin = typeof ResponseLoginSchema.infer

export const MFAResponseSchema = type(
  type(type({ password: 'string' })).or(type({ recovery_code: 'string' })),
)
  .or(type({ totp_code: 'string' }))
  .describe('MFA response')

export type MFAResponse = typeof MFAResponseSchema.infer

export const DataLoginSchema = type(
  type({
    email: type('string').describe('Email'),
    password: type('string').describe('Password'),
    'friendly_name?': type('string | null').describe('Friendly name used for the session'),
  }),
).or(
  type({
    mfa_ticket: type('string').describe(
      'Unvalidated or authorised MFA ticket\n\nUsed to resolve the correct account',
    ),
    'mfa_response?': type(MFAResponseSchema)
      .or('null')
      .describe(
        'Valid MFA response\n\nThis will take precedence over the `password` field where applicable',
      ),
    'friendly_name?': type('string | null').describe('Friendly name used for the session'),
  }),
)

export type DataLogin = typeof DataLoginSchema.infer

export const SessionInfoSchema = type({ _id: 'string', name: 'string' })

export type SessionInfo = typeof SessionInfoSchema.infer

export const DataEditSessionSchema = type({
  friendly_name: type('string').describe('Session friendly name'),
})

export type DataEditSession = typeof DataEditSessionSchema.infer

export const MultiFactorStatusSchema = type({
  'email_otp?': 'boolean',
  'trusted_handover?': 'boolean',
  'email_mfa?': 'boolean',
  'totp_mfa?': 'boolean',
  'security_key_mfa?': 'boolean',
  'recovery_active?': 'boolean',
})

export type MultiFactorStatus = typeof MultiFactorStatusSchema.infer

export const ResponseTotpSecretSchema = type({ secret: 'string' })

export type ResponseTotpSecret = typeof ResponseTotpSecretSchema.infer

export const DataHelloSchema = type({
  onboarding: type('boolean').describe('Whether onboarding is required'),
})

export type DataHello = typeof DataHelloSchema.infer

export const DataOnboardSchema = type({
  username: type('string')
    .and(/^(\p{L}|[\d_.-])+$/u)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('New username which will be used to identify the user on the platform'),
})

export type DataOnboard = typeof DataOnboardSchema.infer

export const OptionsFetchSettingsSchema = type({
  keys: type('string[]').describe('Keys to fetch'),
}).describe('Options for fetching settings')

export type OptionsFetchSettings = typeof OptionsFetchSettingsSchema.infer

export const ChannelCompositeKeySchema = type({
  channel: type('string').describe('Channel Id'),
  user: type('string').describe('User Id'),
}).describe('Composite primary key consisting of channel and user id')

export type ChannelCompositeKey = typeof ChannelCompositeKeySchema.infer

export const ChannelUnreadSchema = type({
  _id: ChannelCompositeKeySchema.describe("Composite key pointing to a user's view of a channel"),
  'last_id?': type('string | null').describe(
    'Id of the last message read in this channel by a user',
  ),
  'mentions?': type('string[]').describe('Array of message ids that mention the user'),
}).describe('Channel Unread')

export type ChannelUnread = typeof ChannelUnreadSchema.infer

export const FieldsWebhookSchema = type("'Avatar'").describe('Optional fields on webhook object')

export type FieldsWebhook = typeof FieldsWebhookSchema.infer

export const DataEditWebhookSchema = type({
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  )
    .or('null')
    .describe('Webhook name'),
  'avatar?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  )
    .or('null')
    .describe('Avatar ID'),
  'permissions?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  )
    .or('null')
    .describe('Webhook permissions'),
  'remove?': type(FieldsWebhookSchema).array().describe('Fields to remove from webhook'),
}).describe('New webhook information')

export type DataEditWebhook = typeof DataEditWebhookSchema.infer

export const ResponseWebhookSchema = type({
  id: type('string').describe('Webhook Id'),
  name: type('string').describe('Webhook name'),
  'avatar?': type('string | null').describe('Avatar ID'),
  channel_id: type('string').describe('The channel this webhook belongs to'),
  permissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('The permissions for the webhook'),
}).describe('Webhook information')

export type ResponseWebhook = typeof ResponseWebhookSchema.infer

export const SessionTokenSecurityScheme = {
  description: 'Used to authenticate as a user.',
  type: 'apiKey',
  name: 'x-session-token',
  in: 'header',
}
export const ValidMFATicketSecurityScheme = {
  description: 'Used to authorise a request.',
  type: 'apiKey',
  name: 'x-mfa-ticket',
  in: 'header',
}
export const UnvalidatedMFATicketSecurityScheme = {
  description: 'Used to authorise a request.',
  type: 'apiKey',
  name: 'x-mfa-ticket',
  in: 'header',
}

export const getHandler = defineHandler({
  response: { '~standard': RevoltConfigSchema['~standard'] },
})

export const getUsersMeHandler = defineHandler({
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersTargetHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const patchUsersTargetHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  json: { '~standard': DataEditUserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersTargetFlagsHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': FlagResponseSchema['~standard'] },
})

export const patchUsersMeUsernameHandler = defineHandler({
  json: { '~standard': DataChangeUsernameSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersTargetDefaultAvatarHandler = defineHandler({
  param: { '~standard': type({ target: 'string' })['~standard'] },
})

export const getUsersTargetProfileHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': UserProfileSchema['~standard'] },
})

export const getUsersDmsHandler = defineHandler({
  response: { '~standard': type(ChannelSchema).array()['~standard'] },
})

export const getUsersTargetDmHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const getUsersTargetMutualHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': MutualResponseSchema['~standard'] },
})

export const putUsersTargetFriendHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteUsersTargetFriendHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const putUsersTargetBlockHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteUsersTargetBlockHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const postUsersFriendHandler = defineHandler({
  json: { '~standard': DataSendFriendRequestSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const postBotsCreateHandler = defineHandler({
  json: { '~standard': DataCreateBotSchema['~standard'] },
  response: { '~standard': BotWithUserResponseSchema['~standard'] },
})

export const getBotsTargetInviteHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': PublicBotSchema['~standard'] },
})

export const postBotsTargetInviteHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  query: {
    '~standard': type({
      'permissions?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': InviteBotDestinationSchema['~standard'] },
})

export const getBotsBotIdHandler = defineHandler({
  param: { '~standard': type({ bot_id: IdSchema })['~standard'] },
  response: { '~standard': FetchBotResponseSchema['~standard'] },
})

export const deleteBotsBotIdHandler = defineHandler({
  param: { '~standard': type({ bot_id: IdSchema })['~standard'] },
})

export const patchBotsBotIdHandler = defineHandler({
  param: { '~standard': type({ bot_id: IdSchema })['~standard'] },
  json: { '~standard': DataEditBotSchema['~standard'] },
  response: { '~standard': BotWithUserResponseSchema['~standard'] },
})

export const getBotsMeHandler = defineHandler({
  response: { '~standard': OwnedBotsResponseSchema['~standard'] },
})

export const getBotsBotIdDiscoverHandler = defineHandler({
  param: { '~standard': type({ bot_id: IdSchema })['~standard'] },
  response: { '~standard': DiscoverRequestSchema['~standard'] },
})

export const putBotsBotIdDiscoverHandler = defineHandler({
  param: { '~standard': type({ bot_id: IdSchema })['~standard'] },
})

export const deleteBotsBotIdDiscoverHandler = defineHandler({
  param: { '~standard': type({ bot_id: IdSchema })['~standard'] },
})

export const putChannelsTargetAckMessageHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema, message: IdSchema })['~standard'] },
})

export const getChannelsTargetHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const deleteChannelsTargetHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  query: {
    '~standard': type({
      'leave_silently?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Whether to not send a leave message'),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
})

export const patchChannelsTargetHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': DataEditChannelSchema['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const getChannelsTargetMembersHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': type(UserSchema).array()['~standard'] },
})

export const postChannelsTargetInvitesHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': DataCreateInviteSchema['~standard'] },
  response: { '~standard': InviteSchema['~standard'] },
})

export const getChannelsTargetMessagesHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        )
          .or('null')
          .describe(
            'Maximum number of messages to fetch\n\nFor fetching nearby messages, this is \\`(limit + 2)\\`.',
          ),
      ),
      'before?': type(
        type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      )
        .or('null')
        .describe('Message id before which messages should be fetched'),
      'after?': type(
        type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      )
        .or('null')
        .describe('Message id after which messages should be fetched'),
      'sort?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(MessageSortSchema).or('null').describe('Message sort direction'),
      ),
      'nearby?': type(
        type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      )
        .or('null')
        .describe(
          "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
        ),
      'include_users?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Whether to include user (and member, if server channel) objects'),
      ),
    })['~standard'],
  },
  response: { '~standard': BulkMessageResponseSchema['~standard'] },
})

export const postChannelsTargetMessagesHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': DataMessageSendSchema['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const postChannelsTargetSearchHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  json: { '~standard': DataMessageSearchSchema['~standard'] },
  response: { '~standard': BulkMessageResponseSchema['~standard'] },
})

export const postChannelsTargetMessagesMsgPinHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema, msg: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
})

export const deleteChannelsTargetMessagesMsgPinHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema, msg: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
})

export const getChannelsTargetMessagesMsgHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema, msg: IdSchema })['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const deleteChannelsTargetMessagesMsgHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema, msg: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
})

export const patchChannelsTargetMessagesMsgHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema, msg: IdSchema })['~standard'] },
  json: { '~standard': DataEditMessageSchema['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const deleteChannelsTargetMessagesBulkHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': OptionsBulkDeleteSchema['~standard'] },
})

export const postChannelsCreateHandler = defineHandler({
  json: { '~standard': DataCreateGroupSchema['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const putChannelsGroupIdRecipientsMemberIdHandler = defineHandler({
  param: { '~standard': type({ group_id: IdSchema, member_id: IdSchema })['~standard'] },
})

export const deleteChannelsGroupIdRecipientsMemberIdHandler = defineHandler({
  param: { '~standard': type({ group_id: IdSchema, member_id: IdSchema })['~standard'] },
})

export const postChannelsTargetJoinCallHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  json: { '~standard': DataJoinCallSchema['~standard'] },
  response: { '~standard': CreateVoiceUserResponseSchema['~standard'] },
})

export const putChannelsTargetEndRingTargetUserHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema, target_user: IdSchema })['~standard'] },
})

export const putChannelsTargetPermissionsRoleIdHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema, role_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': DataSetRolePermissionsSchema['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const putChannelsTargetPermissionsDefaultHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': DataDefaultChannelPermissionsSchema['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const putChannelsTargetMessagesMsgReactionsEmojiHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema, msg: IdSchema, emoji: IdSchema })['~standard'] },
})

export const deleteChannelsTargetMessagesMsgReactionsEmojiHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema, msg: IdSchema, emoji: IdSchema })['~standard'] },
  query: {
    '~standard': type({
      'user_id?': type('string | null').describe("Remove a specific user's reaction"),
      'remove_all?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Remove all reactions'),
      ),
    })['~standard'],
  },
})

export const deleteChannelsTargetMessagesMsgReactionsHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema, msg: IdSchema })['~standard'] },
})

export const getChannelsChannelIdWebhooksHandler = defineHandler({
  param: { '~standard': type({ channel_id: IdSchema })['~standard'] },
  response: { '~standard': type(WebhookSchema).array()['~standard'] },
})

export const postChannelsChannelIdWebhooksHandler = defineHandler({
  param: { '~standard': type({ channel_id: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': CreateWebhookBodySchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const postServersCreateHandler = defineHandler({
  json: { '~standard': DataCreateServerSchema['~standard'] },
  response: { '~standard': CreateServerLegacyResponseSchema['~standard'] },
})

export const getServersTargetHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  query: {
    '~standard': type({
      'include_channels?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Whether to include channels'),
      ),
    })['~standard'],
  },
  response: { '~standard': FetchServerResponseSchema['~standard'] },
})

export const deleteServersTargetHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  query: {
    '~standard': type({
      'leave_silently?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Whether to not send a leave message'),
      ),
    })['~standard'],
  },
})

export const patchServersTargetHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': DataEditServerSchema['~standard'] },
  response: { '~standard': ServerSchema['~standard'] },
})

export const putServersTargetAckHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
})

export const postServersServerChannelsHandler = defineHandler({
  param: { '~standard': type({ server: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': DataCreateServerChannelSchema['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const getServersTargetMembersHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  query: {
    '~standard': type({
      'exclude_offline?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Whether to exclude offline users'),
      ),
    })['~standard'],
  },
  response: { '~standard': AllMemberResponseSchema['~standard'] },
})

export const getServersServerIdMembersMemberIdHandler = defineHandler({
  param: { '~standard': type({ server_id: IdSchema, member_id: IdSchema })['~standard'] },
  query: {
    '~standard': type({
      'roles?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': MemberResponseSchema['~standard'] },
})

export const deleteServersServerIdMembersMemberIdHandler = defineHandler({
  param: { '~standard': type({ server_id: IdSchema, member_id: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
})

export const patchServersServerIdMembersMemberIdHandler = defineHandler({
  param: { '~standard': type({ server_id: IdSchema, member_id: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': DataMemberEditSchema['~standard'] },
  response: { '~standard': MemberSchema['~standard'] },
})

export const getServersTargetMembersExperimentalQueryHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  query: {
    '~standard': type({
      query: type('string').describe('String to search for'),
      experimental_api: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Discourage use of this API'),
    })['~standard'],
  },
  response: { '~standard': MemberQueryResponseSchema['~standard'] },
})

export const putServersServerBansTargetHandler = defineHandler({
  param: { '~standard': type({ server: IdSchema, target: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': DataBanCreateSchema['~standard'] },
  response: { '~standard': ServerBanSchema['~standard'] },
})

export const deleteServersServerBansTargetHandler = defineHandler({
  param: { '~standard': type({ server: IdSchema, target: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
})

export const getServersTargetBansHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': BanListResultSchema['~standard'] },
})

export const getServersTargetInvitesHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': type(InviteSchema).array()['~standard'] },
})

export const postServersTargetRolesHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': DataCreateRoleSchema['~standard'] },
  response: { '~standard': NewRoleResponseSchema['~standard'] },
})

export const getServersTargetRolesRoleIdHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema, role_id: 'string' })['~standard'] },
  response: { '~standard': RoleSchema['~standard'] },
})

export const deleteServersTargetRolesRoleIdHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema, role_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
})

export const patchServersTargetRolesRoleIdHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema, role_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': DataEditRoleSchema['~standard'] },
  response: { '~standard': RoleSchema['~standard'] },
})

export const putServersTargetPermissionsRoleIdHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema, role_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': DataSetServerRolePermissionSchema['~standard'] },
  response: { '~standard': ServerSchema['~standard'] },
})

export const putServersTargetPermissionsDefaultHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': DataPermissionsValueSchema['~standard'] },
  response: { '~standard': ServerSchema['~standard'] },
})

export const getServersTargetEmojisHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': type(EmojiSchema).array()['~standard'] },
})

export const patchServersTargetRolesRanksHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': DataEditRoleRanksSchema['~standard'] },
  response: { '~standard': ServerSchema['~standard'] },
})

export const getServersTargetAuditLogsHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  query: {
    '~standard': type({
      'user?': type(
        type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      )
        .or('null')
        .describe('Filter by who ran the action'),
      'target?': type(
        type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      )
        .or('null')
        .describe('Filter by who the action is targetting'),
      'type?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe('Filter by the action type'),
      ),
      'before?': type(
        type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      )
        .or('null')
        .describe('Entries before a certain entry id'),
      'after?': type(
        type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      )
        .or('null')
        .describe('Entries after a certain entry id'),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        )
          .or('null')
          .describe('Maximum number of entries to fetch'),
      ),
    })['~standard'],
  },
  response: { '~standard': AuditLogQueryResponseSchema['~standard'] },
})

export const getServersServerDiscoverHandler = defineHandler({
  param: { '~standard': type({ server: IdSchema })['~standard'] },
  response: { '~standard': DiscoverRequestSchema['~standard'] },
})

export const putServersServerDiscoverHandler = defineHandler({
  param: { '~standard': type({ server: IdSchema })['~standard'] },
})

export const deleteServersServerDiscoverHandler = defineHandler({
  param: { '~standard': type({ server: IdSchema })['~standard'] },
})

export const getInvitesTargetHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': InviteResponseSchema['~standard'] },
})

export const postInvitesTargetHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  response: { '~standard': InviteJoinResponseSchema['~standard'] },
})

export const deleteInvitesTargetHandler = defineHandler({
  param: { '~standard': type({ target: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
})

export const getCustomEmojiEmojiIdHandler = defineHandler({
  param: { '~standard': type({ emoji_id: IdSchema })['~standard'] },
  response: { '~standard': EmojiSchema['~standard'] },
})

export const putCustomEmojiEmojiIdHandler = defineHandler({
  param: { '~standard': type({ emoji_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': DataCreateEmojiSchema['~standard'] },
  response: { '~standard': EmojiSchema['~standard'] },
})

export const deleteCustomEmojiEmojiIdHandler = defineHandler({
  param: { '~standard': type({ emoji_id: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
})

export const patchCustomEmojiEmojiIdHandler = defineHandler({
  param: { '~standard': type({ emoji_id: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
  json: { '~standard': DataEditEmojiSchema['~standard'] },
  response: { '~standard': EmojiSchema['~standard'] },
})

export const postSafetyReportHandler = defineHandler({
  json: { '~standard': DataReportContentSchema['~standard'] },
})

export const postAuthAccountCreateHandler = defineHandler({
  json: { '~standard': DataCreateAccountSchema['~standard'] },
})

export const postAuthAccountReverifyHandler = defineHandler({
  json: { '~standard': DataResendVerificationSchema['~standard'] },
})

export const putAuthAccountDeleteHandler = defineHandler({
  json: { '~standard': DataAccountDeletionSchema['~standard'] },
})

export const postAuthAccountDeleteHandler = defineHandler({})

export const getAuthAccountIndexHandler = defineHandler({
  response: { '~standard': AccountInfoSchema['~standard'] },
})

export const postAuthAccountDisableHandler = defineHandler({})

export const patchAuthAccountChangePasswordHandler = defineHandler({
  json: { '~standard': DataChangePasswordSchema['~standard'] },
})

export const patchAuthAccountChangeEmailHandler = defineHandler({
  json: { '~standard': DataChangeEmailSchema['~standard'] },
})

export const postAuthAccountVerifyCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': ResponseVerifySchema['~standard'] },
})

export const postAuthAccountResetPasswordHandler = defineHandler({
  json: { '~standard': DataSendPasswordResetSchema['~standard'] },
})

export const patchAuthAccountResetPasswordHandler = defineHandler({
  json: { '~standard': DataPasswordResetSchema['~standard'] },
})

export const postAuthSessionLoginHandler = defineHandler({
  json: { '~standard': DataLoginSchema['~standard'] },
  response: { '~standard': ResponseLoginSchema['~standard'] },
})

export const postAuthSessionLogoutHandler = defineHandler({})

export const getAuthSessionAllHandler = defineHandler({
  response: { '~standard': type(SessionInfoSchema).array()['~standard'] },
})

export const deleteAuthSessionAllHandler = defineHandler({
  query: {
    '~standard': type({
      'revoke_self?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
    })['~standard'],
  },
})

export const deleteAuthSessionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchAuthSessionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': DataEditSessionSchema['~standard'] },
  response: { '~standard': SessionInfoSchema['~standard'] },
})

export const putAuthMfaTicketHandler = defineHandler({
  json: { '~standard': MFAResponseSchema['~standard'] },
  response: { '~standard': MFATicketSchema['~standard'] },
})

export const getAuthMfaIndexHandler = defineHandler({
  response: { '~standard': MultiFactorStatusSchema['~standard'] },
})

export const postAuthMfaRecoveryHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const patchAuthMfaRecoveryHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getAuthMfaMethodsHandler = defineHandler({
  response: { '~standard': type(MFAMethodSchema).array()['~standard'] },
})

export const putAuthMfaTotpHandler = defineHandler({
  json: { '~standard': MFAResponseSchema['~standard'] },
})

export const postAuthMfaTotpHandler = defineHandler({
  response: { '~standard': ResponseTotpSecretSchema['~standard'] },
})

export const deleteAuthMfaTotpHandler = defineHandler({})

export const getOnboardHelloHandler = defineHandler({
  response: { '~standard': DataHelloSchema['~standard'] },
})

export const postOnboardCompleteHandler = defineHandler({
  json: { '~standard': DataOnboardSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const postPolicyAcknowledgeHandler = defineHandler({})

export const postPushSubscribeHandler = defineHandler({
  json: { '~standard': WebPushSubscriptionSchema['~standard'] },
})

export const postPushUnsubscribeHandler = defineHandler({})

export const postSyncSettingsFetchHandler = defineHandler({
  json: { '~standard': OptionsFetchSettingsSchema['~standard'] },
  response: {
    '~standard': type({
      '[string]': type(
        type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      ).and(type('unknown[] == 2')),
    })['~standard'],
  },
})

export const postSyncSettingsSetHandler = defineHandler({
  query: {
    '~standard': type({
      'timestamp?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Timestamp of settings change.\n\nUsed to avoid feedback loops.'),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ '[string]': 'string' })['~standard'] },
})

export const getSyncUnreadsHandler = defineHandler({
  response: { '~standard': type(ChannelUnreadSchema).array()['~standard'] },
})

export const deleteWebhooksWebhookIdTokenMessageIdHandler = defineHandler({
  param: {
    '~standard': type({ webhook_id: IdSchema, token: 'string', message_id: IdSchema })['~standard'],
  },
})

export const patchWebhooksWebhookIdTokenMessageIdHandler = defineHandler({
  param: {
    '~standard': type({ webhook_id: IdSchema, token: 'string', message_id: IdSchema })['~standard'],
  },
  json: { '~standard': DataEditMessageSchema['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getWebhooksWebhookIdTokenHandler = defineHandler({
  param: { '~standard': type({ webhook_id: IdSchema, token: 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const postWebhooksWebhookIdTokenHandler = defineHandler({
  param: { '~standard': type({ webhook_id: IdSchema, token: 'string' })['~standard'] },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': DataMessageSendSchema['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const deleteWebhooksWebhookIdTokenHandler = defineHandler({
  param: { '~standard': type({ webhook_id: IdSchema, token: 'string' })['~standard'] },
})

export const patchWebhooksWebhookIdTokenHandler = defineHandler({
  param: { '~standard': type({ webhook_id: IdSchema, token: 'string' })['~standard'] },
  json: { '~standard': DataEditWebhookSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: IdSchema })['~standard'] },
  response: { '~standard': ResponseWebhookSchema['~standard'] },
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: IdSchema })['~standard'] },
  header: { '~standard': type({ 'x-audit-log-reason?': 'string' })['~standard'] },
})

export const patchWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: IdSchema })['~standard'] },
  json: { '~standard': DataEditWebhookSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const postWebhooksWebhookIdTokenGithubHandler = defineHandler({
  param: { '~standard': type({ webhook_id: IdSchema, token: 'string' })['~standard'] },
})
