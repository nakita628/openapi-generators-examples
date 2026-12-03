import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActivationResponseSchema = type({
  'end?': 'string',
  'id?': 'string',
  'info?': 'string',
  'learnersCount?': type('string').describe(
    'number of learners in the offering, excluding facilitators and coaches',
  ),
  'metadata?': type({ 'rootContentId?': 'string' }),
  'name?': 'string',
  'start?': 'string',
})

export type ActivationResponse = typeof ActivationResponseSchema.infer

export const ActivityAttemptOpenResponseFeedbackSchema = type({
  'facilitatorEmail?': 'string',
  'text?': 'string',
})

export type ActivityAttemptOpenResponseFeedback =
  typeof ActivityAttemptOpenResponseFeedbackSchema.infer

export const ActivityAttemptOpenResponseFilesSchema = type({
  'filename?': 'string',
  'mimetype?': 'string',
  'size?': 'string',
  'url?': 'string',
})

export type ActivityAttemptOpenResponseFiles = typeof ActivityAttemptOpenResponseFilesSchema.infer

export const ActivityAttemptOpenResponseSchema = type({
  'activityId?': 'string',
  'activityType?': 'string',
  'feedback?': ActivityAttemptOpenResponseFeedbackSchema,
  'learnerEmail?': 'string',
  'offeringId?': 'string',
  'responseText?': 'string',
  'uploadedFiles?': ActivityAttemptOpenResponseFilesSchema,
})

export type ActivityAttemptOpenResponse = typeof ActivityAttemptOpenResponseSchema.infer

export const AssessmentSchema = type({
  'content?': 'string',
  'dueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'markNumber?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'markType?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'openDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Assessment = typeof AssessmentSchema.infer

export const AssessmentGroupRequiredSchema = type({
  title: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type AssessmentGroupRequired = typeof AssessmentGroupRequiredSchema.infer

export const AssessmentGroupResponseSchema = type({
  'createdAt?': 'string',
  'id?': 'string',
  'title?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type AssessmentGroupResponse = typeof AssessmentGroupResponseSchema.infer

export const DocumentSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'filename?': 'string',
  'id?': 'string',
  'mimetype?': 'string',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'url?': 'string',
})

export type Document = typeof DocumentSchema.infer

export const ThemeResponseSchema = type({ 'filter?': 'string', 'numberOfQuestions?': 'string' })

export type ThemeResponse = typeof ThemeResponseSchema.infer

export const UserMetadataSchema = type({ 'tags?': 'string[]', '+': 'reject' })

export type UserMetadata = typeof UserMetadataSchema.infer

export const UserProfileRequestSchema = type({ 'displayName?': 'string' })

export type UserProfileRequest = typeof UserProfileRequestSchema.infer

export const UserSchema = type({
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'firstName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'lastName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'metadata?': UserMetadataSchema,
  'personId?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'profile?': UserProfileRequestSchema,
  'sendInvite?': 'boolean',
  '+': 'reject',
})

export type User = typeof UserSchema.infer

export const AssessmentPendingSubmissionSchema = type({
  'content?': 'string',
  'documents?': type(DocumentSchema).array(),
  'dueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'durationMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filename?': 'string',
  'hidden?': 'boolean',
  'id?': 'string',
  'markNumber?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'markType?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'maxAttempts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'offeringId?': 'string',
  'offeringName?': 'string',
  'openDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'pid?': 'string',
  'points?': 'string',
  'themes?': type(ThemeResponseSchema).array(),
  'title?': 'string',
  'totalQuestions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalThemes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': 'string',
  'users?': type(UserSchema).array(),
})

export type AssessmentPendingSubmission = typeof AssessmentPendingSubmissionSchema.infer

export const AssessmentResponseSchema = type({
  'content?': 'string',
  'documents?': type(DocumentSchema).array(),
  'dueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'durationMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filename?': 'string',
  'hidden?': 'boolean',
  'id?': 'string',
  'markNumber?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'markType?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'maxAttempts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'openDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'pid?': 'string',
  'points?': 'string',
  'themes?': type(ThemeResponseSchema).array(),
  'title?': 'string',
  'totalQuestions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalThemes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': 'string',
})

export type AssessmentResponse = typeof AssessmentResponseSchema.infer

export const AssignmentMarkResponseSchema = type({
  'assessmentId?': 'string',
  'assessmentItemDetails?': 'string',
  'assessmentItemName?': 'string',
  'courseName?': 'string',
  'learnerEmail?': 'string',
  'learnerFirstName?': 'string',
  'learnerLastName?': 'string',
  'learnerPersonId?': 'string',
  'mark?': 'string',
  'markFeedback?': 'string',
  'markedBy?': 'string',
  'markedByEvaluator?': 'boolean',
  'markedByFacilitator?': 'boolean',
  'markedByMarker?': 'boolean',
  'markedDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'submissionDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type AssignmentMarkResponse = typeof AssignmentMarkResponseSchema.infer

export const MarkFeedbackSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'feedback?': 'string',
  'feedbackBy?': 'string',
  'id?': 'string',
  'mark?': 'string',
  'markerId?': 'string',
})

export type MarkFeedback = typeof MarkFeedbackSchema.infer

export const MarkSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'feedback?': 'string',
  'id?': 'string',
  'mark?': 'string',
  'markFeedback?': type(MarkFeedbackSchema).array(),
  'markedBy?': 'string',
  'markerId?': 'string',
})

export type Mark = typeof MarkSchema.infer

export const AssignmentsSchema = type({
  'files?': type(DocumentSchema).array(),
  'marks?': type(MarkSchema).array(),
  'status?': 'string',
  'submittedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Assignments = typeof AssignmentsSchema.infer

export const AwardedResponseSchema = type({
  'awarded?': 'boolean',
  'badgeId?': 'string',
  'badgeUrl?': 'string',
})

export type AwardedResponse = typeof AwardedResponseSchema.infer

export const BadgeExpirySchema = type({
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires?': 'boolean',
  'expiryType?': "'date' | 'timeframe'",
  'timeframeAmount?': 'number',
  'timeframeUnit?': "'days' | 'months' | 'years'",
})

export type BadgeExpiry = typeof BadgeExpirySchema.infer

export const CriteriaSchema = type({
  'hasCompletedCourse?': 'boolean',
  'hasPassedMandatoryAssessedQuizzes?': 'boolean',
})

export type Criteria = typeof CriteriaSchema.infer

export const OpenBadgeClassSchema = type({
  'criteria?': type({ 'narrative?': 'string', '+': 'reject' }),
  'description?': 'string',
  'id?': 'string',
  'image?': 'string',
  'issuer?': 'string',
  'name?': 'string',
  'type?': 'string',
})

export type OpenBadgeClass = typeof OpenBadgeClassSchema.infer

export const BadgeSchema = type({
  'badgeExpiry?': BadgeExpirySchema,
  'badgeUrl?': 'string',
  'criterias?': CriteriaSchema,
  'description?': 'string',
  'openBadge?': OpenBadgeClassSchema,
  'title?': 'string',
})

export type Badge = typeof BadgeSchema.infer

export const ChannelSchema = type({
  'group?': type({ 'autoAssign?': 'boolean' }),
  'groupDiscussion?': 'boolean',
  'isBroadcastOnly?': 'boolean',
  'privateSupport?': 'boolean',
  'title?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type Channel = typeof ChannelSchema.infer

export const ChannelRequiredSchema = type({
  'isBroadcastOnly?': 'boolean',
  title: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ChannelRequired = typeof ChannelRequiredSchema.infer

export const ChannelResponseSchema = type({
  'id?': 'string',
  'isBroadcastOnly?': 'boolean',
  'title?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ChannelResponse = typeof ChannelResponseSchema.infer

export const ModeratorSchema = type({
  'avatarUrl?': 'string',
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
})

export type Moderator = typeof ModeratorSchema.infer

export const ModerationSchema = type({
  'isMuted?': 'boolean',
  'moderator?': ModeratorSchema,
  'reason?': 'string',
})

export type Moderation = typeof ModerationSchema.infer

export const CommentSchema = type({
  'content?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'email?': 'string',
  'id?': 'string',
  'isFacilitatorPost?': 'boolean',
  'moderation?': ModerationSchema,
  'parentCommentId?': 'string',
  'postId?': 'string',
})

export type Comment = typeof CommentSchema.infer

export const LearningOutcomesSchema = type({ 'description?': 'string', 'id?': 'string' })

export type LearningOutcomes = typeof LearningOutcomesSchema.infer

export const CourseMetaResponseSchema = type({
  'coverImageUrl?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string',
  'metadata?': type({
    'category?': 'string',
    'learning_outcomes?': type(LearningOutcomesSchema).array(),
    'level?': 'string',
    'rootContentId?': 'string',
    'tags?': 'string[]',
    'topic?': 'string',
  }),
  'name?': 'string',
  'tasksEnabled?': 'boolean',
})

export type CourseMetaResponse = typeof CourseMetaResponseSchema.infer

export const CourseResponseSchema = type({
  'coverImageUrl?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string',
  'metadata?': type({ 'learning_outcomes?': type(LearningOutcomesSchema).array() }),
  'name?': 'string',
})

export type CourseResponse = typeof CourseResponseSchema.infer

export const DocumentResponseSchema = type({
  'id?': 'string',
  'mimetype?': 'string',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'url?': 'string',
})

export type DocumentResponse = typeof DocumentResponseSchema.infer

export const ErrorSchema = type({ 'error?': type({ 'details?': 'string', 'name?': 'string' }) })

export type Error = typeof ErrorSchema.infer

export const InviteSchema = type({
  'url?': type('string').describe('if sendInvite in request is false'),
})

export type Invite = typeof InviteSchema.infer

export const LearnerOfferingDatesSchema = type({
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type LearnerOfferingDates = typeof LearnerOfferingDatesSchema.infer

export const LearnerProgressResponseSchema = type({
  'completion?': 'string',
  'courseId?': 'string',
  'email?': 'string',
  'firstName?': 'string',
  'lastLoggedInAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastName?': 'string',
  'personId?': 'string',
})

export type LearnerProgressResponse = typeof LearnerProgressResponseSchema.infer

export const OfferingProgressRowSchema = type({ 'completion?': 'string', 'id?': 'string' })

export type OfferingProgressRow = typeof OfferingProgressRowSchema.infer

export const LearnerResponseSchema = type({
  'email?': 'string',
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
  'offerings?': type(OfferingProgressRowSchema).array(),
  'personId?': 'string',
})

export type LearnerResponse = typeof LearnerResponseSchema.infer

export const OfferingSchema = type({
  'badge?': type({
    'badgeExpiry?': BadgeExpirySchema,
    'description?': 'string',
    'requiresApproval?': 'boolean',
    'title?': 'string',
    '+': 'reject',
  }),
  'contentId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The identifier for a specific version of a course'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'earlyCloseOffDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'hasEarlyCloseOff?': 'boolean',
  'identifier?': 'string',
  'isReadonly?': 'boolean',
  'metadata?': type({
    'category?': 'string',
    'level?': 'string',
    'tags?': 'string[]',
    'topic?': 'string',
    '+': 'reject',
  }),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'overview?': 'string',
  'rootContentId?': type('string').describe(
    'Every time a course is republished it is assigned a new contentId. rootContentId is the first original contentId associated with a course.',
  ),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'trailerVideoUrl?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'useRelativeDates?': 'boolean',
})

export type Offering = typeof OfferingSchema.infer

export const OfferingActivitiesResponseSchema = type({
  'activityId?': 'string',
  'time?': type('number').describe('expected minutes to complete'),
  'title?': 'string',
})

export type OfferingActivitiesResponse = typeof OfferingActivitiesResponseSchema.infer

export const OfferingMetadataSchema = type({
  'category?': 'string',
  'level?': 'string',
  'rootContentId?': 'string',
  'tags?': 'string[]',
  'topic?': 'string',
  '+': 'reject',
})

export type OfferingMetadata = typeof OfferingMetadataSchema.infer

export const OfferingMetadataResponseSchema = type({
  'contentId?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'coverImageUrl?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'currency?': 'string',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'earlyCloseOffDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'enrollmentLimit?': 'number',
  'hasEarlyCloseOff?': 'boolean',
  'id?': 'string',
  'identifier?': 'string',
  'isReadonly?': 'boolean',
  'metadata?': OfferingMetadataSchema,
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'overview?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('content can contain html'),
  'price?': 'number',
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'tasksEnabled?': 'boolean',
  'trailerVideoUrl?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'useRelativeDates?': 'boolean',
})

export type OfferingMetadataResponse = typeof OfferingMetadataResponseSchema.infer

export const OfferingRequiredSchema = type({
  'badge?': type({
    'badgeExpiry?': BadgeExpirySchema,
    'description?': 'string',
    'requiresApproval?': 'boolean',
    'title?': 'string',
    '+': 'reject',
  }),
  'contentId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The identifier for a specific version of a course'),
  'createDefaultChannels?': 'boolean',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'earlyCloseOffDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'hasEarlyCloseOff?': 'boolean',
  'identifier?': 'string',
  'isReadonly?': 'boolean',
  'metadata?': type({
    'category?': 'string',
    'level?': 'string',
    'tags?': 'string[]',
    'topic?': 'string',
    '+': 'reject',
  }),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'rootContentId?': type('string').describe(
    "Every time a course is republished it's assigned a new contentId. rootContentId is the first original contentId associated with a course.",
  ),
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'trailerVideoUrl?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'useRelativeDates?': 'boolean',
})

export type OfferingRequired = typeof OfferingRequiredSchema.infer

export const OfferingResponseSchema = type({
  'contentId?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'coverImageUrl?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'currency?': 'string',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'earlyCloseOffDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'enrollmentLimit?': 'number',
  'hasEarlyCloseOff?': 'boolean',
  'id?': 'string',
  'identifier?': 'string',
  'isReadonly?': 'boolean',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'price?': 'number',
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'tasksEnabled?': 'boolean',
  'trailerVideoUrl?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type OfferingResponse = typeof OfferingResponseSchema.infer

export const OfferingUserSchema = type({
  email: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'firstName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'isFacilitator?': 'boolean',
  'isMarker?': 'boolean',
  'isReadonly?': 'boolean',
  'lastName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'metadata?': UserMetadataSchema,
  'personId?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'profile?': UserProfileRequestSchema,
  'sendInvite?': 'boolean',
  'sendNotificationEmail?': 'boolean',
  '+': 'reject',
})

export type OfferingUser = typeof OfferingUserSchema.infer

export const OfferingUserAddResponseSchema = type({
  'email?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'firstName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'invite?': InviteSchema,
  'isFacilitator?': 'boolean',
  'isMarker?': 'boolean',
  'isReadonly?': 'boolean',
  'lastName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'metadata?': UserMetadataSchema,
  'personId?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'profile?': UserProfileRequestSchema,
  'sendInvite?': 'boolean',
  'sendNotificationEmail?': 'boolean',
})

export type OfferingUserAddResponse = typeof OfferingUserAddResponseSchema.infer

export const UserProfileSchema = type({ 'displayName?': 'string', 'mobile?': 'string' })

export type UserProfile = typeof UserProfileSchema.infer

export const OfferingUserResponseSchema = type({
  'avatarUrl?': 'string',
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'evaluatedBy?': 'string[]',
  'evaluates?': 'string[]',
  'firstName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'id?': 'string',
  'isFacilitator?': 'boolean',
  'isMarker?': 'boolean',
  'isReadonly?': 'boolean',
  'lastName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'markedBy?': 'string[]',
  'marks?': 'string[]',
  'personId?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'profile?': UserProfileSchema,
})

export type OfferingUserResponse = typeof OfferingUserResponseSchema.infer

export const OrgRequestSchema = type({ 'id?': 'string', name: 'string' })

export type OrgRequest = typeof OrgRequestSchema.infer

export const OrgResponseSchema = type({ 'id?': 'string', 'name?': 'string' })

export type OrgResponse = typeof OrgResponseSchema.infer

export const PortfolioActivationsSchema = type({
  'contentId?': 'string',
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string',
  'info?': 'string',
  'learnersCount?': type('number').describe(
    'number of learners in the offering, excluding facilitators and coaches',
  ),
  'metadata?': type({ 'rootContentId?': 'string' }),
  'name?': 'string',
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type PortfolioActivations = typeof PortfolioActivationsSchema.infer

export const PortfolioLicenseResponseSchema = type({ 'licenses?': 'string[]', 'owner?': 'string' })

export type PortfolioLicenseResponse = typeof PortfolioLicenseResponseSchema.infer

export const PortfolioMetadataSchema = type({
  'category?': 'string',
  'level?': 'string',
  'tags?': 'string[]',
  'topic?': 'string',
  '+': 'reject',
})

export type PortfolioMetadata = typeof PortfolioMetadataSchema.infer

export const PulseMCQOptionSchema = type({ 'option?': 'string', 'value?': 'boolean' })

export type PulseMCQOption = typeof PulseMCQOptionSchema.infer

export const PulseSpatialOptionSchema = type({
  'option?': 'string',
  'value?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type PulseSpatialOption = typeof PulseSpatialOptionSchema.infer

export const PulseAnswerSchema = type({
  'multiChoiceAnswer?': type(PulseMCQOptionSchema).array(),
  'spatialAnswer?': type(PulseSpatialOptionSchema).array(),
  'textAnswer?': 'string',
})

export type PulseAnswer = typeof PulseAnswerSchema.infer

export const PulseResponseSchema = type({
  'learnerFirstName?': 'string',
  'learnerId?': 'string',
  'learnerLastName?': 'string',
  'pulseBaseId?': 'string',
  'pulseInstanceId?': 'string',
  'pulseQuestion?': 'string',
  'pulseRunDurationMinutes?': 'number.integer',
  'pulseRunStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'pulseType?': 'string',
  'response?': PulseAnswerSchema,
  'responseTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type PulseResponse = typeof PulseResponseSchema.infer

export const QuizMarkResponseSchema = type({
  'attempts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastAttemptAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'learnerEmail?': 'string',
  'learnerFullname?': 'string',
  'learnerPersonId?': 'string',
  'mark?': 'string',
  'quizId?': 'string',
  'quizTitle?': 'string',
})

export type QuizMarkResponse = typeof QuizMarkResponseSchema.infer

export const RevokedResponseSchema = type({
  'badgeId?': 'string',
  'badgeUrl?': 'string',
  'revocationReason?': 'string',
  'revoked?': 'boolean',
})

export type RevokedResponse = typeof RevokedResponseSchema.infer

export const SocialNotesResponseSchema = type({
  'email?': 'string',
  'firstName?': 'string',
  'lastName?': 'string',
  'pageId?': 'string',
  'personId?': 'string',
  'social-note-content?': 'string',
  'social-note-paragraphId?': 'string',
  'userId?': 'string',
})

export type SocialNotesResponse = typeof SocialNotesResponseSchema.infer

export const SubmissionMarkResponseSchema = type({
  'assessmentId?': 'string',
  'assessmentItemDetails?': 'string',
  'assessmentItemName?': 'string',
  'courseName?': 'string',
  'files?': type(DocumentSchema).array(),
  'html?': 'string',
  'learnerEmail?': 'string',
  'learnerFirstName?': 'string',
  'learnerLastName?': 'string',
  'learnerPersonId?': 'string',
  'marks?': type(MarkSchema).array(),
  'status?': 'string',
  'submissionDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type SubmissionMarkResponse = typeof SubmissionMarkResponseSchema.infer

export const SuspendedRequestSchema = type({ 'suspended?': 'boolean' })

export type SuspendedRequest = typeof SuspendedRequestSchema.infer

export const TransferRequestSchema = type({
  'fromOfferingId?': 'string',
  'sendInvite?': 'boolean',
  'toOfferingId?': 'string',
})

export type TransferRequest = typeof TransferRequestSchema.infer

export const UnitReactionsFeedbackSchema = type({
  'thumbs-down?': 'number',
  'thumbs-up?': 'number',
})

export type UnitReactionsFeedback = typeof UnitReactionsFeedbackSchema.infer

export const UnitReactionsAnalyticsResponseSchema = type({
  'feedback?': UnitReactionsFeedbackSchema,
  'pageId?': 'boolean',
})

export type UnitReactionsAnalyticsResponse = typeof UnitReactionsAnalyticsResponseSchema.infer

export const UserBadgeSchema = type({
  'awardedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'badgeExpiry?': type({
    'expirationDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'expires?': 'boolean',
  }),
  'badgeUrl?': 'string',
  'criterias?': CriteriaSchema,
  'description?': 'string',
  'offeringId?': 'string',
  'openBadge?': OpenBadgeClassSchema,
  'title?': 'string',
})

export type UserBadge = typeof UserBadgeSchema.infer

export const UserPermissionSchema = type({
  'email?': 'string',
  'isBuilder?': 'boolean',
  'isReviewer?': 'boolean',
  'name?': 'string',
})

export type UserPermission = typeof UserPermissionSchema.infer

export const UserResponseSchema = type({
  'avatarUrl?': 'string',
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'firstAccessAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'firstName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'id?': 'string',
  'invite?': InviteSchema,
  'lastAccessAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'metadata?': UserMetadataSchema,
  'personId?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'profile?': UserProfileSchema,
})

export type UserResponse = typeof UserResponseSchema.infer

export const HttpPostSchema = type({
  'attachments?': type(DocumentResponseSchema).array(),
  'content?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'email?': 'string',
  'id?': 'string',
  'isFacilitatorPost?': 'boolean',
  'moderation?': ModerationSchema,
  'title?': 'string',
})

export type HttpPost = typeof HttpPostSchema.infer

export const AssessmentIdParamsSchema = type('string')
export const BadgeIdParamsSchema = type('string')
export const ChannelIdParamsSchema = type('string')
export const EvaluatorEmailParamsSchema = type('string.email')
export const ExternalCourseIdParamsSchema = type('string')
export const GroupIdParamsSchema = type('string').and(/^[0-9a-fA-F]{24}$/)
export const OfferingIdParamsSchema = type('string')
export const PermissionNameParamsSchema = type("'builder' | 'manager'")
export const RootContentIdParamsSchema = type('string')
export const SectionIdParamsSchema = type('string')
export const SubmissionIdParamsSchema = type('string')
export const TaskIdParamsSchema = type('string')
export const UserEmailParamsSchema = type('string.email')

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

export const getHandler = defineHandler({ response: { '~standard': type({})['~standard'] } })

export const getCourseMappingsHandler = defineHandler({
  response: { '~standard': type({ '[string]': 'string' })['~standard'] },
})

export const getCourseMappingsExternalcourseExternalCourseIdHandler = defineHandler({
  param: { '~standard': type({ externalCourseId: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getCourseMappingsOfferingIdHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putCourseMappingsOfferingIdExternalCourseIdHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', externalCourseId: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const deleteCourseMappingsOfferingIdExternalCourseIdHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', externalCourseId: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getCoursesHandler = defineHandler({
  response: { '~standard': type(CourseResponseSchema).array()['~standard'] },
})

export const getCoursesContentIdHandler = defineHandler({
  param: { '~standard': type({ contentId: 'string' })['~standard'] },
  response: { '~standard': CourseMetaResponseSchema['~standard'] },
})

export const getCoursesContentIdActivationsHandler = defineHandler({
  param: { '~standard': type({ contentId: 'string' })['~standard'] },
  response: { '~standard': ActivationResponseSchema['~standard'] },
})

export const putCoursesContentIdMetadataCategoryHandler = defineHandler({
  param: { '~standard': type({ contentId: 'string' })['~standard'] },
  json: { '~standard': type({ 'category?': 'string', '+': 'reject' })['~standard'] },
  response: { '~standard': CourseMetaResponseSchema['~standard'] },
})

export const putCoursesContentIdMetadataLevelHandler = defineHandler({
  param: { '~standard': type({ contentId: 'string' })['~standard'] },
  json: { '~standard': type({ 'level?': 'string', '+': 'reject' })['~standard'] },
  response: { '~standard': CourseMetaResponseSchema['~standard'] },
})

export const putCoursesContentIdMetadataTagsHandler = defineHandler({
  param: { '~standard': type({ contentId: 'string' })['~standard'] },
  json: { '~standard': type({ 'tags?': 'string[]', '+': 'reject' })['~standard'] },
  response: { '~standard': CourseMetaResponseSchema['~standard'] },
})

export const putCoursesContentIdMetadataTopicHandler = defineHandler({
  param: { '~standard': type({ contentId: 'string' })['~standard'] },
  json: { '~standard': type({ 'topic?': 'string', '+': 'reject' })['~standard'] },
  response: { '~standard': CourseMetaResponseSchema['~standard'] },
})

export const getCoursesContentIdPermissionsHandler = defineHandler({
  param: { '~standard': type({ contentId: 'string' })['~standard'] },
  response: { '~standard': UserPermissionSchema['~standard'] },
})

export const postCoursesRootContentIdPermissionsUserEmailHandler = defineHandler({
  param: { '~standard': type({ rootContentId: 'string', userEmail: 'string' })['~standard'] },
  json: { '~standard': type({ 'isBuilder?': 'boolean', 'isReviewer?': 'boolean' })['~standard'] },
  response: { '~standard': type({ 'contentId?': 'string' })['~standard'] },
})

export const getOfferingsHandler = defineHandler({
  response: { '~standard': type(OfferingMetadataResponseSchema).array()['~standard'] },
})

export const postOfferingsHandler = defineHandler({
  json: { '~standard': OfferingRequiredSchema['~standard'] },
  response: { '~standard': OfferingMetadataResponseSchema['~standard'] },
})

export const getOfferingsCurrentHandler = defineHandler({
  response: { '~standard': type(OfferingMetadataResponseSchema).array()['~standard'] },
})

export const getOfferingsFutureHandler = defineHandler({
  response: { '~standard': type(OfferingMetadataResponseSchema).array()['~standard'] },
})

export const getOfferingsInfoTextPatternHandler = defineHandler({
  param: { '~standard': type({ textPattern: 'string' })['~standard'] },
  response: { '~standard': type(PortfolioActivationsSchema).array()['~standard'] },
})

export const getOfferingsPastHandler = defineHandler({
  response: { '~standard': type(OfferingMetadataResponseSchema).array()['~standard'] },
})

export const getOfferingsSummaryHandler = defineHandler({
  query: {
    '~standard': type({ '$top?': 'string', '$orderby?': 'string', '$filter?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(PortfolioActivationsSchema).array()['~standard'] },
})

export const getOfferingsOfferingIdHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  response: { '~standard': OfferingMetadataResponseSchema['~standard'] },
})

export const patchOfferingsOfferingIdHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  json: { '~standard': OfferingSchema['~standard'] },
  response: { '~standard': OfferingMetadataResponseSchema['~standard'] },
})

export const getOfferingsOfferingIdActivitiesOpenresponseHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  response: { '~standard': type(OfferingActivitiesResponseSchema).array()['~standard'] },
})

export const getOfferingsOfferingIdAnalyticsActivitiesResponsesHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  response: { '~standard': type(ActivityAttemptOpenResponseSchema).array()['~standard'] },
})

export const getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', channelId: 'string' })['~standard'] },
  response: { '~standard': type(CommentSchema).array()['~standard'] },
})

export const getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', channelId: 'string' })['~standard'] },
  response: { '~standard': type(HttpPostSchema).array()['~standard'] },
})

export const getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', channelId: 'string' })['~standard'] },
  response: { '~standard': type(CommentSchema).array()['~standard'] },
})

export const getOfferingsOfferingIdAnalyticsLearnersProgressHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  response: { '~standard': type(LearnerProgressResponseSchema).array()['~standard'] },
})

export const getOfferingsOfferingIdAnalyticsMarksAssignmentsHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  response: { '~standard': type(AssignmentMarkResponseSchema).array()['~standard'] },
})

export const getOfferingsOfferingIdAnalyticsMarksQuizzesHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  response: { '~standard': type(QuizMarkResponseSchema).array()['~standard'] },
})

export const getOfferingsOfferingIdAnalyticsPulsesHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getOfferingsOfferingIdAnalyticsPulsesResponsesHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pulseType?':
        "'submit_text' | 'MCQ' | 'spatial_triangular' | 'spatial_planar' | 'spatial_linear'",
      'responseTime?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': type(PulseResponseSchema).array()['~standard'] },
})

export const getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', pulseId: 'string' })['~standard'] },
  response: { '~standard': type(PulseResponseSchema).array()['~standard'] },
})

export const getOfferingsOfferingIdAnalyticsSocialNotesHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  response: { '~standard': type(SocialNotesResponseSchema).array()['~standard'] },
})

export const getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  response: { '~standard': type(AssignmentMarkResponseSchema).array()['~standard'] },
})

export const getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdHandler =
  defineHandler({
    param: { '~standard': type({ offeringId: 'string', assessmentId: 'string' })['~standard'] },
    response: { '~standard': type(SubmissionMarkResponseSchema).array()['~standard'] },
  })

export const getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        offeringId: 'string',
        userEmail: 'string.email',
        assessmentId: 'string',
      })['~standard'],
    },
    response: { '~standard': type(SubmissionMarkResponseSchema).array()['~standard'] },
  })

export const getOfferingsOfferingIdAnalyticsUnitReactionsHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  response: { '~standard': type(UnitReactionsAnalyticsResponseSchema).array()['~standard'] },
})

export const getOfferingsOfferingIdAssessmentsHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  response: { '~standard': type(AssessmentResponseSchema).array()['~standard'] },
})

export const patchOfferingsOfferingIdAssessmentsAssessmentIdHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', assessmentId: 'string' })['~standard'] },
  json: { '~standard': AssessmentSchema['~standard'] },
  response: { '~standard': AssessmentResponseSchema['~standard'] },
})

export const deleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ offeringId: 'string', assessmentId: 'string', documentId: 'string' })[
        '~standard'
      ],
    },
  })

export const patchOfferingsOfferingIdAssessmentsAssessmentIdUserEmailHandler = defineHandler({
  param: {
    '~standard': type({ offeringId: 'string', assessmentId: 'string', userEmail: 'string.email' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'dueDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      '+': 'reject',
    })['~standard'],
  },
})

export const getOfferingsOfferingIdBadgesHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  response: { '~standard': BadgeSchema['~standard'] },
})

export const getOfferingsOfferingIdChannelsHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  response: { '~standard': type(ChannelResponseSchema).array()['~standard'] },
})

export const postOfferingsOfferingIdChannelsHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  json: { '~standard': ChannelRequiredSchema['~standard'] },
  response: { '~standard': ChannelResponseSchema['~standard'] },
})

export const patchOfferingsOfferingIdChannelsChannelIdHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', channelId: 'string' })['~standard'] },
  json: { '~standard': ChannelSchema['~standard'] },
  response: { '~standard': ChannelResponseSchema['~standard'] },
})

export const getOfferingsOfferingIdChannelsChannelIdLearnersHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', channelId: 'string' })['~standard'] },
  response: { '~standard': ChannelResponseSchema['~standard'] },
})

export const postOfferingsOfferingIdChannelsChannelIdLearnersHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', channelId: 'string' })['~standard'] },
  json: { '~standard': type({ 'email?': 'string', '+': 'reject' })['~standard'] },
})

export const deleteOfferingsOfferingIdChannelsChannelIdLearnersHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', channelId: 'string' })['~standard'] },
  json: { '~standard': type({ 'email?': 'string', '+': 'reject' })['~standard'] },
})

export const getOfferingsOfferingIdGroupsHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  response: { '~standard': type(AssessmentGroupResponseSchema).array()['~standard'] },
})

export const postOfferingsOfferingIdGroupsHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  json: { '~standard': AssessmentGroupRequiredSchema['~standard'] },
  response: { '~standard': AssessmentGroupResponseSchema['~standard'] },
})

export const getOfferingsOfferingIdGroupsGroupIdLearnersHandler = defineHandler({
  param: {
    '~standard': type({ offeringId: 'string', groupId: type('string').and(/^[0-9a-fA-F]{24}$/) })[
      '~standard'
    ],
  },
  response: { '~standard': type(UserResponseSchema).array()['~standard'] },
})

export const postOfferingsOfferingIdGroupsGroupIdLearnersHandler = defineHandler({
  param: {
    '~standard': type({ offeringId: 'string', groupId: type('string').and(/^[0-9a-fA-F]{24}$/) })[
      '~standard'
    ],
  },
  json: { '~standard': type({ 'email?': 'string' })['~standard'] },
  response: { '~standard': UserResponseSchema['~standard'] },
})

export const deleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmailHandler = defineHandler({
  param: {
    '~standard': type({
      offeringId: 'string',
      groupId: type('string').and(/^[0-9a-fA-F]{24}$/),
      userEmail: 'string.email',
    })['~standard'],
  },
})

export const getOfferingsOfferingIdLearnersPendingSubmissionHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  query: { '~standard': type({ 'days?': 'string' })['~standard'] },
  response: { '~standard': type(AssessmentPendingSubmissionSchema).array()['~standard'] },
})

export const putOfferingsOfferingIdMetadataCategoryHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  json: { '~standard': type({ 'category?': 'string', '+': 'reject' })['~standard'] },
  response: { '~standard': OfferingMetadataResponseSchema['~standard'] },
})

export const putOfferingsOfferingIdMetadataLevelHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  json: { '~standard': type({ 'level?': 'string', '+': 'reject' })['~standard'] },
  response: { '~standard': OfferingMetadataResponseSchema['~standard'] },
})

export const putOfferingsOfferingIdMetadataTagsHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  json: { '~standard': type({ 'tags?': 'string[]', '+': 'reject' })['~standard'] },
  response: { '~standard': OfferingMetadataResponseSchema['~standard'] },
})

export const putOfferingsOfferingIdMetadataTopicHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  json: { '~standard': type({ 'topic?': 'string', '+': 'reject' })['~standard'] },
  response: { '~standard': OfferingMetadataResponseSchema['~standard'] },
})

export const getOfferingsOfferingIdUsersHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'facilitators?': "'true' | 'false'",
      'learners?': "'true' | 'false'",
      'markers?': "'true' | 'false'",
    })['~standard'],
  },
  response: { '~standard': type(OfferingUserResponseSchema).array()['~standard'] },
})

export const postOfferingsOfferingIdUsersHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string' })['~standard'] },
  json: { '~standard': type(OfferingUserSchema).array()['~standard'] },
  response: {
    '~standard': type(type(OfferingUserAddResponseSchema).array()).or(
      type(type(OfferingUserAddResponseSchema).or(ErrorSchema)).array(),
    )['~standard'],
  },
})

export const getOfferingsOfferingIdUsersMarkerEmailMarksHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', markerEmail: 'string' })['~standard'] },
  response: { '~standard': type(OfferingUserSchema).array()['~standard'] },
})

export const postOfferingsOfferingIdUsersMarkerEmailMarksHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', markerEmail: 'string' })['~standard'] },
  json: { '~standard': type('string[]')['~standard'] },
  response: { '~standard': type(OfferingUserSchema).array()['~standard'] },
})

export const deleteOfferingsOfferingIdUsersMarkerEmailMarksHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', markerEmail: 'string' })['~standard'] },
  json: { '~standard': type('string[]')['~standard'] },
  response: { '~standard': type(OfferingUserSchema).array()['~standard'] },
})

export const deleteOfferingsOfferingIdUsersUserEmailHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', userEmail: 'string.email' })['~standard'] },
})

export const deleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentIdHandler = defineHandler({
  param: {
    '~standard': type({ offeringId: 'string', userEmail: 'string.email', assessmentId: 'string' })[
      '~standard'
    ],
  },
})

export const postOfferingsOfferingIdUsersUserEmailBadgesAwardHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', userEmail: 'string.email' })['~standard'] },
  response: { '~standard': AwardedResponseSchema['~standard'] },
})

export const getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseHandler = defineHandler({
  param: { '~standard': type({ offeringId: 'string', userEmail: 'string.email' })['~standard'] },
  response: { '~standard': type(AssignmentsSchema).array()['~standard'] },
})

export const getOrgHandler = defineHandler({
  response: { '~standard': OrgResponseSchema['~standard'] },
})

export const postUsersHandler = defineHandler({
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserResponseSchema['~standard'] },
})

export const getUsersAllProgressHandler = defineHandler({
  query: {
    '~standard': type({ '$top?': 'string', '$orderby?': 'string', '$filter?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'data?': type({ 'progress?': type(LearnerResponseSchema).array() }),
      'top?': 'number.integer',
    })['~standard'],
  },
})

export const getUsersUserEmailHandler = defineHandler({
  param: { '~standard': type({ userEmail: 'string.email' })['~standard'] },
  response: { '~standard': UserResponseSchema['~standard'] },
})

export const patchUsersUserEmailHandler = defineHandler({
  param: { '~standard': type({ userEmail: 'string.email' })['~standard'] },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserResponseSchema['~standard'] },
})

export const getUsersUserEmailBadgesHandler = defineHandler({
  param: { '~standard': type({ userEmail: 'string.email' })['~standard'] },
  response: { '~standard': type(UserBadgeSchema).array()['~standard'] },
})

export const postUsersUserEmailInviteEmailHandler = defineHandler({
  param: { '~standard': type({ userEmail: 'string.email' })['~standard'] },
})

export const getUsersUserEmailOfferingsHandler = defineHandler({
  param: { '~standard': type({ userEmail: 'string.email' })['~standard'] },
  response: { '~standard': type(OfferingMetadataResponseSchema).array()['~standard'] },
})

export const postUsersUserEmailOfferingsHandler = defineHandler({
  param: { '~standard': type({ userEmail: 'string.email' })['~standard'] },
  json: { '~standard': type('string[]')['~standard'] },
  response: { '~standard': type(OfferingMetadataResponseSchema).array()['~standard'] },
})

export const getUsersUserEmailOfferingsOfferingIdProgressHandler = defineHandler({
  param: { '~standard': type({ userEmail: 'string.email', offeringId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'completion?': 'string',
      'email?': 'string',
      'firstName?': 'string',
      'id?': 'string',
      'lastName?': 'string',
    })['~standard'],
  },
})

export const postUsersUserEmailPermissionsPermissionNameHandler = defineHandler({
  param: {
    '~standard': type({ userEmail: 'string.email', permissionName: "'builder' | 'manager'" })[
      '~standard'
    ],
  },
  response: { '~standard': UserResponseSchema['~standard'] },
})

export const getUsersUserEmailProgressHandler = defineHandler({
  param: { '~standard': type({ userEmail: 'string.email' })['~standard'] },
  response: { '~standard': LearnerResponseSchema['~standard'] },
})

export const putUsersUserEmailSuspendHandler = defineHandler({
  param: { '~standard': type({ userEmail: 'string.email' })['~standard'] },
  json: { '~standard': SuspendedRequestSchema['~standard'] },
})

export const patchUsersUserEmailTransferHandler = defineHandler({
  param: { '~standard': type({ userEmail: 'string.email' })['~standard'] },
  json: { '~standard': TransferRequestSchema['~standard'] },
})
