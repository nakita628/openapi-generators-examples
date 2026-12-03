import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ActivationResponseSchema = Schema.Struct({
  end: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  info: Schema.optionalKey(Schema.String),
  learnersCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'number of learners in the offering, excluding facilitators and coaches',
    }),
  ),
  metadata: Schema.optionalKey(Schema.Struct({ rootContentId: Schema.optionalKey(Schema.String) })),
  name: Schema.optionalKey(Schema.String),
  start: Schema.optionalKey(Schema.String),
})

export type ActivationResponse = Schema.Schema.Type<typeof ActivationResponseSchema>

export const ActivityAttemptOpenResponseFeedbackSchema = Schema.Struct({
  facilitatorEmail: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
})

export type ActivityAttemptOpenResponseFeedback = Schema.Schema.Type<
  typeof ActivityAttemptOpenResponseFeedbackSchema
>

export const ActivityAttemptOpenResponseFilesSchema = Schema.Struct({
  filename: Schema.optionalKey(Schema.String),
  mimetype: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type ActivityAttemptOpenResponseFiles = Schema.Schema.Type<
  typeof ActivityAttemptOpenResponseFilesSchema
>

export const ActivityAttemptOpenResponseSchema = Schema.Struct({
  activityId: Schema.optionalKey(Schema.String),
  activityType: Schema.optionalKey(Schema.String),
  feedback: Schema.optionalKey(ActivityAttemptOpenResponseFeedbackSchema),
  learnerEmail: Schema.optionalKey(Schema.String),
  offeringId: Schema.optionalKey(Schema.String),
  responseText: Schema.optionalKey(Schema.String),
  uploadedFiles: Schema.optionalKey(ActivityAttemptOpenResponseFilesSchema),
})

export type ActivityAttemptOpenResponse = Schema.Schema.Type<
  typeof ActivityAttemptOpenResponseSchema
>

export const AssessmentSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  dueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  markNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  markType: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  openDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Assessment = Schema.Schema.Type<typeof AssessmentSchema>

export const AssessmentGroupRequiredSchema = Schema.Struct({
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type AssessmentGroupRequired = Schema.Schema.Type<typeof AssessmentGroupRequiredSchema>

export const AssessmentGroupResponseSchema = Schema.Struct({
  createdAt: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
})

export type AssessmentGroupResponse = Schema.Schema.Type<typeof AssessmentGroupResponseSchema>

export const DocumentSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  filename: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  mimetype: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  url: Schema.optionalKey(Schema.String),
})

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const ThemeResponseSchema = Schema.Struct({
  filter: Schema.optionalKey(Schema.String),
  numberOfQuestions: Schema.optionalKey(Schema.String),
})

export type ThemeResponse = Schema.Schema.Type<typeof ThemeResponseSchema>

export const UserMetadataSchema = Schema.StructWithRest(
  Schema.Struct({ tags: Schema.optionalKey(Schema.Array(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['tags'].includes(key))))

export type UserMetadata = Schema.Schema.Type<typeof UserMetadataSchema>

export const UserProfileRequestSchema = Schema.Struct({
  displayName: Schema.optionalKey(Schema.String),
})

export type UserProfileRequest = Schema.Schema.Type<typeof UserProfileRequestSchema>

export const UserSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    firstName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    lastName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    metadata: Schema.optionalKey(UserMetadataSchema),
    personId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    profile: Schema.optionalKey(UserProfileRequestSchema),
    sendInvite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['email', 'firstName', 'lastName', 'metadata', 'personId', 'profile', 'sendInvite'].includes(
        key,
      ),
    ),
  ),
)

export type User = Schema.Schema.Type<typeof UserSchema>

export const AssessmentPendingSubmissionSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
  dueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  durationMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  filename: Schema.optionalKey(Schema.String),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  id: Schema.optionalKey(Schema.String),
  markNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  markType: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  maxAttempts: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  offeringId: Schema.optionalKey(Schema.String),
  offeringName: Schema.optionalKey(Schema.String),
  openDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  pid: Schema.optionalKey(Schema.String),
  points: Schema.optionalKey(Schema.String),
  themes: Schema.optionalKey(Schema.Array(ThemeResponseSchema)),
  title: Schema.optionalKey(Schema.String),
  totalQuestions: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  totalThemes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  type: Schema.optionalKey(Schema.String),
  users: Schema.optionalKey(Schema.Array(UserSchema)),
})

export type AssessmentPendingSubmission = Schema.Schema.Type<
  typeof AssessmentPendingSubmissionSchema
>

export const AssessmentResponseSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
  dueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  durationMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  filename: Schema.optionalKey(Schema.String),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  id: Schema.optionalKey(Schema.String),
  markNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  markType: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  maxAttempts: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  openDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  pid: Schema.optionalKey(Schema.String),
  points: Schema.optionalKey(Schema.String),
  themes: Schema.optionalKey(Schema.Array(ThemeResponseSchema)),
  title: Schema.optionalKey(Schema.String),
  totalQuestions: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  totalThemes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  type: Schema.optionalKey(Schema.String),
})

export type AssessmentResponse = Schema.Schema.Type<typeof AssessmentResponseSchema>

export const AssignmentMarkResponseSchema = Schema.Struct({
  assessmentId: Schema.optionalKey(Schema.String),
  assessmentItemDetails: Schema.optionalKey(Schema.String),
  assessmentItemName: Schema.optionalKey(Schema.String),
  courseName: Schema.optionalKey(Schema.String),
  learnerEmail: Schema.optionalKey(Schema.String),
  learnerFirstName: Schema.optionalKey(Schema.String),
  learnerLastName: Schema.optionalKey(Schema.String),
  learnerPersonId: Schema.optionalKey(Schema.String),
  mark: Schema.optionalKey(Schema.String),
  markFeedback: Schema.optionalKey(Schema.String),
  markedBy: Schema.optionalKey(Schema.String),
  markedByEvaluator: Schema.optionalKey(Schema.Boolean),
  markedByFacilitator: Schema.optionalKey(Schema.Boolean),
  markedByMarker: Schema.optionalKey(Schema.Boolean),
  markedDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  submissionDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type AssignmentMarkResponse = Schema.Schema.Type<typeof AssignmentMarkResponseSchema>

export const MarkFeedbackSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  feedback: Schema.optionalKey(Schema.String),
  feedbackBy: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  mark: Schema.optionalKey(Schema.String),
  markerId: Schema.optionalKey(Schema.String),
})

export type MarkFeedback = Schema.Schema.Type<typeof MarkFeedbackSchema>

export const MarkSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  feedback: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  mark: Schema.optionalKey(Schema.String),
  markFeedback: Schema.optionalKey(Schema.Array(MarkFeedbackSchema)),
  markedBy: Schema.optionalKey(Schema.String),
  markerId: Schema.optionalKey(Schema.String),
})

export type Mark = Schema.Schema.Type<typeof MarkSchema>

export const AssignmentsSchema = Schema.Struct({
  files: Schema.optionalKey(Schema.Array(DocumentSchema)),
  marks: Schema.optionalKey(Schema.Array(MarkSchema)),
  status: Schema.optionalKey(Schema.String),
  submittedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Assignments = Schema.Schema.Type<typeof AssignmentsSchema>

export const AwardedResponseSchema = Schema.Struct({
  awarded: Schema.optionalKey(Schema.Boolean),
  badgeId: Schema.optionalKey(Schema.String),
  badgeUrl: Schema.optionalKey(Schema.String),
})

export type AwardedResponse = Schema.Schema.Type<typeof AwardedResponseSchema>

export const BadgeExpirySchema = Schema.Struct({
  expirationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expires: Schema.optionalKey(Schema.Boolean),
  expiryType: Schema.optionalKey(Schema.Literals(['date', 'timeframe'])),
  timeframeAmount: Schema.optionalKey(Schema.Number),
  timeframeUnit: Schema.optionalKey(Schema.Literals(['days', 'months', 'years'])),
})

export type BadgeExpiry = Schema.Schema.Type<typeof BadgeExpirySchema>

export const CriteriaSchema = Schema.Struct({
  hasCompletedCourse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  hasPassedMandatoryAssessedQuizzes: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ),
})

export type Criteria = Schema.Schema.Type<typeof CriteriaSchema>

export const OpenBadgeClassSchema = Schema.Struct({
  criteria: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ narrative: Schema.optionalKey(Schema.String) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['narrative'].includes(key))),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  image: Schema.optionalKey(Schema.String),
  issuer: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type OpenBadgeClass = Schema.Schema.Type<typeof OpenBadgeClassSchema>

export const BadgeSchema = Schema.Struct({
  badgeExpiry: Schema.optionalKey(BadgeExpirySchema),
  badgeUrl: Schema.optionalKey(Schema.String),
  criterias: Schema.optionalKey(CriteriaSchema),
  description: Schema.optionalKey(Schema.String),
  openBadge: Schema.optionalKey(OpenBadgeClassSchema),
  title: Schema.optionalKey(Schema.String),
})

export type Badge = Schema.Schema.Type<typeof BadgeSchema>

export const ChannelSchema = Schema.Struct({
  group: Schema.optionalKey(Schema.Struct({ autoAssign: Schema.optionalKey(Schema.Boolean) })),
  groupDiscussion: Schema.optionalKey(Schema.Boolean),
  isBroadcastOnly: Schema.optionalKey(Schema.Boolean),
  privateSupport: Schema.optionalKey(Schema.Boolean),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
})

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const ChannelRequiredSchema = Schema.Struct({
  isBroadcastOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type ChannelRequired = Schema.Schema.Type<typeof ChannelRequiredSchema>

export const ChannelResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  isBroadcastOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
})

export type ChannelResponse = Schema.Schema.Type<typeof ChannelResponseSchema>

export const ModeratorSchema = Schema.Struct({
  avatarUrl: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
})

export type Moderator = Schema.Schema.Type<typeof ModeratorSchema>

export const ModerationSchema = Schema.Struct({
  isMuted: Schema.optionalKey(Schema.Boolean),
  moderator: Schema.optionalKey(ModeratorSchema),
  reason: Schema.optionalKey(Schema.String),
})

export type Moderation = Schema.Schema.Type<typeof ModerationSchema>

export const CommentSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  email: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  isFacilitatorPost: Schema.optionalKey(Schema.Boolean),
  moderation: Schema.optionalKey(ModerationSchema),
  parentCommentId: Schema.optionalKey(Schema.String),
  postId: Schema.optionalKey(Schema.String),
})

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const LearningOutcomesSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
})

export type LearningOutcomes = Schema.Schema.Type<typeof LearningOutcomesSchema>

export const CourseMetaResponseSchema = Schema.Struct({
  coverImageUrl: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(
    Schema.Struct({
      category: Schema.optionalKey(Schema.String),
      learning_outcomes: Schema.optionalKey(Schema.Array(LearningOutcomesSchema)),
      level: Schema.optionalKey(Schema.String),
      rootContentId: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(Schema.Array(Schema.String)),
      topic: Schema.optionalKey(Schema.String),
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  tasksEnabled: Schema.optionalKey(Schema.Boolean),
})

export type CourseMetaResponse = Schema.Schema.Type<typeof CourseMetaResponseSchema>

export const CourseResponseSchema = Schema.Struct({
  coverImageUrl: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(
    Schema.Struct({ learning_outcomes: Schema.optionalKey(Schema.Array(LearningOutcomesSchema)) }),
  ),
  name: Schema.optionalKey(Schema.String),
})

export type CourseResponse = Schema.Schema.Type<typeof CourseResponseSchema>

export const DocumentResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  mimetype: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  url: Schema.optionalKey(Schema.String),
})

export type DocumentResponse = Schema.Schema.Type<typeof DocumentResponseSchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      details: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const InviteSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'if sendInvite in request is false' }),
  ),
})

export type Invite = Schema.Schema.Type<typeof InviteSchema>

export const LearnerOfferingDatesSchema = Schema.Struct({
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type LearnerOfferingDates = Schema.Schema.Type<typeof LearnerOfferingDatesSchema>

export const LearnerProgressResponseSchema = Schema.Struct({
  completion: Schema.optionalKey(Schema.String),
  courseId: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  lastLoggedInAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastName: Schema.optionalKey(Schema.String),
  personId: Schema.optionalKey(Schema.String),
})

export type LearnerProgressResponse = Schema.Schema.Type<typeof LearnerProgressResponseSchema>

export const OfferingProgressRowSchema = Schema.Struct({
  completion: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
})

export type OfferingProgressRow = Schema.Schema.Type<typeof OfferingProgressRowSchema>

export const LearnerResponseSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  offerings: Schema.optionalKey(Schema.Array(OfferingProgressRowSchema)),
  personId: Schema.optionalKey(Schema.String),
})

export type LearnerResponse = Schema.Schema.Type<typeof LearnerResponseSchema>

export const OfferingSchema = Schema.Struct({
  badge: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        badgeExpiry: Schema.optionalKey(BadgeExpirySchema),
        description: Schema.optionalKey(Schema.String),
        requiresApproval: Schema.optionalKey(Schema.Boolean),
        title: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['badgeExpiry', 'description', 'requiresApproval', 'title'].includes(key),
        ),
      ),
    ),
  ),
  contentId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The identifier for a specific version of a course' }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  earlyCloseOffDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  hasEarlyCloseOff: Schema.optionalKey(Schema.Boolean),
  identifier: Schema.optionalKey(Schema.String),
  isReadonly: Schema.optionalKey(Schema.Boolean),
  metadata: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        category: Schema.optionalKey(Schema.String),
        level: Schema.optionalKey(Schema.String),
        tags: Schema.optionalKey(Schema.Array(Schema.String)),
        topic: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['category', 'level', 'tags', 'topic'].includes(key)),
      ),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  overview: Schema.optionalKey(Schema.String),
  rootContentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Every time a course is republished it is assigned a new contentId. rootContentId is the first original contentId associated with a course.',
    }),
  ),
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  trailerVideoUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  useRelativeDates: Schema.optionalKey(Schema.Boolean),
})

export type Offering = Schema.Schema.Type<typeof OfferingSchema>

export const OfferingActivitiesResponseSchema = Schema.Struct({
  activityId: Schema.optionalKey(Schema.String),
  time: Schema.optionalKey(Schema.Number.annotate({ description: 'expected minutes to complete' })),
  title: Schema.optionalKey(Schema.String),
})

export type OfferingActivitiesResponse = Schema.Schema.Type<typeof OfferingActivitiesResponseSchema>

export const OfferingMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(Schema.String),
    level: Schema.optionalKey(Schema.String),
    rootContentId: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(Schema.Array(Schema.String)),
    topic: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['category', 'level', 'rootContentId', 'tags', 'topic'].includes(key),
    ),
  ),
)

export type OfferingMetadata = Schema.Schema.Type<typeof OfferingMetadataSchema>

export const OfferingMetadataResponseSchema = Schema.Struct({
  contentId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  coverImageUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  currency: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  earlyCloseOffDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  enrollmentLimit: Schema.optionalKey(Schema.Number),
  hasEarlyCloseOff: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String),
  identifier: Schema.optionalKey(Schema.String),
  isReadonly: Schema.optionalKey(Schema.Boolean),
  metadata: Schema.optionalKey(OfferingMetadataSchema),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  overview: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'content can contain html' }),
  ),
  price: Schema.optionalKey(Schema.Number),
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  tasksEnabled: Schema.optionalKey(Schema.Boolean),
  trailerVideoUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  useRelativeDates: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type OfferingMetadataResponse = Schema.Schema.Type<typeof OfferingMetadataResponseSchema>

export const OfferingRequiredSchema = Schema.Struct({
  badge: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        badgeExpiry: Schema.optionalKey(BadgeExpirySchema),
        description: Schema.optionalKey(Schema.String),
        requiresApproval: Schema.optionalKey(Schema.Boolean),
        title: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['badgeExpiry', 'description', 'requiresApproval', 'title'].includes(key),
        ),
      ),
    ),
  ),
  contentId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The identifier for a specific version of a course' }),
  ),
  createDefaultChannels: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  earlyCloseOffDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  hasEarlyCloseOff: Schema.optionalKey(Schema.Boolean),
  identifier: Schema.optionalKey(Schema.String),
  isReadonly: Schema.optionalKey(Schema.Boolean),
  metadata: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        category: Schema.optionalKey(Schema.String),
        level: Schema.optionalKey(Schema.String),
        tags: Schema.optionalKey(Schema.Array(Schema.String)),
        topic: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['category', 'level', 'tags', 'topic'].includes(key)),
      ),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  rootContentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Every time a course is republished it's assigned a new contentId. rootContentId is the first original contentId associated with a course.",
    }),
  ),
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  trailerVideoUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  useRelativeDates: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type OfferingRequired = Schema.Schema.Type<typeof OfferingRequiredSchema>

export const OfferingResponseSchema = Schema.Struct({
  contentId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  coverImageUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  currency: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  earlyCloseOffDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  enrollmentLimit: Schema.optionalKey(Schema.Number),
  hasEarlyCloseOff: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String),
  identifier: Schema.optionalKey(Schema.String),
  isReadonly: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  price: Schema.optionalKey(Schema.Number),
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  tasksEnabled: Schema.optionalKey(Schema.Boolean),
  trailerVideoUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
})

export type OfferingResponse = Schema.Schema.Type<typeof OfferingResponseSchema>

export const OfferingUserSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    firstName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    isFacilitator: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    isMarker: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    isReadonly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    lastName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    metadata: Schema.optionalKey(UserMetadataSchema),
    personId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    profile: Schema.optionalKey(UserProfileRequestSchema),
    sendInvite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    sendNotificationEmail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'email',
        'firstName',
        'isFacilitator',
        'isMarker',
        'isReadonly',
        'lastName',
        'metadata',
        'personId',
        'profile',
        'sendInvite',
        'sendNotificationEmail',
      ].includes(key),
    ),
  ),
)

export type OfferingUser = Schema.Schema.Type<typeof OfferingUserSchema>

export const OfferingUserAddResponseSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  firstName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  invite: Schema.optionalKey(InviteSchema),
  isFacilitator: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  isMarker: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  isReadonly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  lastName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  metadata: Schema.optionalKey(UserMetadataSchema),
  personId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  profile: Schema.optionalKey(UserProfileRequestSchema),
  sendInvite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  sendNotificationEmail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
})

export type OfferingUserAddResponse = Schema.Schema.Type<typeof OfferingUserAddResponseSchema>

export const UserProfileSchema = Schema.Struct({
  displayName: Schema.optionalKey(Schema.String),
  mobile: Schema.optionalKey(Schema.String),
})

export type UserProfile = Schema.Schema.Type<typeof UserProfileSchema>

export const OfferingUserResponseSchema = Schema.Struct({
  avatarUrl: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  evaluatedBy: Schema.optionalKey(Schema.Array(Schema.String)),
  evaluates: Schema.optionalKey(Schema.Array(Schema.String)),
  firstName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  isFacilitator: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  isMarker: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  isReadonly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  lastName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  markedBy: Schema.optionalKey(Schema.Array(Schema.String)),
  marks: Schema.optionalKey(Schema.Array(Schema.String)),
  personId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  profile: Schema.optionalKey(UserProfileSchema),
})

export type OfferingUserResponse = Schema.Schema.Type<typeof OfferingUserResponseSchema>

export const OrgRequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.String,
})

export type OrgRequest = Schema.Schema.Type<typeof OrgRequestSchema>

export const OrgResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type OrgResponse = Schema.Schema.Type<typeof OrgResponseSchema>

export const PortfolioActivationsSchema = Schema.Struct({
  contentId: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  info: Schema.optionalKey(Schema.String),
  learnersCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'number of learners in the offering, excluding facilitators and coaches',
    }),
  ),
  metadata: Schema.optionalKey(Schema.Struct({ rootContentId: Schema.optionalKey(Schema.String) })),
  name: Schema.optionalKey(Schema.String),
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type PortfolioActivations = Schema.Schema.Type<typeof PortfolioActivationsSchema>

export const PortfolioLicenseResponseSchema = Schema.Struct({
  licenses: Schema.optionalKey(Schema.Array(Schema.String)),
  owner: Schema.optionalKey(Schema.String),
})

export type PortfolioLicenseResponse = Schema.Schema.Type<typeof PortfolioLicenseResponseSchema>

export const PortfolioMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(Schema.String),
    level: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(Schema.Array(Schema.String)),
    topic: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['category', 'level', 'tags', 'topic'].includes(key)),
  ),
)

export type PortfolioMetadata = Schema.Schema.Type<typeof PortfolioMetadataSchema>

export const PulseMCQOptionSchema = Schema.Struct({
  option: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.Boolean),
})

export type PulseMCQOption = Schema.Schema.Type<typeof PulseMCQOptionSchema>

export const PulseSpatialOptionSchema = Schema.Struct({
  option: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
})

export type PulseSpatialOption = Schema.Schema.Type<typeof PulseSpatialOptionSchema>

export const PulseAnswerSchema = Schema.Struct({
  multiChoiceAnswer: Schema.optionalKey(Schema.Array(PulseMCQOptionSchema)),
  spatialAnswer: Schema.optionalKey(Schema.Array(PulseSpatialOptionSchema)),
  textAnswer: Schema.optionalKey(Schema.String),
})

export type PulseAnswer = Schema.Schema.Type<typeof PulseAnswerSchema>

export const PulseResponseSchema = Schema.Struct({
  learnerFirstName: Schema.optionalKey(Schema.String),
  learnerId: Schema.optionalKey(Schema.String),
  learnerLastName: Schema.optionalKey(Schema.String),
  pulseBaseId: Schema.optionalKey(Schema.String),
  pulseInstanceId: Schema.optionalKey(Schema.String),
  pulseQuestion: Schema.optionalKey(Schema.String),
  pulseRunDurationMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pulseRunStart: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  pulseType: Schema.optionalKey(Schema.String),
  response: Schema.optionalKey(PulseAnswerSchema),
  responseTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type PulseResponse = Schema.Schema.Type<typeof PulseResponseSchema>

export const QuizMarkResponseSchema = Schema.Struct({
  attempts: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  lastAttemptAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  learnerEmail: Schema.optionalKey(Schema.String),
  learnerFullname: Schema.optionalKey(Schema.String),
  learnerPersonId: Schema.optionalKey(Schema.String),
  mark: Schema.optionalKey(Schema.String),
  quizId: Schema.optionalKey(Schema.String),
  quizTitle: Schema.optionalKey(Schema.String),
})

export type QuizMarkResponse = Schema.Schema.Type<typeof QuizMarkResponseSchema>

export const RevokedResponseSchema = Schema.Struct({
  badgeId: Schema.optionalKey(Schema.String),
  badgeUrl: Schema.optionalKey(Schema.String),
  revocationReason: Schema.optionalKey(Schema.String),
  revoked: Schema.optionalKey(Schema.Boolean),
})

export type RevokedResponse = Schema.Schema.Type<typeof RevokedResponseSchema>

export const SocialNotesResponseSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  pageId: Schema.optionalKey(Schema.String),
  personId: Schema.optionalKey(Schema.String),
  'social-note-content': Schema.optionalKey(Schema.String),
  'social-note-paragraphId': Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
})

export type SocialNotesResponse = Schema.Schema.Type<typeof SocialNotesResponseSchema>

export const SubmissionMarkResponseSchema = Schema.Struct({
  assessmentId: Schema.optionalKey(Schema.String),
  assessmentItemDetails: Schema.optionalKey(Schema.String),
  assessmentItemName: Schema.optionalKey(Schema.String),
  courseName: Schema.optionalKey(Schema.String),
  files: Schema.optionalKey(Schema.Array(DocumentSchema)),
  html: Schema.optionalKey(Schema.String),
  learnerEmail: Schema.optionalKey(Schema.String),
  learnerFirstName: Schema.optionalKey(Schema.String),
  learnerLastName: Schema.optionalKey(Schema.String),
  learnerPersonId: Schema.optionalKey(Schema.String),
  marks: Schema.optionalKey(Schema.Array(MarkSchema)),
  status: Schema.optionalKey(Schema.String),
  submissionDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type SubmissionMarkResponse = Schema.Schema.Type<typeof SubmissionMarkResponseSchema>

export const SuspendedRequestSchema = Schema.Struct({
  suspended: Schema.optionalKey(Schema.Boolean),
})

export type SuspendedRequest = Schema.Schema.Type<typeof SuspendedRequestSchema>

export const TransferRequestSchema = Schema.Struct({
  fromOfferingId: Schema.optionalKey(Schema.String),
  sendInvite: Schema.optionalKey(Schema.Boolean),
  toOfferingId: Schema.optionalKey(Schema.String),
})

export type TransferRequest = Schema.Schema.Type<typeof TransferRequestSchema>

export const UnitReactionsFeedbackSchema = Schema.Struct({
  'thumbs-down': Schema.optionalKey(Schema.Number),
  'thumbs-up': Schema.optionalKey(Schema.Number),
})

export type UnitReactionsFeedback = Schema.Schema.Type<typeof UnitReactionsFeedbackSchema>

export const UnitReactionsAnalyticsResponseSchema = Schema.Struct({
  feedback: Schema.optionalKey(UnitReactionsFeedbackSchema),
  pageId: Schema.optionalKey(Schema.Boolean),
})

export type UnitReactionsAnalyticsResponse = Schema.Schema.Type<
  typeof UnitReactionsAnalyticsResponseSchema
>

export const UserBadgeSchema = Schema.Struct({
  awardedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  badgeExpiry: Schema.optionalKey(
    Schema.Struct({
      expirationDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      expires: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  badgeUrl: Schema.optionalKey(Schema.String),
  criterias: Schema.optionalKey(CriteriaSchema),
  description: Schema.optionalKey(Schema.String),
  offeringId: Schema.optionalKey(Schema.String),
  openBadge: Schema.optionalKey(OpenBadgeClassSchema),
  title: Schema.optionalKey(Schema.String),
})

export type UserBadge = Schema.Schema.Type<typeof UserBadgeSchema>

export const UserPermissionSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  isBuilder: Schema.optionalKey(Schema.Boolean),
  isReviewer: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
})

export type UserPermission = Schema.Schema.Type<typeof UserPermissionSchema>

export const UserResponseSchema = Schema.Struct({
  avatarUrl: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  firstAccessAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  firstName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  invite: Schema.optionalKey(InviteSchema),
  lastAccessAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  metadata: Schema.optionalKey(UserMetadataSchema),
  personId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  profile: Schema.optionalKey(UserProfileSchema),
})

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const HttpPostSchema = Schema.Struct({
  attachments: Schema.optionalKey(Schema.Array(DocumentResponseSchema)),
  content: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  email: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  isFacilitatorPost: Schema.optionalKey(Schema.Boolean),
  moderation: Schema.optionalKey(ModerationSchema),
  title: Schema.optionalKey(Schema.String),
})

export type HttpPost = Schema.Schema.Type<typeof HttpPostSchema>

export const AssessmentIdParamsSchema = Schema.String
export const BadgeIdParamsSchema = Schema.String
export const ChannelIdParamsSchema = Schema.String
export const EvaluatorEmailParamsSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
)
export const ExternalCourseIdParamsSchema = Schema.String
export const GroupIdParamsSchema = Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{24}$/))
export const OfferingIdParamsSchema = Schema.String
export const PermissionNameParamsSchema = Schema.Literals(['builder', 'manager'])
export const RootContentIdParamsSchema = Schema.String
export const SectionIdParamsSchema = Schema.String
export const SubmissionIdParamsSchema = Schema.String
export const TaskIdParamsSchema = Schema.String
export const UserEmailParamsSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
)

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const AccessDeniedErrorResponse = {
  content: {
    'application/json': {
      example: {
        details: 'You are not allowed to access this resource',
        name: 'AccessDeniedError',
      },
      schema: ErrorSchema,
    },
  },
  description: 'You are not allowed to access this resource.',
}
export const InvalidContentErrorResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'You need to specify content_id or rootContentId.',
}
export const NotAuthorizedErrorResponse = {
  content: {
    'application/json': {
      example: { details: 'No authorization token was found.', name: 'NotAuthorizedError' },
      schema: ErrorSchema,
    },
  },
  description: 'No authorization token was found.',
}
export const NotImplementedErrorResponse = {
  content: {
    'application/json': {
      example: { details: 'The endpoint is not implemented.', name: 'NotImplementedError' },
      schema: ErrorSchema,
    },
  },
  description: 'Endpoint Not Implemented',
}
export const ObjectNotFoundErrorResponse = {
  content: {
    'application/json': {
      example: { details: 'The content badcontentId was not found.', name: 'ObjectNotFoundError' },
      schema: ErrorSchema,
    },
  },
  description: 'Not Found',
}
export const RouteNotFoundErrorResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Invalid path.',
}
export const ServerErrorResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: "We're sorry, but something went wrong.",
}
export const TooManyRequestsErrorResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Request rate is too large.',
}

export const ApiValidationErrorExample = {
  summary: 'API validation error',
  value: { details: 'invalid $filter parameter.', name: 'ApiValidationError' },
}
export const AssessmentNotSubmittedErrorExample = {
  summary: 'the specified user has not submitted an assessment',
  value: {
    details: 'The user alex.doe@test.te has not submitted assessment as1.',
    name: 'AssessmentNotSubmittedError',
  },
}
export const ContentDoNotMatchErrorExample = {
  summary:
    'The specified content needs to be the same in order to perform the requested operation.',
  value: {
    details: 'contentId needs to be the same in order to perform the requested operation.',
    name: 'ContentDoNotMatchError',
  },
}
export const IncompatibleParametersErrorExample = {
  summary: 'Two properties in the request contains incompatible values with each other',
  value: { details: 'A cannot be B when C is D', name: 'IncompatibleParametersError' },
}
export const InvalidChannelPropertiesErrorExample = {
  summary:
    'A channel can only have one of these properties set as true: groupDiscussion, isBroadcastOnly or privateSupport',
  value: {
    details:
      'A channel can only have one of these properties set as true: groupDiscussion, isBroadcastOnly or privateSupport',
    name: 'InvalidChannelPropertiesError',
  },
}
export const InvalidContentErrorExample = {
  summary: 'You need to specify content_id or rootContentId.',
  value: {
    details: 'You need to specify content_id or rootContentId.',
    name: 'InvalidContentError',
  },
}
export const InvalidGroupChannelErrorExample = {
  summary: 'Specified channel is not a group discussion channel.',
  value: {
    details: 'Channel channel1 is not a group discussion channel.',
    name: 'InvalidGroupChannelError',
  },
}
export const InvalidObjectIdErrorExample = {
  summary: 'The user has been suspended.',
  value: {
    details: "The specified task id has an invalid value '1111'.",
    name: 'InvalidObjectIdError',
  },
}
export const InvalidParameterErrorExample = {
  summary: 'the specified source object already exists in the target object',
  value: {
    details:
      "The specified parameter file.mimetype (image mimetype) has an invalid value \\'text/plain\\'.",
    name: 'InvalidParameterError',
  },
}
export const InvalidSourceAndTargetErrorExample = {
  summary: 'Source and target offerings cannot be the same.',
  value: {
    details: 'Source and target offerings cannot be the same.',
    name: 'InvalidSourceAndTargetError',
  },
}
export const MissingInfoErrorExample = {
  summary: 'Specified info is missing.',
  value: { details: "The field 'Offering Badge' is missing or invalid.", name: 'MissingInfoError' },
}
export const MultipleObjectsErrorExample = {
  summary: 'The specified object has multiple properties of which should have only one',
  value: {
    details: 'There are multiple permission with value true (isBuilder | isReviewer).',
    name: 'ObjectIsNotError',
  },
}
export const ObjectAlreadyIsErrorExample = {
  summary: 'The specified object already has a property',
  value: {
    details: 'The user john.doe@test.te is already a manager.',
    name: 'ObjectAlreadyIsError',
  },
}
export const ObjectExistsErrorExample = {
  summary: 'the specified source object already exists in the target object',
  value: {
    details: 'The badge already exists in the offering OFFERING ID.',
    name: 'ObjectExistsError',
  },
}
export const ObjectInvalidPropertyErrorExample = {
  summary: 'the specified source object already exists in the target object',
  value: {
    details: 'The A property B is invalid. Expected value: C',
    name: 'ObjectInvalidPropertyError',
  },
}
export const ObjectIsNotErrorExample = {
  summary: 'the specified object is not of the specified type',
  value: { details: 'The user john.doe@test.te is not a builder.', name: 'ObjectIsNotError' },
}
export const ObjectNotFoundErrorExample = {
  summary: 'a referenced object is not found',
  value: { details: 'The content badcontentId was not found.', name: 'ObjectNotFoundError' },
}
export const OfferingIncompatibleDatesErrorExample = {
  summary: 'The specified offering has relative dates enabled. Absolute task dates can not be set.',
  value: {
    details:
      'The specified offering has relative dates enabled. Absolute task dates can not be set.',
    name: 'OfferingIncompatibleDatesError',
  },
}
export const SchemaAdditionalPropertiesErrorExample = {
  summary: 'The request body should not have extra properties',
  value: { details: 'should NOT have additional properties', name: 'SchemaValidationError' },
}
export const SchemaAllowedValuesErrorExample = {
  summary: 'should be equal to one of the allowed values',
  value: {
    details: '[PARAMETER_NAME] PARAMETER_VALUE should be equal to one of the allowed values a, b',
    name: 'SchemaValidationError',
  },
}
export const SchemaEmailErrorExample = {
  summary: 'Parameter should be a valid e-mail',
  value: {
    details: 'PARAMETER_NAME PARAMETER_VALUE should match format "email".',
    name: 'SchemaValidationError',
  },
}
export const SchemaFormatErrorExample = {
  summary: 'should match specific format',
  value: {
    details: 'PARAMETER_NAME PARAMETER_VALUE should match format "example"',
    name: 'SchemaValidationError',
  },
}
export const SchemaMediaErrorExample = {
  summary: 'unsupported media type in the content-type header',
  value: { details: 'unsupported media type application/json', name: 'SchemaValidationError' },
}
export const SchemaMinLengthErrorExample = {
  summary: 'should be longer than the minimum required',
  value: {
    details: '[PARAMETER_NAME] PARAMETER_VALUE should NOT be shorter than 3 characters',
    name: 'SchemaValidationError',
  },
}
export const SchemaQueryErrorExample = {
  summary: 'Unknown query parameter',
  value: {
    details: "[PARAMETER_NAME] PARAMETER_VALUE Unknown query parameter 'example'",
    name: 'SchemaValidationError',
  },
}
export const SchemaRequiredErrorExample = {
  summary: 'should have a specific required property',
  value: { details: "should have required property 'example'", name: 'SchemaValidationError' },
}
export const SchemaTypeErrorExample = {
  summary: 'should be of a specific type',
  value: {
    details: '[PARAMETER_NAME] PARAMETER_VALUE should be string',
    name: 'SchemaValidationError',
  },
}
export const TextPatternErrorExample = {
  summary: 'Text pattern must be a minimum of n characters in length.',
  value: {
    details: 'Text pattern must be a minimum of 3 characters in length.',
    name: 'TextPatternError',
  },
}
export const UserDoesNotHaveBadgeErrorExample = {
  summary: 'The specified user does not have a badge in the specified offering',
  value: {
    details: 'The user A has not been awarded a badge in the offering B.',
    name: 'UserDoesNotHaveBadgeError',
  },
}
export const UserNotInChannelErrorExample = {
  summary: 'Specified user is not in the channel.',
  value: {
    details: 'The user john.doe@test.te is not a learner in the channel -MEF8kFyURUr6_CZ4IXD.',
    name: 'UserNotInChannelError',
  },
}
export const UserNotInOfferingErrorExample = {
  summary: 'Specified user is not in the offering.',
  value: {
    details: 'The user john.doe@test.te is not a learner in the offering -MEF8kFyURUr6_CZ4IXD.',
    name: 'UserNotInOfferingError',
  },
}
export const UserSuspendedErrorExample = {
  summary: 'The user has been suspended.',
  value: { details: 'The user (john.doe@test.te) has been suspended.', name: 'UserSuspendedError' },
}
export const ValidationAllowTasksErrorExample = {
  summary: 'The specified parameter offeringId does not have tasks enabled',
  value: {
    details:
      "The specified parameter offeringId has an invalid value 'The specified parameter offeringId does not have tasks enabled'.",
    name: 'ValidationError',
  },
}
export const ValidationErrorExample = {
  summary: 'The specified parameter dueDate has an invalid value',
  value: {
    details:
      'The specified parameter dueDate has an invalid value "Thu Apr 16 2020 19:15:00 GMT-0300 is before the openDate".',
    name: 'ValidationError',
  },
}
export const ValidationTaskNotInOfferingErrorExample = {
  summary: 'The specified parameter taskId is not in the offering',
  value: {
    details:
      "The specified parameter taskId has an invalid value 'The specified parameter taskId is not in the offering'.",
    name: 'ValidationError',
  },
}

export const getHandler = defineHandler({ response: Schema.toStandardSchemaV1(Schema.Struct({})) })

export const getCourseMappingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const getCourseMappingsExternalcourseExternalCourseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ externalCourseId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getCourseMappingsOfferingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putCourseMappingsOfferingIdExternalCourseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ offeringId: Schema.String, externalCourseId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const deleteCourseMappingsOfferingIdExternalCourseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ offeringId: Schema.String, externalCourseId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getCoursesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CourseResponseSchema)),
})

export const getCoursesContentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String })),
  response: Schema.toStandardSchemaV1(CourseMetaResponseSchema),
})

export const getCoursesContentIdActivationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String })),
  response: Schema.toStandardSchemaV1(ActivationResponseSchema),
})

export const putCoursesContentIdMetadataCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ category: Schema.optionalKey(Schema.String) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['category'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(CourseMetaResponseSchema),
})

export const putCoursesContentIdMetadataLevelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ level: Schema.optionalKey(Schema.String) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['level'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(CourseMetaResponseSchema),
})

export const putCoursesContentIdMetadataTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ tags: Schema.optionalKey(Schema.Array(Schema.String)) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['tags'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(CourseMetaResponseSchema),
})

export const putCoursesContentIdMetadataTopicHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ topic: Schema.optionalKey(Schema.String) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['topic'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(CourseMetaResponseSchema),
})

export const getCoursesContentIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String })),
  response: Schema.toStandardSchemaV1(UserPermissionSchema),
})

export const postCoursesRootContentIdPermissionsUserEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ rootContentId: Schema.String, userEmail: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      isBuilder: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
      isReviewer: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ contentId: Schema.optionalKey(Schema.String) }),
  ),
})

export const getOfferingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(OfferingMetadataResponseSchema)),
})

export const postOfferingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OfferingRequiredSchema),
  response: Schema.toStandardSchemaV1(OfferingMetadataResponseSchema),
})

export const getOfferingsCurrentHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(OfferingMetadataResponseSchema)),
})

export const getOfferingsFutureHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(OfferingMetadataResponseSchema)),
})

export const getOfferingsInfoTextPatternHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ textPattern: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(PortfolioActivationsSchema)),
})

export const getOfferingsPastHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(OfferingMetadataResponseSchema)),
})

export const getOfferingsSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      $top: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      $orderby: Schema.optionalKey(Schema.String),
      $filter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PortfolioActivationsSchema)),
})

export const getOfferingsOfferingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  response: Schema.toStandardSchemaV1(OfferingMetadataResponseSchema),
})

export const patchOfferingsOfferingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  json: Schema.toStandardSchemaV1(OfferingSchema),
  response: Schema.toStandardSchemaV1(OfferingMetadataResponseSchema),
})

export const getOfferingsOfferingIdActivitiesOpenresponseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(OfferingActivitiesResponseSchema)),
})

export const getOfferingsOfferingIdAnalyticsActivitiesResponsesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ActivityAttemptOpenResponseSchema)),
})

export const getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CommentSchema)),
})

export const getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(HttpPostSchema)),
})

export const getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CommentSchema)),
})

export const getOfferingsOfferingIdAnalyticsLearnersProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(LearnerProgressResponseSchema)),
})

export const getOfferingsOfferingIdAnalyticsMarksAssignmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AssignmentMarkResponseSchema)),
})

export const getOfferingsOfferingIdAnalyticsMarksQuizzesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(QuizMarkResponseSchema)),
})

export const getOfferingsOfferingIdAnalyticsPulsesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getOfferingsOfferingIdAnalyticsPulsesResponsesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pulseType: Schema.optionalKey(
        Schema.Literals([
          'submit_text',
          'MCQ',
          'spatial_triangular',
          'spatial_planar',
          'spatial_linear',
        ]),
      ),
      responseTime: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PulseResponseSchema)),
})

export const getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ offeringId: Schema.String, pulseId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PulseResponseSchema)),
})

export const getOfferingsOfferingIdAnalyticsSocialNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(SocialNotesResponseSchema)),
})

export const getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AssignmentMarkResponseSchema)),
})

export const getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ offeringId: Schema.String, assessmentId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(SubmissionMarkResponseSchema)),
  })

export const getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        offeringId: Schema.String,
        userEmail: Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ),
        assessmentId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(SubmissionMarkResponseSchema)),
  })

export const getOfferingsOfferingIdAnalyticsUnitReactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(UnitReactionsAnalyticsResponseSchema)),
})

export const getOfferingsOfferingIdAssessmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AssessmentResponseSchema)),
})

export const patchOfferingsOfferingIdAssessmentsAssessmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ offeringId: Schema.String, assessmentId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AssessmentSchema),
  response: Schema.toStandardSchemaV1(AssessmentResponseSchema),
})

export const deleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        offeringId: Schema.String,
        assessmentId: Schema.String,
        documentId: Schema.String,
      }),
    ),
  })

export const patchOfferingsOfferingIdAssessmentsAssessmentIdUserEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      offeringId: Schema.String,
      assessmentId: Schema.String,
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        dueDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['dueDate'].includes(key))),
    ),
  ),
})

export const getOfferingsOfferingIdBadgesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  response: Schema.toStandardSchemaV1(BadgeSchema),
})

export const getOfferingsOfferingIdChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ChannelResponseSchema)),
})

export const postOfferingsOfferingIdChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  json: Schema.toStandardSchemaV1(ChannelRequiredSchema),
  response: Schema.toStandardSchemaV1(ChannelResponseSchema),
})

export const patchOfferingsOfferingIdChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelResponseSchema),
})

export const getOfferingsOfferingIdChannelsChannelIdLearnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ChannelResponseSchema),
})

export const postOfferingsOfferingIdChannelsChannelIdLearnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ email: Schema.optionalKey(Schema.String) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['email'].includes(key))),
    ),
  ),
})

export const deleteOfferingsOfferingIdChannelsChannelIdLearnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ email: Schema.optionalKey(Schema.String) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['email'].includes(key))),
    ),
  ),
})

export const getOfferingsOfferingIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AssessmentGroupResponseSchema)),
})

export const postOfferingsOfferingIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  json: Schema.toStandardSchemaV1(AssessmentGroupRequiredSchema),
  response: Schema.toStandardSchemaV1(AssessmentGroupResponseSchema),
})

export const getOfferingsOfferingIdGroupsGroupIdLearnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      offeringId: Schema.String,
      groupId: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{24}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserResponseSchema)),
})

export const postOfferingsOfferingIdGroupsGroupIdLearnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      offeringId: Schema.String,
      groupId: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{24}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})

export const deleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      offeringId: Schema.String,
      groupId: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{24}$/)),
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
})

export const getOfferingsOfferingIdLearnersPendingSubmissionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ days: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(AssessmentPendingSubmissionSchema)),
})

export const putOfferingsOfferingIdMetadataCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ category: Schema.optionalKey(Schema.String) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['category'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(OfferingMetadataResponseSchema),
})

export const putOfferingsOfferingIdMetadataLevelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ level: Schema.optionalKey(Schema.String) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['level'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(OfferingMetadataResponseSchema),
})

export const putOfferingsOfferingIdMetadataTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ tags: Schema.optionalKey(Schema.Array(Schema.String)) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['tags'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(OfferingMetadataResponseSchema),
})

export const putOfferingsOfferingIdMetadataTopicHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ topic: Schema.optionalKey(Schema.String) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['topic'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(OfferingMetadataResponseSchema),
})

export const getOfferingsOfferingIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      facilitators: Schema.Literals(['true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('true')),
      ),
      learners: Schema.Literals(['true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('true')),
      ),
      markers: Schema.Literals(['true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('true')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OfferingUserResponseSchema)),
})

export const postOfferingsOfferingIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(OfferingUserSchema)),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Array(OfferingUserAddResponseSchema),
      Schema.Array(Schema.Union([OfferingUserAddResponseSchema, ErrorSchema])),
    ]),
  ),
})

export const getOfferingsOfferingIdUsersMarkerEmailMarksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ offeringId: Schema.String, markerEmail: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OfferingUserSchema)),
})

export const postOfferingsOfferingIdUsersMarkerEmailMarksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ offeringId: Schema.String, markerEmail: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  response: Schema.toStandardSchemaV1(Schema.Array(OfferingUserSchema)),
})

export const deleteOfferingsOfferingIdUsersMarkerEmailMarksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ offeringId: Schema.String, markerEmail: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  response: Schema.toStandardSchemaV1(Schema.Array(OfferingUserSchema)),
})

export const deleteOfferingsOfferingIdUsersUserEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      offeringId: Schema.String,
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
})

export const deleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      offeringId: Schema.String,
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
      assessmentId: Schema.String,
    }),
  ),
})

export const postOfferingsOfferingIdUsersUserEmailBadgesAwardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      offeringId: Schema.String,
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AwardedResponseSchema),
})

export const getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      offeringId: Schema.String,
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AssignmentsSchema)),
})

export const getOrgHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OrgResponseSchema),
})

export const postUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})

export const getUsersAllProgressHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      $top: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      $orderby: Schema.optionalKey(Schema.String),
      $filter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({ progress: Schema.optionalKey(Schema.Array(LearnerResponseSchema)) }),
      ),
      top: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export const getUsersUserEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})

export const patchUsersUserEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})

export const getUsersUserEmailBadgesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserBadgeSchema)),
})

export const postUsersUserEmailInviteEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
})

export const getUsersUserEmailOfferingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OfferingMetadataResponseSchema)),
})

export const postUsersUserEmailOfferingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  response: Schema.toStandardSchemaV1(Schema.Array(OfferingMetadataResponseSchema)),
})

export const getUsersUserEmailOfferingsOfferingIdProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
      offeringId: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      completion: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      firstName: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.String),
      lastName: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postUsersUserEmailPermissionsPermissionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
      permissionName: Schema.Literals(['builder', 'manager']),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})

export const getUsersUserEmailProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LearnerResponseSchema),
})

export const putUsersUserEmailSuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SuspendedRequestSchema),
})

export const patchUsersUserEmailTransferHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TransferRequestSchema),
})
