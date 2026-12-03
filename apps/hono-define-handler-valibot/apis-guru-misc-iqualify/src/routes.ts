import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActivationResponseSchema = v.partial(
  v.object({
    end: v.string(),
    id: v.string(),
    info: v.string(),
    learnersCount: v.pipe(
      v.string(),
      v.description('number of learners in the offering, excluding facilitators and coaches'),
    ),
    metadata: v.partial(v.object({ rootContentId: v.string() })),
    name: v.string(),
    start: v.string(),
  }),
)

export type ActivationResponse = v.InferOutput<typeof ActivationResponseSchema>

export const ActivityAttemptOpenResponseFeedbackSchema = v.partial(
  v.object({ facilitatorEmail: v.string(), text: v.string() }),
)

export type ActivityAttemptOpenResponseFeedback = v.InferOutput<
  typeof ActivityAttemptOpenResponseFeedbackSchema
>

export const ActivityAttemptOpenResponseFilesSchema = v.partial(
  v.object({ filename: v.string(), mimetype: v.string(), size: v.string(), url: v.string() }),
)

export type ActivityAttemptOpenResponseFiles = v.InferOutput<
  typeof ActivityAttemptOpenResponseFilesSchema
>

export const ActivityAttemptOpenResponseSchema = v.partial(
  v.object({
    activityId: v.string(),
    activityType: v.string(),
    feedback: ActivityAttemptOpenResponseFeedbackSchema,
    learnerEmail: v.string(),
    offeringId: v.string(),
    responseText: v.string(),
    uploadedFiles: ActivityAttemptOpenResponseFilesSchema,
  }),
)

export type ActivityAttemptOpenResponse = v.InferOutput<typeof ActivityAttemptOpenResponseSchema>

export const AssessmentSchema = v.partial(
  v.object({
    content: v.string(),
    dueDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    markNumber: v.pipe(v.string(), v.minCodePoints(1)),
    markType: v.pipe(v.string(), v.minCodePoints(1)),
    openDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type Assessment = v.InferOutput<typeof AssessmentSchema>

export const AssessmentGroupRequiredSchema = v.object({
  title: v.pipe(v.string(), v.minCodePoints(1)),
})

export type AssessmentGroupRequired = v.InferOutput<typeof AssessmentGroupRequiredSchema>

export const AssessmentGroupResponseSchema = v.partial(
  v.object({
    createdAt: v.string(),
    id: v.string(),
    title: v.pipe(v.string(), v.minCodePoints(1)),
  }),
)

export type AssessmentGroupResponse = v.InferOutput<typeof AssessmentGroupResponseSchema>

export const DocumentSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    filename: v.string(),
    id: v.string(),
    mimetype: v.string(),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    url: v.string(),
  }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const ThemeResponseSchema = v.partial(
  v.object({ filter: v.string(), numberOfQuestions: v.string() }),
)

export type ThemeResponse = v.InferOutput<typeof ThemeResponseSchema>

export const UserMetadataSchema = v.partial(v.strictObject({ tags: v.array(v.string()) }))

export type UserMetadata = v.InferOutput<typeof UserMetadataSchema>

export const UserProfileRequestSchema = v.partial(v.object({ displayName: v.string() }))

export type UserProfileRequest = v.InferOutput<typeof UserProfileRequestSchema>

export const UserSchema = v.strictObject({
  email: v.optional(v.pipe(v.string(), v.email(), v.minCodePoints(1))),
  firstName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  lastName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  metadata: v.optional(UserMetadataSchema),
  personId: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  profile: v.optional(UserProfileRequestSchema),
  sendInvite: v.optional(v.boolean(), true),
})

export type User = v.InferOutput<typeof UserSchema>

export const AssessmentPendingSubmissionSchema = v.object({
  content: v.optional(v.string()),
  documents: v.optional(v.array(DocumentSchema)),
  dueDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  durationMinutes: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  filename: v.optional(v.string()),
  hidden: v.optional(v.boolean(), false),
  id: v.optional(v.string()),
  markNumber: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  markType: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  maxAttempts: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  offeringId: v.optional(v.string()),
  offeringName: v.optional(v.string()),
  openDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  pid: v.optional(v.string()),
  points: v.optional(v.string()),
  themes: v.optional(v.array(ThemeResponseSchema)),
  title: v.optional(v.string()),
  totalQuestions: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  totalThemes: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  type: v.optional(v.string()),
  users: v.optional(v.array(UserSchema)),
})

export type AssessmentPendingSubmission = v.InferOutput<typeof AssessmentPendingSubmissionSchema>

export const AssessmentResponseSchema = v.object({
  content: v.optional(v.string()),
  documents: v.optional(v.array(DocumentSchema)),
  dueDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  durationMinutes: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  filename: v.optional(v.string()),
  hidden: v.optional(v.boolean(), false),
  id: v.optional(v.string()),
  markNumber: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  markType: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  maxAttempts: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  openDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  pid: v.optional(v.string()),
  points: v.optional(v.string()),
  themes: v.optional(v.array(ThemeResponseSchema)),
  title: v.optional(v.string()),
  totalQuestions: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  totalThemes: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  type: v.optional(v.string()),
})

export type AssessmentResponse = v.InferOutput<typeof AssessmentResponseSchema>

export const AssignmentMarkResponseSchema = v.partial(
  v.object({
    assessmentId: v.string(),
    assessmentItemDetails: v.string(),
    assessmentItemName: v.string(),
    courseName: v.string(),
    learnerEmail: v.string(),
    learnerFirstName: v.string(),
    learnerLastName: v.string(),
    learnerPersonId: v.string(),
    mark: v.string(),
    markFeedback: v.string(),
    markedBy: v.string(),
    markedByEvaluator: v.boolean(),
    markedByFacilitator: v.boolean(),
    markedByMarker: v.boolean(),
    markedDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    submissionDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type AssignmentMarkResponse = v.InferOutput<typeof AssignmentMarkResponseSchema>

export const MarkFeedbackSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    feedback: v.string(),
    feedbackBy: v.string(),
    id: v.string(),
    mark: v.string(),
    markerId: v.string(),
  }),
)

export type MarkFeedback = v.InferOutput<typeof MarkFeedbackSchema>

export const MarkSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    feedback: v.string(),
    id: v.string(),
    mark: v.string(),
    markFeedback: v.array(MarkFeedbackSchema),
    markedBy: v.string(),
    markerId: v.string(),
  }),
)

export type Mark = v.InferOutput<typeof MarkSchema>

export const AssignmentsSchema = v.partial(
  v.object({
    files: v.array(DocumentSchema),
    marks: v.array(MarkSchema),
    status: v.string(),
    submittedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type Assignments = v.InferOutput<typeof AssignmentsSchema>

export const AwardedResponseSchema = v.partial(
  v.object({ awarded: v.boolean(), badgeId: v.string(), badgeUrl: v.string() }),
)

export type AwardedResponse = v.InferOutput<typeof AwardedResponseSchema>

export const BadgeExpirySchema = v.partial(
  v.object({
    expirationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    expires: v.boolean(),
    expiryType: v.picklist(['date', 'timeframe']),
    timeframeAmount: v.number(),
    timeframeUnit: v.picklist(['days', 'months', 'years']),
  }),
)

export type BadgeExpiry = v.InferOutput<typeof BadgeExpirySchema>

export const CriteriaSchema = v.object({
  hasCompletedCourse: v.optional(v.boolean(), true),
  hasPassedMandatoryAssessedQuizzes: v.optional(v.boolean(), true),
})

export type Criteria = v.InferOutput<typeof CriteriaSchema>

export const OpenBadgeClassSchema = v.partial(
  v.object({
    criteria: v.partial(v.strictObject({ narrative: v.string() })),
    description: v.string(),
    id: v.string(),
    image: v.string(),
    issuer: v.string(),
    name: v.string(),
    type: v.string(),
  }),
)

export type OpenBadgeClass = v.InferOutput<typeof OpenBadgeClassSchema>

export const BadgeSchema = v.partial(
  v.object({
    badgeExpiry: BadgeExpirySchema,
    badgeUrl: v.string(),
    criterias: CriteriaSchema,
    description: v.string(),
    openBadge: OpenBadgeClassSchema,
    title: v.string(),
  }),
)

export type Badge = v.InferOutput<typeof BadgeSchema>

export const ChannelSchema = v.partial(
  v.object({
    group: v.partial(v.object({ autoAssign: v.boolean() })),
    groupDiscussion: v.boolean(),
    isBroadcastOnly: v.boolean(),
    privateSupport: v.boolean(),
    title: v.pipe(v.string(), v.minCodePoints(1)),
  }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const ChannelRequiredSchema = v.object({
  isBroadcastOnly: v.optional(v.boolean(), false),
  title: v.pipe(v.string(), v.minCodePoints(1)),
})

export type ChannelRequired = v.InferOutput<typeof ChannelRequiredSchema>

export const ChannelResponseSchema = v.object({
  id: v.optional(v.string()),
  isBroadcastOnly: v.optional(v.boolean(), false),
  title: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
})

export type ChannelResponse = v.InferOutput<typeof ChannelResponseSchema>

export const ModeratorSchema = v.partial(
  v.object({ avatarUrl: v.string(), firstName: v.string(), id: v.string(), lastName: v.string() }),
)

export type Moderator = v.InferOutput<typeof ModeratorSchema>

export const ModerationSchema = v.partial(
  v.object({ isMuted: v.boolean(), moderator: ModeratorSchema, reason: v.string() }),
)

export type Moderation = v.InferOutput<typeof ModerationSchema>

export const CommentSchema = v.partial(
  v.object({
    content: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    email: v.string(),
    id: v.string(),
    isFacilitatorPost: v.boolean(),
    moderation: ModerationSchema,
    parentCommentId: v.string(),
    postId: v.string(),
  }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const LearningOutcomesSchema = v.partial(
  v.object({ description: v.string(), id: v.string() }),
)

export type LearningOutcomes = v.InferOutput<typeof LearningOutcomesSchema>

export const CourseMetaResponseSchema = v.partial(
  v.object({
    coverImageUrl: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.string(),
    metadata: v.partial(
      v.object({
        category: v.string(),
        learning_outcomes: v.array(LearningOutcomesSchema),
        level: v.string(),
        rootContentId: v.string(),
        tags: v.array(v.string()),
        topic: v.string(),
      }),
    ),
    name: v.string(),
    tasksEnabled: v.boolean(),
  }),
)

export type CourseMetaResponse = v.InferOutput<typeof CourseMetaResponseSchema>

export const CourseResponseSchema = v.partial(
  v.object({
    coverImageUrl: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.string(),
    metadata: v.partial(v.object({ learning_outcomes: v.array(LearningOutcomesSchema) })),
    name: v.string(),
  }),
)

export type CourseResponse = v.InferOutput<typeof CourseResponseSchema>

export const DocumentResponseSchema = v.partial(
  v.object({
    id: v.string(),
    mimetype: v.string(),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    url: v.string(),
  }),
)

export type DocumentResponse = v.InferOutput<typeof DocumentResponseSchema>

export const ErrorSchema = v.partial(
  v.object({ error: v.partial(v.object({ details: v.string(), name: v.string() })) }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const InviteSchema = v.partial(
  v.object({ url: v.pipe(v.string(), v.description('if sendInvite in request is false')) }),
)

export type Invite = v.InferOutput<typeof InviteSchema>

export const LearnerOfferingDatesSchema = v.partial(
  v.object({
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type LearnerOfferingDates = v.InferOutput<typeof LearnerOfferingDatesSchema>

export const LearnerProgressResponseSchema = v.partial(
  v.object({
    completion: v.string(),
    courseId: v.string(),
    email: v.string(),
    firstName: v.string(),
    lastLoggedInAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastName: v.string(),
    personId: v.string(),
  }),
)

export type LearnerProgressResponse = v.InferOutput<typeof LearnerProgressResponseSchema>

export const OfferingProgressRowSchema = v.partial(
  v.object({ completion: v.string(), id: v.string() }),
)

export type OfferingProgressRow = v.InferOutput<typeof OfferingProgressRowSchema>

export const LearnerResponseSchema = v.partial(
  v.object({
    email: v.string(),
    firstName: v.string(),
    id: v.string(),
    lastName: v.string(),
    offerings: v.array(OfferingProgressRowSchema),
    personId: v.string(),
  }),
)

export type LearnerResponse = v.InferOutput<typeof LearnerResponseSchema>

export const OfferingSchema = v.partial(
  v.object({
    badge: v.partial(
      v.strictObject({
        badgeExpiry: BadgeExpirySchema,
        description: v.string(),
        requiresApproval: v.boolean(),
        title: v.string(),
      }),
    ),
    contentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The identifier for a specific version of a course'),
    ),
    description: v.pipe(v.string(), v.minCodePoints(1)),
    earlyCloseOffDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    hasEarlyCloseOff: v.boolean(),
    identifier: v.string(),
    isReadonly: v.boolean(),
    metadata: v.partial(
      v.strictObject({
        category: v.string(),
        level: v.string(),
        tags: v.array(v.string()),
        topic: v.string(),
      }),
    ),
    name: v.pipe(v.string(), v.minCodePoints(1)),
    overview: v.string(),
    rootContentId: v.pipe(
      v.string(),
      v.description(
        'Every time a course is republished it is assigned a new contentId. rootContentId is the first original contentId associated with a course.',
      ),
    ),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    trailerVideoUrl: v.pipe(v.string(), v.minCodePoints(1)),
    useRelativeDates: v.boolean(),
  }),
)

export type Offering = v.InferOutput<typeof OfferingSchema>

export const OfferingActivitiesResponseSchema = v.partial(
  v.object({
    activityId: v.string(),
    time: v.pipe(v.number(), v.description('expected minutes to complete')),
    title: v.string(),
  }),
)

export type OfferingActivitiesResponse = v.InferOutput<typeof OfferingActivitiesResponseSchema>

export const OfferingMetadataSchema = v.partial(
  v.strictObject({
    category: v.string(),
    level: v.string(),
    rootContentId: v.string(),
    tags: v.array(v.string()),
    topic: v.string(),
  }),
)

export type OfferingMetadata = v.InferOutput<typeof OfferingMetadataSchema>

export const OfferingMetadataResponseSchema = v.object({
  contentId: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  coverImageUrl: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  currency: v.optional(v.string()),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  earlyCloseOffDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  end: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  enrollmentLimit: v.optional(v.number()),
  hasEarlyCloseOff: v.optional(v.boolean()),
  id: v.optional(v.string()),
  identifier: v.optional(v.string()),
  isReadonly: v.optional(v.boolean()),
  metadata: v.optional(OfferingMetadataSchema),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  overview: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('content can contain html')),
  ),
  price: v.optional(v.number()),
  start: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  tasksEnabled: v.optional(v.boolean()),
  trailerVideoUrl: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  useRelativeDates: v.optional(v.boolean(), false),
})

export type OfferingMetadataResponse = v.InferOutput<typeof OfferingMetadataResponseSchema>

export const OfferingRequiredSchema = v.object({
  badge: v.optional(
    v.partial(
      v.strictObject({
        badgeExpiry: BadgeExpirySchema,
        description: v.string(),
        requiresApproval: v.boolean(),
        title: v.string(),
      }),
    ),
  ),
  contentId: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The identifier for a specific version of a course'),
    ),
  ),
  createDefaultChannels: v.optional(v.boolean(), false),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  earlyCloseOffDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  end: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  hasEarlyCloseOff: v.optional(v.boolean()),
  identifier: v.optional(v.string()),
  isReadonly: v.optional(v.boolean()),
  metadata: v.optional(
    v.partial(
      v.strictObject({
        category: v.string(),
        level: v.string(),
        tags: v.array(v.string()),
        topic: v.string(),
      }),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  rootContentId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Every time a course is republished it's assigned a new contentId. rootContentId is the first original contentId associated with a course.",
      ),
    ),
  ),
  start: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  trailerVideoUrl: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  useRelativeDates: v.optional(v.boolean(), false),
})

export type OfferingRequired = v.InferOutput<typeof OfferingRequiredSchema>

export const OfferingResponseSchema = v.partial(
  v.object({
    contentId: v.pipe(v.string(), v.minCodePoints(1)),
    coverImageUrl: v.pipe(v.string(), v.minCodePoints(1)),
    currency: v.string(),
    description: v.pipe(v.string(), v.minCodePoints(1)),
    earlyCloseOffDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    enrollmentLimit: v.number(),
    hasEarlyCloseOff: v.boolean(),
    id: v.string(),
    identifier: v.string(),
    isReadonly: v.boolean(),
    name: v.pipe(v.string(), v.minCodePoints(1)),
    price: v.number(),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    tasksEnabled: v.boolean(),
    trailerVideoUrl: v.pipe(v.string(), v.minCodePoints(1)),
  }),
)

export type OfferingResponse = v.InferOutput<typeof OfferingResponseSchema>

export const OfferingUserSchema = v.strictObject({
  email: v.pipe(v.string(), v.minCodePoints(1)),
  firstName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  isFacilitator: v.optional(v.boolean(), false),
  isMarker: v.optional(v.boolean(), false),
  isReadonly: v.optional(v.boolean(), false),
  lastName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  metadata: v.optional(UserMetadataSchema),
  personId: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  profile: v.optional(UserProfileRequestSchema),
  sendInvite: v.optional(v.boolean(), true),
  sendNotificationEmail: v.optional(v.boolean(), true),
})

export type OfferingUser = v.InferOutput<typeof OfferingUserSchema>

export const OfferingUserAddResponseSchema = v.object({
  email: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  firstName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  invite: v.optional(InviteSchema),
  isFacilitator: v.optional(v.boolean(), false),
  isMarker: v.optional(v.boolean(), false),
  isReadonly: v.optional(v.boolean(), false),
  lastName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  metadata: v.optional(UserMetadataSchema),
  personId: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  profile: v.optional(UserProfileRequestSchema),
  sendInvite: v.optional(v.boolean(), true),
  sendNotificationEmail: v.optional(v.boolean(), true),
})

export type OfferingUserAddResponse = v.InferOutput<typeof OfferingUserAddResponseSchema>

export const UserProfileSchema = v.partial(
  v.object({ displayName: v.string(), mobile: v.string() }),
)

export type UserProfile = v.InferOutput<typeof UserProfileSchema>

export const OfferingUserResponseSchema = v.object({
  avatarUrl: v.optional(v.string()),
  email: v.optional(v.pipe(v.string(), v.email(), v.minCodePoints(1))),
  evaluatedBy: v.optional(v.array(v.string())),
  evaluates: v.optional(v.array(v.string())),
  firstName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  id: v.optional(v.string()),
  isFacilitator: v.optional(v.boolean(), false),
  isMarker: v.optional(v.boolean(), false),
  isReadonly: v.optional(v.boolean(), false),
  lastName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  markedBy: v.optional(v.array(v.string())),
  marks: v.optional(v.array(v.string())),
  personId: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  profile: v.optional(UserProfileSchema),
})

export type OfferingUserResponse = v.InferOutput<typeof OfferingUserResponseSchema>

export const OrgRequestSchema = v.object({ id: v.optional(v.string()), name: v.string() })

export type OrgRequest = v.InferOutput<typeof OrgRequestSchema>

export const OrgResponseSchema = v.partial(v.object({ id: v.string(), name: v.string() }))

export type OrgResponse = v.InferOutput<typeof OrgResponseSchema>

export const PortfolioActivationsSchema = v.partial(
  v.object({
    contentId: v.string(),
    end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.string(),
    info: v.string(),
    learnersCount: v.pipe(
      v.number(),
      v.description('number of learners in the offering, excluding facilitators and coaches'),
    ),
    metadata: v.partial(v.object({ rootContentId: v.string() })),
    name: v.string(),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type PortfolioActivations = v.InferOutput<typeof PortfolioActivationsSchema>

export const PortfolioLicenseResponseSchema = v.partial(
  v.object({ licenses: v.array(v.string()), owner: v.string() }),
)

export type PortfolioLicenseResponse = v.InferOutput<typeof PortfolioLicenseResponseSchema>

export const PortfolioMetadataSchema = v.partial(
  v.strictObject({
    category: v.string(),
    level: v.string(),
    tags: v.array(v.string()),
    topic: v.string(),
  }),
)

export type PortfolioMetadata = v.InferOutput<typeof PortfolioMetadataSchema>

export const PulseMCQOptionSchema = v.partial(v.object({ option: v.string(), value: v.boolean() }))

export type PulseMCQOption = v.InferOutput<typeof PulseMCQOptionSchema>

export const PulseSpatialOptionSchema = v.partial(
  v.object({
    option: v.string(),
    value: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type PulseSpatialOption = v.InferOutput<typeof PulseSpatialOptionSchema>

export const PulseAnswerSchema = v.partial(
  v.object({
    multiChoiceAnswer: v.array(PulseMCQOptionSchema),
    spatialAnswer: v.array(PulseSpatialOptionSchema),
    textAnswer: v.string(),
  }),
)

export type PulseAnswer = v.InferOutput<typeof PulseAnswerSchema>

export const PulseResponseSchema = v.partial(
  v.object({
    learnerFirstName: v.string(),
    learnerId: v.string(),
    learnerLastName: v.string(),
    pulseBaseId: v.string(),
    pulseInstanceId: v.string(),
    pulseQuestion: v.string(),
    pulseRunDurationMinutes: v.pipe(v.number(), v.integer()),
    pulseRunStart: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    pulseType: v.string(),
    response: PulseAnswerSchema,
    responseTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type PulseResponse = v.InferOutput<typeof PulseResponseSchema>

export const QuizMarkResponseSchema = v.partial(
  v.object({
    attempts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastAttemptAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    learnerEmail: v.string(),
    learnerFullname: v.string(),
    learnerPersonId: v.string(),
    mark: v.string(),
    quizId: v.string(),
    quizTitle: v.string(),
  }),
)

export type QuizMarkResponse = v.InferOutput<typeof QuizMarkResponseSchema>

export const RevokedResponseSchema = v.partial(
  v.object({
    badgeId: v.string(),
    badgeUrl: v.string(),
    revocationReason: v.string(),
    revoked: v.boolean(),
  }),
)

export type RevokedResponse = v.InferOutput<typeof RevokedResponseSchema>

export const SocialNotesResponseSchema = v.partial(
  v.object({
    email: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    pageId: v.string(),
    personId: v.string(),
    'social-note-content': v.string(),
    'social-note-paragraphId': v.string(),
    userId: v.string(),
  }),
)

export type SocialNotesResponse = v.InferOutput<typeof SocialNotesResponseSchema>

export const SubmissionMarkResponseSchema = v.partial(
  v.object({
    assessmentId: v.string(),
    assessmentItemDetails: v.string(),
    assessmentItemName: v.string(),
    courseName: v.string(),
    files: v.array(DocumentSchema),
    html: v.string(),
    learnerEmail: v.string(),
    learnerFirstName: v.string(),
    learnerLastName: v.string(),
    learnerPersonId: v.string(),
    marks: v.array(MarkSchema),
    status: v.string(),
    submissionDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type SubmissionMarkResponse = v.InferOutput<typeof SubmissionMarkResponseSchema>

export const SuspendedRequestSchema = v.partial(v.object({ suspended: v.boolean() }))

export type SuspendedRequest = v.InferOutput<typeof SuspendedRequestSchema>

export const TransferRequestSchema = v.partial(
  v.object({ fromOfferingId: v.string(), sendInvite: v.boolean(), toOfferingId: v.string() }),
)

export type TransferRequest = v.InferOutput<typeof TransferRequestSchema>

export const UnitReactionsFeedbackSchema = v.partial(
  v.object({ 'thumbs-down': v.number(), 'thumbs-up': v.number() }),
)

export type UnitReactionsFeedback = v.InferOutput<typeof UnitReactionsFeedbackSchema>

export const UnitReactionsAnalyticsResponseSchema = v.partial(
  v.object({ feedback: UnitReactionsFeedbackSchema, pageId: v.boolean() }),
)

export type UnitReactionsAnalyticsResponse = v.InferOutput<
  typeof UnitReactionsAnalyticsResponseSchema
>

export const UserBadgeSchema = v.partial(
  v.object({
    awardedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    badgeExpiry: v.partial(
      v.object({
        expirationDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        expires: v.boolean(),
      }),
    ),
    badgeUrl: v.string(),
    criterias: CriteriaSchema,
    description: v.string(),
    offeringId: v.string(),
    openBadge: OpenBadgeClassSchema,
    title: v.string(),
  }),
)

export type UserBadge = v.InferOutput<typeof UserBadgeSchema>

export const UserPermissionSchema = v.partial(
  v.object({
    email: v.string(),
    isBuilder: v.boolean(),
    isReviewer: v.boolean(),
    name: v.string(),
  }),
)

export type UserPermission = v.InferOutput<typeof UserPermissionSchema>

export const UserResponseSchema = v.partial(
  v.object({
    avatarUrl: v.string(),
    email: v.pipe(v.string(), v.email(), v.minCodePoints(1)),
    firstAccessAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    firstName: v.pipe(v.string(), v.minCodePoints(1)),
    id: v.string(),
    invite: InviteSchema,
    lastAccessAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastName: v.pipe(v.string(), v.minCodePoints(1)),
    metadata: UserMetadataSchema,
    personId: v.pipe(v.string(), v.minCodePoints(1)),
    profile: UserProfileSchema,
  }),
)

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const HttpPostSchema = v.partial(
  v.object({
    attachments: v.array(DocumentResponseSchema),
    content: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    email: v.string(),
    id: v.string(),
    isFacilitatorPost: v.boolean(),
    moderation: ModerationSchema,
    title: v.string(),
  }),
)

export type HttpPost = v.InferOutput<typeof HttpPostSchema>

export const AssessmentIdParamsSchema = v.string()
export const BadgeIdParamsSchema = v.string()
export const ChannelIdParamsSchema = v.string()
export const EvaluatorEmailParamsSchema = v.pipe(v.string(), v.email())
export const ExternalCourseIdParamsSchema = v.string()
export const GroupIdParamsSchema = v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/))
export const OfferingIdParamsSchema = v.string()
export const PermissionNameParamsSchema = v.picklist(['builder', 'manager'])
export const RootContentIdParamsSchema = v.string()
export const SectionIdParamsSchema = v.string()
export const SubmissionIdParamsSchema = v.string()
export const TaskIdParamsSchema = v.string()
export const UserEmailParamsSchema = v.pipe(v.string(), v.email())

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

export const getHandler = defineHandler({ response: v.object({}) })

export const getCourseMappingsHandler = defineHandler({
  response: v.record(v.string(), v.string()),
})

export const getCourseMappingsExternalcourseExternalCourseIdHandler = defineHandler({
  param: v.object({ externalCourseId: v.string() }),
  response: v.array(v.string()),
})

export const getCourseMappingsOfferingIdHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  response: v.array(v.string()),
})

export const putCourseMappingsOfferingIdExternalCourseIdHandler = defineHandler({
  param: v.object({ offeringId: v.string(), externalCourseId: v.string() }),
  response: v.array(v.string()),
})

export const deleteCourseMappingsOfferingIdExternalCourseIdHandler = defineHandler({
  param: v.object({ offeringId: v.string(), externalCourseId: v.string() }),
  response: v.array(v.string()),
})

export const getCoursesHandler = defineHandler({ response: v.array(CourseResponseSchema) })

export const getCoursesContentIdHandler = defineHandler({
  param: v.object({ contentId: v.string() }),
  response: CourseMetaResponseSchema,
})

export const getCoursesContentIdActivationsHandler = defineHandler({
  param: v.object({ contentId: v.string() }),
  response: ActivationResponseSchema,
})

export const putCoursesContentIdMetadataCategoryHandler = defineHandler({
  param: v.object({ contentId: v.string() }),
  json: v.partial(v.strictObject({ category: v.string() })),
  response: CourseMetaResponseSchema,
})

export const putCoursesContentIdMetadataLevelHandler = defineHandler({
  param: v.object({ contentId: v.string() }),
  json: v.partial(v.strictObject({ level: v.string() })),
  response: CourseMetaResponseSchema,
})

export const putCoursesContentIdMetadataTagsHandler = defineHandler({
  param: v.object({ contentId: v.string() }),
  json: v.partial(v.strictObject({ tags: v.array(v.string()) })),
  response: CourseMetaResponseSchema,
})

export const putCoursesContentIdMetadataTopicHandler = defineHandler({
  param: v.object({ contentId: v.string() }),
  json: v.partial(v.strictObject({ topic: v.string() })),
  response: CourseMetaResponseSchema,
})

export const getCoursesContentIdPermissionsHandler = defineHandler({
  param: v.object({ contentId: v.string() }),
  response: UserPermissionSchema,
})

export const postCoursesRootContentIdPermissionsUserEmailHandler = defineHandler({
  param: v.object({ rootContentId: v.string(), userEmail: v.string() }),
  json: v.object({
    isBuilder: v.optional(v.boolean(), true),
    isReviewer: v.optional(v.boolean(), false),
  }),
  response: v.partial(v.object({ contentId: v.string() })),
})

export const getOfferingsHandler = defineHandler({
  response: v.array(OfferingMetadataResponseSchema),
})

export const postOfferingsHandler = defineHandler({
  json: OfferingRequiredSchema,
  response: OfferingMetadataResponseSchema,
})

export const getOfferingsCurrentHandler = defineHandler({
  response: v.array(OfferingMetadataResponseSchema),
})

export const getOfferingsFutureHandler = defineHandler({
  response: v.array(OfferingMetadataResponseSchema),
})

export const getOfferingsInfoTextPatternHandler = defineHandler({
  param: v.object({ textPattern: v.string() }),
  response: v.array(PortfolioActivationsSchema),
})

export const getOfferingsPastHandler = defineHandler({
  response: v.array(OfferingMetadataResponseSchema),
})

export const getOfferingsSummaryHandler = defineHandler({
  query: v.object({
    $top: v.optional(v.string(), '50'),
    $orderby: v.optional(v.string()),
    $filter: v.optional(v.string()),
  }),
  response: v.array(PortfolioActivationsSchema),
})

export const getOfferingsOfferingIdHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  response: OfferingMetadataResponseSchema,
})

export const patchOfferingsOfferingIdHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  json: OfferingSchema,
  response: OfferingMetadataResponseSchema,
})

export const getOfferingsOfferingIdActivitiesOpenresponseHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  response: v.array(OfferingActivitiesResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsActivitiesResponsesHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  response: v.array(ActivityAttemptOpenResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsHandler = defineHandler({
  param: v.object({ offeringId: v.string(), channelId: v.string() }),
  response: v.array(CommentSchema),
})

export const getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsHandler = defineHandler({
  param: v.object({ offeringId: v.string(), channelId: v.string() }),
  response: v.array(HttpPostSchema),
})

export const getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesHandler = defineHandler({
  param: v.object({ offeringId: v.string(), channelId: v.string() }),
  response: v.array(CommentSchema),
})

export const getOfferingsOfferingIdAnalyticsLearnersProgressHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  response: v.array(LearnerProgressResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsMarksAssignmentsHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  response: v.array(AssignmentMarkResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsMarksQuizzesHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  response: v.array(QuizMarkResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsPulsesHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  response: v.array(v.string()),
})

export const getOfferingsOfferingIdAnalyticsPulsesResponsesHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  query: v.partial(
    v.object({
      pulseType: v.picklist([
        'submit_text',
        'MCQ',
        'spatial_triangular',
        'spatial_planar',
        'spatial_linear',
      ]),
      responseTime: v.union([
        v.pipe(v.string(), v.minCodePoints(1)),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    }),
  ),
  response: v.array(PulseResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesHandler = defineHandler({
  param: v.object({ offeringId: v.string(), pulseId: v.string() }),
  response: v.array(PulseResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsSocialNotesHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  response: v.array(SocialNotesResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  response: v.array(AssignmentMarkResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdHandler =
  defineHandler({
    param: v.object({ offeringId: v.string(), assessmentId: v.string() }),
    response: v.array(SubmissionMarkResponseSchema),
  })

export const getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdHandler =
  defineHandler({
    param: v.object({
      offeringId: v.string(),
      userEmail: v.pipe(v.string(), v.email()),
      assessmentId: v.string(),
    }),
    response: v.array(SubmissionMarkResponseSchema),
  })

export const getOfferingsOfferingIdAnalyticsUnitReactionsHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  response: v.array(UnitReactionsAnalyticsResponseSchema),
})

export const getOfferingsOfferingIdAssessmentsHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  response: v.array(AssessmentResponseSchema),
})

export const patchOfferingsOfferingIdAssessmentsAssessmentIdHandler = defineHandler({
  param: v.object({ offeringId: v.string(), assessmentId: v.string() }),
  json: AssessmentSchema,
  response: AssessmentResponseSchema,
})

export const deleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentIdHandler =
  defineHandler({
    param: v.object({ offeringId: v.string(), assessmentId: v.string(), documentId: v.string() }),
  })

export const patchOfferingsOfferingIdAssessmentsAssessmentIdUserEmailHandler = defineHandler({
  param: v.object({
    offeringId: v.string(),
    assessmentId: v.string(),
    userEmail: v.pipe(v.string(), v.email()),
  }),
  json: v.partial(
    v.strictObject({
      dueDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
})

export const getOfferingsOfferingIdBadgesHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  response: BadgeSchema,
})

export const getOfferingsOfferingIdChannelsHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  response: v.array(ChannelResponseSchema),
})

export const postOfferingsOfferingIdChannelsHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  json: ChannelRequiredSchema,
  response: ChannelResponseSchema,
})

export const patchOfferingsOfferingIdChannelsChannelIdHandler = defineHandler({
  param: v.object({ offeringId: v.string(), channelId: v.string() }),
  json: ChannelSchema,
  response: ChannelResponseSchema,
})

export const getOfferingsOfferingIdChannelsChannelIdLearnersHandler = defineHandler({
  param: v.object({ offeringId: v.string(), channelId: v.string() }),
  response: ChannelResponseSchema,
})

export const postOfferingsOfferingIdChannelsChannelIdLearnersHandler = defineHandler({
  param: v.object({ offeringId: v.string(), channelId: v.string() }),
  json: v.partial(v.strictObject({ email: v.string() })),
})

export const deleteOfferingsOfferingIdChannelsChannelIdLearnersHandler = defineHandler({
  param: v.object({ offeringId: v.string(), channelId: v.string() }),
  json: v.partial(v.strictObject({ email: v.string() })),
})

export const getOfferingsOfferingIdGroupsHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  response: v.array(AssessmentGroupResponseSchema),
})

export const postOfferingsOfferingIdGroupsHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  json: AssessmentGroupRequiredSchema,
  response: AssessmentGroupResponseSchema,
})

export const getOfferingsOfferingIdGroupsGroupIdLearnersHandler = defineHandler({
  param: v.object({
    offeringId: v.string(),
    groupId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/)),
  }),
  response: v.array(UserResponseSchema),
})

export const postOfferingsOfferingIdGroupsGroupIdLearnersHandler = defineHandler({
  param: v.object({
    offeringId: v.string(),
    groupId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/)),
  }),
  json: v.partial(v.object({ email: v.string() })),
  response: UserResponseSchema,
})

export const deleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmailHandler = defineHandler({
  param: v.object({
    offeringId: v.string(),
    groupId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/)),
    userEmail: v.pipe(v.string(), v.email()),
  }),
})

export const getOfferingsOfferingIdLearnersPendingSubmissionHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  query: v.partial(v.object({ days: v.string() })),
  response: v.array(AssessmentPendingSubmissionSchema),
})

export const putOfferingsOfferingIdMetadataCategoryHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  json: v.partial(v.strictObject({ category: v.string() })),
  response: OfferingMetadataResponseSchema,
})

export const putOfferingsOfferingIdMetadataLevelHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  json: v.partial(v.strictObject({ level: v.string() })),
  response: OfferingMetadataResponseSchema,
})

export const putOfferingsOfferingIdMetadataTagsHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  json: v.partial(v.strictObject({ tags: v.array(v.string()) })),
  response: OfferingMetadataResponseSchema,
})

export const putOfferingsOfferingIdMetadataTopicHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  json: v.partial(v.strictObject({ topic: v.string() })),
  response: OfferingMetadataResponseSchema,
})

export const getOfferingsOfferingIdUsersHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  query: v.object({
    facilitators: v.optional(v.picklist(['true', 'false']), 'true'),
    learners: v.optional(v.picklist(['true', 'false']), 'true'),
    markers: v.optional(v.picklist(['true', 'false']), 'true'),
  }),
  response: v.array(OfferingUserResponseSchema),
})

export const postOfferingsOfferingIdUsersHandler = defineHandler({
  param: v.object({ offeringId: v.string() }),
  json: v.array(OfferingUserSchema),
  response: v.union([
    v.array(OfferingUserAddResponseSchema),
    v.array(v.union([OfferingUserAddResponseSchema, ErrorSchema])),
  ]),
})

export const getOfferingsOfferingIdUsersMarkerEmailMarksHandler = defineHandler({
  param: v.object({ offeringId: v.string(), markerEmail: v.string() }),
  response: v.array(OfferingUserSchema),
})

export const postOfferingsOfferingIdUsersMarkerEmailMarksHandler = defineHandler({
  param: v.object({ offeringId: v.string(), markerEmail: v.string() }),
  json: v.array(v.string()),
  response: v.array(OfferingUserSchema),
})

export const deleteOfferingsOfferingIdUsersMarkerEmailMarksHandler = defineHandler({
  param: v.object({ offeringId: v.string(), markerEmail: v.string() }),
  json: v.array(v.string()),
  response: v.array(OfferingUserSchema),
})

export const deleteOfferingsOfferingIdUsersUserEmailHandler = defineHandler({
  param: v.object({ offeringId: v.string(), userEmail: v.pipe(v.string(), v.email()) }),
})

export const deleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentIdHandler = defineHandler({
  param: v.object({
    offeringId: v.string(),
    userEmail: v.pipe(v.string(), v.email()),
    assessmentId: v.string(),
  }),
})

export const postOfferingsOfferingIdUsersUserEmailBadgesAwardHandler = defineHandler({
  param: v.object({ offeringId: v.string(), userEmail: v.pipe(v.string(), v.email()) }),
  response: AwardedResponseSchema,
})

export const getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseHandler = defineHandler({
  param: v.object({ offeringId: v.string(), userEmail: v.pipe(v.string(), v.email()) }),
  response: v.array(AssignmentsSchema),
})

export const getOrgHandler = defineHandler({ response: OrgResponseSchema })

export const postUsersHandler = defineHandler({ json: UserSchema, response: UserResponseSchema })

export const getUsersAllProgressHandler = defineHandler({
  query: v.object({
    $top: v.optional(v.string(), '50'),
    $orderby: v.optional(v.string()),
    $filter: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      data: v.partial(v.object({ progress: v.array(LearnerResponseSchema) })),
      top: v.pipe(v.number(), v.integer()),
    }),
  ),
})

export const getUsersUserEmailHandler = defineHandler({
  param: v.object({ userEmail: v.pipe(v.string(), v.email()) }),
  response: UserResponseSchema,
})

export const patchUsersUserEmailHandler = defineHandler({
  param: v.object({ userEmail: v.pipe(v.string(), v.email()) }),
  json: UserSchema,
  response: UserResponseSchema,
})

export const getUsersUserEmailBadgesHandler = defineHandler({
  param: v.object({ userEmail: v.pipe(v.string(), v.email()) }),
  response: v.array(UserBadgeSchema),
})

export const postUsersUserEmailInviteEmailHandler = defineHandler({
  param: v.object({ userEmail: v.pipe(v.string(), v.email()) }),
})

export const getUsersUserEmailOfferingsHandler = defineHandler({
  param: v.object({ userEmail: v.pipe(v.string(), v.email()) }),
  response: v.array(OfferingMetadataResponseSchema),
})

export const postUsersUserEmailOfferingsHandler = defineHandler({
  param: v.object({ userEmail: v.pipe(v.string(), v.email()) }),
  json: v.array(v.string()),
  response: v.array(OfferingMetadataResponseSchema),
})

export const getUsersUserEmailOfferingsOfferingIdProgressHandler = defineHandler({
  param: v.object({ userEmail: v.pipe(v.string(), v.email()), offeringId: v.string() }),
  response: v.partial(
    v.object({
      completion: v.string(),
      email: v.string(),
      firstName: v.string(),
      id: v.string(),
      lastName: v.string(),
    }),
  ),
})

export const postUsersUserEmailPermissionsPermissionNameHandler = defineHandler({
  param: v.object({
    userEmail: v.pipe(v.string(), v.email()),
    permissionName: v.picklist(['builder', 'manager']),
  }),
  response: UserResponseSchema,
})

export const getUsersUserEmailProgressHandler = defineHandler({
  param: v.object({ userEmail: v.pipe(v.string(), v.email()) }),
  response: LearnerResponseSchema,
})

export const putUsersUserEmailSuspendHandler = defineHandler({
  param: v.object({ userEmail: v.pipe(v.string(), v.email()) }),
  json: SuspendedRequestSchema,
})

export const patchUsersUserEmailTransferHandler = defineHandler({
  param: v.object({ userEmail: v.pipe(v.string(), v.email()) }),
  json: TransferRequestSchema,
})
