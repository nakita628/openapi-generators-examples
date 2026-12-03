import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const postCallPhoneNumberAuthHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getCheckForUpdateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      is_testflight: Schema.optionalKey(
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
})

export const postCheckWaitlistStatusHandler = defineHandler({})

export const postCompletePhoneNumberAuthHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postCreateChannelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postFollowHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getGetActionableNotificationsHandler = defineHandler({})

export const getGetAllTopicsHandler = defineHandler({})

export const getGetChannelsHandler = defineHandler({})

export const postGetClubHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postGetClubsForTopicHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postGetCreateChannelTargetsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getGetEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      is_filtered: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page_size: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
})

export const postGetFollowingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getGetNotificationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_size: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
})

export const postGetOnlineFriendsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postGetProfileHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postGetReleaseNotesHandler = defineHandler({})

export const getGetSettingsHandler = defineHandler({})

export const postGetSuggestedClubInvitesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getGetSuggestedFollowsAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      in_onboarding: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page_size: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
})

export const postGetSuggestedFollowsFriendsOnlyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postGetSuggestedFollowsSimilarHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postGetSuggestedInvitesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postGetSuggestedSpeakersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postGetTopicHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getGetUsersForTopicHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      topic_id: Schema.optionalKey(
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
      page_size: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
})

export const getGetWelcomeChannelHandler = defineHandler({})

export const postInviteFromWaitlistHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postInviteToAppHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postJoinChannelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postLeaveChannelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postMeHandler = defineHandler({ json: Schema.toStandardSchemaV1(Schema.Struct({})) })

export const postRecordActionTrailsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postRefreshTokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postResendPhoneNumberAuthHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postSearchClubsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postSearchUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postStartPhoneNumberAuthHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postUpdateNotificationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postUpdateUsernameHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})
