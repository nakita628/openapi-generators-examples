import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ActivationResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ActivationResponse' }),
)

export type ActivationResponse = v.InferOutput<typeof ActivationResponseSchema>

export const ActivityAttemptOpenResponseFeedbackSchema = v.pipe(
  v.partial(v.object({ facilitatorEmail: v.string(), text: v.string() })),
  v.metadata({ ref: 'ActivityAttemptOpenResponseFeedback' }),
)

export type ActivityAttemptOpenResponseFeedback = v.InferOutput<
  typeof ActivityAttemptOpenResponseFeedbackSchema
>

export const ActivityAttemptOpenResponseFilesSchema = v.pipe(
  v.partial(
    v.object({ filename: v.string(), mimetype: v.string(), size: v.string(), url: v.string() }),
  ),
  v.metadata({ ref: 'ActivityAttemptOpenResponseFiles' }),
)

export type ActivityAttemptOpenResponseFiles = v.InferOutput<
  typeof ActivityAttemptOpenResponseFilesSchema
>

export const ActivityAttemptOpenResponseSchema = v.pipe(
  v.partial(
    v.object({
      activityId: v.string(),
      activityType: v.string(),
      feedback: ActivityAttemptOpenResponseFeedbackSchema,
      learnerEmail: v.string(),
      offeringId: v.string(),
      responseText: v.string(),
      uploadedFiles: ActivityAttemptOpenResponseFilesSchema,
    }),
  ),
  v.metadata({ ref: 'ActivityAttemptOpenResponse' }),
)

export type ActivityAttemptOpenResponse = v.InferOutput<typeof ActivityAttemptOpenResponseSchema>

export const AssessmentSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Assessment' }),
)

export type Assessment = v.InferOutput<typeof AssessmentSchema>

export const AssessmentGroupRequiredSchema = v.pipe(
  v.object({ title: v.pipe(v.string(), v.minCodePoints(1)) }),
  v.metadata({ ref: 'AssessmentGroupRequired' }),
)

export type AssessmentGroupRequired = v.InferOutput<typeof AssessmentGroupRequiredSchema>

export const AssessmentGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      createdAt: v.string(),
      id: v.string(),
      title: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  ),
  v.metadata({ ref: 'AssessmentGroupResponse' }),
)

export type AssessmentGroupResponse = v.InferOutput<typeof AssessmentGroupResponseSchema>

export const DocumentSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const ThemeResponseSchema = v.pipe(
  v.partial(v.object({ filter: v.string(), numberOfQuestions: v.string() })),
  v.metadata({ ref: 'ThemeResponse' }),
)

export type ThemeResponse = v.InferOutput<typeof ThemeResponseSchema>

export const UserMetadataSchema = v.pipe(
  v.partial(v.strictObject({ tags: v.array(v.string()) })),
  v.metadata({ ref: 'UserMetadata' }),
)

export type UserMetadata = v.InferOutput<typeof UserMetadataSchema>

export const UserProfileRequestSchema = v.pipe(
  v.partial(v.object({ displayName: v.string() })),
  v.metadata({ ref: 'UserProfileRequest' }),
)

export type UserProfileRequest = v.InferOutput<typeof UserProfileRequestSchema>

export const UserSchema = v.pipe(
  v.strictObject({
    email: v.optional(v.pipe(v.string(), v.email(), v.minCodePoints(1))),
    firstName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    lastName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    metadata: v.optional(UserMetadataSchema),
    personId: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    profile: v.optional(UserProfileRequestSchema),
    sendInvite: v.optional(v.boolean(), true),
  }),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const AssessmentPendingSubmissionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AssessmentPendingSubmission' }),
)

export type AssessmentPendingSubmission = v.InferOutput<typeof AssessmentPendingSubmissionSchema>

export const AssessmentResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AssessmentResponse' }),
)

export type AssessmentResponse = v.InferOutput<typeof AssessmentResponseSchema>

export const AssignmentMarkResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AssignmentMarkResponse' }),
)

export type AssignmentMarkResponse = v.InferOutput<typeof AssignmentMarkResponseSchema>

export const MarkFeedbackSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MarkFeedback' }),
)

export type MarkFeedback = v.InferOutput<typeof MarkFeedbackSchema>

export const MarkSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Mark' }),
)

export type Mark = v.InferOutput<typeof MarkSchema>

export const AssignmentsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Assignments' }),
)

export type Assignments = v.InferOutput<typeof AssignmentsSchema>

export const AwardedResponseSchema = v.pipe(
  v.partial(v.object({ awarded: v.boolean(), badgeId: v.string(), badgeUrl: v.string() })),
  v.metadata({ ref: 'AwardedResponse' }),
)

export type AwardedResponse = v.InferOutput<typeof AwardedResponseSchema>

export const BadgeExpirySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BadgeExpiry' }),
)

export type BadgeExpiry = v.InferOutput<typeof BadgeExpirySchema>

export const CriteriaSchema = v.pipe(
  v.object({
    hasCompletedCourse: v.optional(v.boolean(), true),
    hasPassedMandatoryAssessedQuizzes: v.optional(v.boolean(), true),
  }),
  v.metadata({ ref: 'Criteria' }),
)

export type Criteria = v.InferOutput<typeof CriteriaSchema>

export const OpenBadgeClassSchema = v.pipe(
  v.partial(
    v.object({
      criteria: v.partial(v.strictObject({ narrative: v.string() })),
      description: v.string(),
      id: v.string(),
      image: v.string(),
      issuer: v.string(),
      name: v.string(),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'OpenBadgeClass' }),
)

export type OpenBadgeClass = v.InferOutput<typeof OpenBadgeClassSchema>

export const BadgeSchema = v.pipe(
  v.partial(
    v.object({
      badgeExpiry: BadgeExpirySchema,
      badgeUrl: v.string(),
      criterias: CriteriaSchema,
      description: v.string(),
      openBadge: OpenBadgeClassSchema,
      title: v.string(),
    }),
  ),
  v.metadata({ ref: 'Badge' }),
)

export type Badge = v.InferOutput<typeof BadgeSchema>

export const ChannelSchema = v.pipe(
  v.partial(
    v.object({
      group: v.partial(v.object({ autoAssign: v.boolean() })),
      groupDiscussion: v.boolean(),
      isBroadcastOnly: v.boolean(),
      privateSupport: v.boolean(),
      title: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  ),
  v.metadata({ ref: 'Channel' }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const ChannelRequiredSchema = v.pipe(
  v.object({
    isBroadcastOnly: v.optional(v.boolean(), false),
    title: v.pipe(v.string(), v.minCodePoints(1)),
  }),
  v.metadata({ ref: 'ChannelRequired' }),
)

export type ChannelRequired = v.InferOutput<typeof ChannelRequiredSchema>

export const ChannelResponseSchema = v.pipe(
  v.object({
    id: v.optional(v.string()),
    isBroadcastOnly: v.optional(v.boolean(), false),
    title: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  }),
  v.metadata({ ref: 'ChannelResponse' }),
)

export type ChannelResponse = v.InferOutput<typeof ChannelResponseSchema>

export const ModeratorSchema = v.pipe(
  v.partial(
    v.object({
      avatarUrl: v.string(),
      firstName: v.string(),
      id: v.string(),
      lastName: v.string(),
    }),
  ),
  v.metadata({ ref: 'Moderator' }),
)

export type Moderator = v.InferOutput<typeof ModeratorSchema>

export const ModerationSchema = v.pipe(
  v.partial(v.object({ isMuted: v.boolean(), moderator: ModeratorSchema, reason: v.string() })),
  v.metadata({ ref: 'Moderation' }),
)

export type Moderation = v.InferOutput<typeof ModerationSchema>

export const CommentSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Comment' }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const LearningOutcomesSchema = v.pipe(
  v.partial(v.object({ description: v.string(), id: v.string() })),
  v.metadata({ ref: 'LearningOutcomes' }),
)

export type LearningOutcomes = v.InferOutput<typeof LearningOutcomesSchema>

export const CourseMetaResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CourseMetaResponse' }),
)

export type CourseMetaResponse = v.InferOutput<typeof CourseMetaResponseSchema>

export const CourseResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CourseResponse' }),
)

export type CourseResponse = v.InferOutput<typeof CourseResponseSchema>

export const DocumentResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DocumentResponse' }),
)

export type DocumentResponse = v.InferOutput<typeof DocumentResponseSchema>

export const ErrorSchema = v.pipe(
  v.partial(v.object({ error: v.partial(v.object({ details: v.string(), name: v.string() })) })),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const InviteSchema = v.pipe(
  v.partial(
    v.object({ url: v.pipe(v.string(), v.description('if sendInvite in request is false')) }),
  ),
  v.metadata({ ref: 'Invite' }),
)

export type Invite = v.InferOutput<typeof InviteSchema>

export const LearnerOfferingDatesSchema = v.pipe(
  v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'LearnerOfferingDates' }),
)

export type LearnerOfferingDates = v.InferOutput<typeof LearnerOfferingDatesSchema>

export const LearnerProgressResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LearnerProgressResponse' }),
)

export type LearnerProgressResponse = v.InferOutput<typeof LearnerProgressResponseSchema>

export const OfferingProgressRowSchema = v.pipe(
  v.partial(v.object({ completion: v.string(), id: v.string() })),
  v.metadata({ ref: 'OfferingProgressRow' }),
)

export type OfferingProgressRow = v.InferOutput<typeof OfferingProgressRowSchema>

export const LearnerResponseSchema = v.pipe(
  v.partial(
    v.object({
      email: v.string(),
      firstName: v.string(),
      id: v.string(),
      lastName: v.string(),
      offerings: v.array(OfferingProgressRowSchema),
      personId: v.string(),
    }),
  ),
  v.metadata({ ref: 'LearnerResponse' }),
)

export type LearnerResponse = v.InferOutput<typeof LearnerResponseSchema>

export const OfferingSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Offering' }),
)

export type Offering = v.InferOutput<typeof OfferingSchema>

export const OfferingActivitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      activityId: v.string(),
      time: v.pipe(v.number(), v.description('expected minutes to complete')),
      title: v.string(),
    }),
  ),
  v.metadata({ ref: 'OfferingActivitiesResponse' }),
)

export type OfferingActivitiesResponse = v.InferOutput<typeof OfferingActivitiesResponseSchema>

export const OfferingMetadataSchema = v.pipe(
  v.partial(
    v.strictObject({
      category: v.string(),
      level: v.string(),
      rootContentId: v.string(),
      tags: v.array(v.string()),
      topic: v.string(),
    }),
  ),
  v.metadata({ ref: 'OfferingMetadata' }),
)

export type OfferingMetadata = v.InferOutput<typeof OfferingMetadataSchema>

export const OfferingMetadataResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'OfferingMetadataResponse' }),
)

export type OfferingMetadataResponse = v.InferOutput<typeof OfferingMetadataResponseSchema>

export const OfferingRequiredSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'OfferingRequired' }),
)

export type OfferingRequired = v.InferOutput<typeof OfferingRequiredSchema>

export const OfferingResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OfferingResponse' }),
)

export type OfferingResponse = v.InferOutput<typeof OfferingResponseSchema>

export const OfferingUserSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'OfferingUser' }),
)

export type OfferingUser = v.InferOutput<typeof OfferingUserSchema>

export const OfferingUserAddResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'OfferingUserAddResponse' }),
)

export type OfferingUserAddResponse = v.InferOutput<typeof OfferingUserAddResponseSchema>

export const UserProfileSchema = v.pipe(
  v.partial(v.object({ displayName: v.string(), mobile: v.string() })),
  v.metadata({ ref: 'UserProfile' }),
)

export type UserProfile = v.InferOutput<typeof UserProfileSchema>

export const OfferingUserResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'OfferingUserResponse' }),
)

export type OfferingUserResponse = v.InferOutput<typeof OfferingUserResponseSchema>

export const OrgRequestSchema = v.pipe(
  v.object({ id: v.optional(v.string()), name: v.string() }),
  v.metadata({ ref: 'OrgRequest' }),
)

export type OrgRequest = v.InferOutput<typeof OrgRequestSchema>

export const OrgResponseSchema = v.pipe(
  v.partial(v.object({ id: v.string(), name: v.string() })),
  v.metadata({ ref: 'OrgResponse' }),
)

export type OrgResponse = v.InferOutput<typeof OrgResponseSchema>

export const PortfolioActivationsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PortfolioActivations' }),
)

export type PortfolioActivations = v.InferOutput<typeof PortfolioActivationsSchema>

export const PortfolioLicenseResponseSchema = v.pipe(
  v.partial(v.object({ licenses: v.array(v.string()), owner: v.string() })),
  v.metadata({ ref: 'PortfolioLicenseResponse' }),
)

export type PortfolioLicenseResponse = v.InferOutput<typeof PortfolioLicenseResponseSchema>

export const PortfolioMetadataSchema = v.pipe(
  v.partial(
    v.strictObject({
      category: v.string(),
      level: v.string(),
      tags: v.array(v.string()),
      topic: v.string(),
    }),
  ),
  v.metadata({ ref: 'PortfolioMetadata' }),
)

export type PortfolioMetadata = v.InferOutput<typeof PortfolioMetadataSchema>

export const PulseMCQOptionSchema = v.pipe(
  v.partial(v.object({ option: v.string(), value: v.boolean() })),
  v.metadata({ ref: 'PulseMCQOption' }),
)

export type PulseMCQOption = v.InferOutput<typeof PulseMCQOptionSchema>

export const PulseSpatialOptionSchema = v.pipe(
  v.partial(
    v.object({
      option: v.string(),
      value: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  v.metadata({ ref: 'PulseSpatialOption' }),
)

export type PulseSpatialOption = v.InferOutput<typeof PulseSpatialOptionSchema>

export const PulseAnswerSchema = v.pipe(
  v.partial(
    v.object({
      multiChoiceAnswer: v.array(PulseMCQOptionSchema),
      spatialAnswer: v.array(PulseSpatialOptionSchema),
      textAnswer: v.string(),
    }),
  ),
  v.metadata({ ref: 'PulseAnswer' }),
)

export type PulseAnswer = v.InferOutput<typeof PulseAnswerSchema>

export const PulseResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PulseResponse' }),
)

export type PulseResponse = v.InferOutput<typeof PulseResponseSchema>

export const QuizMarkResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'QuizMarkResponse' }),
)

export type QuizMarkResponse = v.InferOutput<typeof QuizMarkResponseSchema>

export const RevokedResponseSchema = v.pipe(
  v.partial(
    v.object({
      badgeId: v.string(),
      badgeUrl: v.string(),
      revocationReason: v.string(),
      revoked: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'RevokedResponse' }),
)

export type RevokedResponse = v.InferOutput<typeof RevokedResponseSchema>

export const SocialNotesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SocialNotesResponse' }),
)

export type SocialNotesResponse = v.InferOutput<typeof SocialNotesResponseSchema>

export const SubmissionMarkResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SubmissionMarkResponse' }),
)

export type SubmissionMarkResponse = v.InferOutput<typeof SubmissionMarkResponseSchema>

export const SuspendedRequestSchema = v.pipe(
  v.partial(v.object({ suspended: v.boolean() })),
  v.metadata({ ref: 'SuspendedRequest' }),
)

export type SuspendedRequest = v.InferOutput<typeof SuspendedRequestSchema>

export const TransferRequestSchema = v.pipe(
  v.partial(
    v.object({ fromOfferingId: v.string(), sendInvite: v.boolean(), toOfferingId: v.string() }),
  ),
  v.metadata({ ref: 'TransferRequest' }),
)

export type TransferRequest = v.InferOutput<typeof TransferRequestSchema>

export const UnitReactionsFeedbackSchema = v.pipe(
  v.partial(v.object({ 'thumbs-down': v.number(), 'thumbs-up': v.number() })),
  v.metadata({ ref: 'UnitReactionsFeedback' }),
)

export type UnitReactionsFeedback = v.InferOutput<typeof UnitReactionsFeedbackSchema>

export const UnitReactionsAnalyticsResponseSchema = v.pipe(
  v.partial(v.object({ feedback: UnitReactionsFeedbackSchema, pageId: v.boolean() })),
  v.metadata({ ref: 'UnitReactionsAnalyticsResponse' }),
)

export type UnitReactionsAnalyticsResponse = v.InferOutput<
  typeof UnitReactionsAnalyticsResponseSchema
>

export const UserBadgeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserBadge' }),
)

export type UserBadge = v.InferOutput<typeof UserBadgeSchema>

export const UserPermissionSchema = v.pipe(
  v.partial(
    v.object({
      email: v.string(),
      isBuilder: v.boolean(),
      isReviewer: v.boolean(),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'UserPermission' }),
)

export type UserPermission = v.InferOutput<typeof UserPermissionSchema>

export const UserResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserResponse' }),
)

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const HttpPostSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'httpPost' }),
)

export type HttpPost = v.InferOutput<typeof HttpPostSchema>

export const AssessmentIdParamsSchema = resolver(v.string())
export const BadgeIdParamsSchema = resolver(v.string())
export const ChannelIdParamsSchema = resolver(v.string())
export const EvaluatorEmailParamsSchema = resolver(v.pipe(v.string(), v.email()))
export const ExternalCourseIdParamsSchema = resolver(v.string())
export const GroupIdParamsSchema = resolver(v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/)))
export const OfferingIdParamsSchema = resolver(v.string())
export const PermissionNameParamsSchema = resolver(v.picklist(['builder', 'manager']))
export const RootContentIdParamsSchema = resolver(v.string())
export const SectionIdParamsSchema = resolver(v.string())
export const SubmissionIdParamsSchema = resolver(v.string())
export const TaskIdParamsSchema = resolver(v.string())
export const UserEmailParamsSchema = resolver(v.pipe(v.string(), v.email()))

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const AccessDeniedErrorResponse = {
  content: {
    'application/json': {
      example: {
        details: 'You are not allowed to access this resource',
        name: 'AccessDeniedError',
      },
      schema: resolver(ErrorSchema),
    },
  },
  description: 'You are not allowed to access this resource.',
}
export const InvalidContentErrorResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'You need to specify content_id or rootContentId.',
}
export const NotAuthorizedErrorResponse = {
  content: {
    'application/json': {
      example: { details: 'No authorization token was found.', name: 'NotAuthorizedError' },
      schema: resolver(ErrorSchema),
    },
  },
  description: 'No authorization token was found.',
}
export const NotImplementedErrorResponse = {
  content: {
    'application/json': {
      example: { details: 'The endpoint is not implemented.', name: 'NotImplementedError' },
      schema: resolver(ErrorSchema),
    },
  },
  description: 'Endpoint Not Implemented',
}
export const ObjectNotFoundErrorResponse = {
  content: {
    'application/json': {
      example: { details: 'The content badcontentId was not found.', name: 'ObjectNotFoundError' },
      schema: resolver(ErrorSchema),
    },
  },
  description: 'Not Found',
}
export const RouteNotFoundErrorResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Invalid path.',
}
export const ServerErrorResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: "We're sorry, but something went wrong.",
}
export const TooManyRequestsErrorResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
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
