import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AlertSettingsSchema,
  DeleteRangeInfoSchema,
  ScheduleInfoSchema,
  TeamProfileSchema,
  UserInvitationInfoSchema,
  UserMembershipSchema,
  UsersInvitationSchema,
} from '../components'

export const teamsHandler = new Hono()
  .get('/teams', (c) => { throw new Error('Not implemented') })
  .get(
    '/teams/:teamId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/alertReports',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/alertReports/:fileName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String, fileName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/alertSettings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/alertSettings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AlertSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/dutyReports',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/dutyReports/:fileName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String, fileName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/dutysummary',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lastTwoDuties: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/eventSources',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/memberships',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/memberships',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UsersInvitationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/memberships/resendInviteMail',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserInvitationInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:teamId/memberships/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String, userId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ requesterUserId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserMembershipSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:teamId/memberships/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String, userId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ requesterUserId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:teamId/profile',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TeamProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/schedules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserId: Schema.optionalKey(Schema.String),
          MinDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Limit: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/schedules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ScheduleInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/schedules/deleteRange',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DeleteRangeInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/schedules/multiple',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          overrideExisting: Schema.optionalKey(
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(ScheduleInfoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:teamId/schedules/:dutyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String, dutyId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/schedules/:scheduleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, scheduleId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/setupProgress',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
