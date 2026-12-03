import { t } from 'elysia'

export const AchievementResetResponseSchema = t.Object(
  {
    currentState: t.Optional(
      t.String({
        description:
          'The current state of the achievement. This is the same as the initial state of the achievement. Possible values are: - "`HIDDEN`"- Achievement is hidden. - "`REVEALED`" - Achievement is revealed. - "`UNLOCKED`" - Achievement is unlocked. ',
      }),
    ),
    definitionId: t.Optional(
      t.String({
        description: 'The ID of an achievement for which player state has been updated.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetResponse`.',
      }),
    ),
    updateOccurred: t.Optional(
      t.Boolean({ description: 'Flag to indicate if the requested update actually occurred.' }),
    ),
  },
  { description: 'An achievement reset response.' },
)

export const AchievementResetAllResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetAllResponse`.',
      }),
    ),
    results: t.Optional(
      t.Array(AchievementResetResponseSchema, { description: 'The achievement reset results.' }),
    ),
  },
  { description: 'Achievement reset all response.' },
)

export const AchievementResetMultipleForAllRequestSchema = t.Object({
  achievement_ids: t.Optional(
    t.Array(t.String(), { description: 'The IDs of achievements to reset.' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetMultipleForAllRequest`.',
    }),
  ),
})

export const EventsResetMultipleForAllRequestSchema = t.Object(
  {
    event_ids: t.Optional(t.Array(t.String(), { description: 'The IDs of events to reset.' })),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#eventsResetMultipleForAllRequest`.',
      }),
    ),
  },
  { description: 'Multiple events reset all request.' },
)

export const GamesPlayerLevelResourceSchema = t.Object(
  {
    level: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The level for the user.',
      }),
    ),
    maxExperiencePoints: t.Optional(
      t.String({ description: 'The maximum experience points for this level.' }),
    ),
    minExperiencePoints: t.Optional(
      t.String({ description: 'The minimum experience points for this level.' }),
    ),
  },
  { description: "1P/3P metadata about a user's level." },
)

export const GamesPlayerExperienceInfoResourceSchema = t.Object(
  {
    currentExperiencePoints: t.Optional(
      t.String({ description: 'The current number of experience points for the player.' }),
    ),
    currentLevel: t.Optional(GamesPlayerLevelResourceSchema),
    lastLevelUpTimestampMillis: t.Optional(
      t.String({
        description:
          'The timestamp when the player was leveled up, in millis since Unix epoch UTC.',
      }),
    ),
    nextLevel: t.Optional(GamesPlayerLevelResourceSchema),
  },
  { description: "1P/3P metadata about the player's experience." },
)

export const ProfileSettingsSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#profileSettings`.',
      }),
    ),
    profileVisible: t.Optional(t.Boolean()),
  },
  { description: 'Profile settings' },
)

export const PlayerSchema = t.Object(
  {
    avatarImageUrl: t.Optional(
      t.String({ description: 'The base URL for the image that represents the player.' }),
    ),
    bannerUrlLandscape: t.Optional(
      t.String({ description: 'The url to the landscape mode player banner image.' }),
    ),
    bannerUrlPortrait: t.Optional(
      t.String({ description: 'The url to the portrait mode player banner image.' }),
    ),
    displayName: t.Optional(t.String({ description: 'The name to display for the player.' })),
    experienceInfo: t.Optional(GamesPlayerExperienceInfoResourceSchema),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#player`.',
      }),
    ),
    name: t.Optional(
      t.Object(
        {
          familyName: t.Optional(
            t.String({
              description:
                'The family name of this player. In some places, this is known as the last name.',
            }),
          ),
          givenName: t.Optional(
            t.String({
              description:
                'The given name of this player. In some places, this is known as the first name.',
            }),
          ),
        },
        {
          description:
            "An object representation of the individual components of the player's name. For some players, these fields may not be present.",
        },
      ),
    ),
    originalPlayerId: t.Optional(
      t.String({
        description:
          'The player ID that was used for this player the first time they signed into the game in question. This is only populated for calls to player.get for the requesting player, only if the player ID has subsequently changed, and only to clients that support remapping player IDs.',
      }),
    ),
    playerId: t.Optional(t.String({ description: 'The ID of the player.' })),
    profileSettings: t.Optional(ProfileSettingsSchema),
    title: t.Optional(
      t.String({ description: "The player's title rewarded for their game activities." }),
    ),
  },
  { description: 'A Player resource.' },
)

export const HiddenPlayerSchema = t.Object(
  {
    hiddenTimeMillis: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time this player was hidden.', readOnly: true }),
    ),
    kind: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#hiddenPlayer`.',
        readOnly: true,
      }),
    ),
    player: t.ReadonlyOptional(PlayerSchema),
  },
  { description: 'The HiddenPlayer resource.' },
)

export const HiddenPlayerListSchema = t.Object(
  {
    items: t.Optional(t.Array(HiddenPlayerSchema, { description: 'The players.' })),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#hiddenPlayerList`.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The pagination token for the next page of results.' }),
    ),
  },
  { description: 'A list of hidden players.' },
)

export const PlayerScoreResetResponseSchema = t.Object(
  {
    definitionId: t.Optional(
      t.String({
        description: 'The ID of an leaderboard for which player state has been updated.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#playerScoreResetResponse`.',
      }),
    ),
    resetScoreTimeSpans: t.Optional(
      t.Array(t.String(), {
        description:
          'The time spans of the updated score. Possible values are: - "`ALL_TIME`" - The score is an all-time score. - "`WEEKLY`" - The score is a weekly score. - "`DAILY`" - The score is a daily score. ',
      }),
    ),
  },
  { description: 'A list of reset leaderboard entry resources.' },
)

export const PlayerScoreResetAllResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#playerScoreResetAllResponse`.',
      }),
    ),
    results: t.Optional(
      t.Array(PlayerScoreResetResponseSchema, { description: 'The leaderboard reset results.' }),
    ),
  },
  { description: 'A list of leaderboard reset resources.' },
)

export const ScoresResetMultipleForAllRequestSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#scoresResetMultipleForAllRequest`.',
    }),
  ),
  leaderboard_ids: t.Optional(
    t.Array(t.String(), { description: 'The IDs of leaderboards to reset.' }),
  ),
})
