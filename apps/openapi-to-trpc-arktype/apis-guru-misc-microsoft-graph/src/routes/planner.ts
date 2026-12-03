import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
  MicrosoftGraphPlannerBucketCollectionResponseSchema,
  MicrosoftGraphPlannerBucketSchema,
  MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
  MicrosoftGraphPlannerPlanCollectionResponseSchema,
  MicrosoftGraphPlannerPlanDetailsSchema,
  MicrosoftGraphPlannerPlanSchema,
  MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
  MicrosoftGraphPlannerSchema,
  MicrosoftGraphPlannerTaskCollectionResponseSchema,
  MicrosoftGraphPlannerTaskDetailsSchema,
  MicrosoftGraphPlannerTaskSchema,
} from '../components'

const t = initTRPC.create()

export const plannerRouter = t.router({
  getPlanner: t.procedure
    .input(
      type({
        '$select?': type("'id' | 'buckets' | 'plans' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'buckets' | 'plans' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPlannerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlanner: t.procedure
    .input(MicrosoftGraphPlannerSchema)
    .output(MicrosoftGraphPlannerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBuckets: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'name' | 'name desc' | 'orderHint' | 'orderHint desc' | 'planId' | 'planId desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'name' | 'orderHint' | 'planId' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPlannerBucketCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerBuckets: t.procedure
    .input(MicrosoftGraphPlannerBucketSchema)
    .output(MicrosoftGraphPlannerBucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketId: t.procedure
    .input(
      type({
        'plannerBucket-id': 'string',
        '$select?': type("'id' | 'name' | 'orderHint' | 'planId' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPlannerBucketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketId: t.procedure
    .input(type({ 'plannerBucket-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketId: t.procedure
    .input(type({ 'plannerBucket-id': 'string', body: MicrosoftGraphPlannerBucketSchema }))
    .output(MicrosoftGraphPlannerBucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasks: t.procedure
    .input(
      type({
        'plannerBucket-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'activeChecklistItemCount',
            'activeChecklistItemCount desc',
            'appliedCategories',
            'appliedCategories desc',
            'assigneePriority',
            'assigneePriority desc',
            'assignments',
            'assignments desc',
            'bucketId',
            'bucketId desc',
            'checklistItemCount',
            'checklistItemCount desc',
            'completedBy',
            'completedBy desc',
            'completedDateTime',
            'completedDateTime desc',
            'conversationThreadId',
            'conversationThreadId desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'dueDateTime',
            'dueDateTime desc',
            'hasDescription',
            'hasDescription desc',
            'orderHint',
            'orderHint desc',
            'percentComplete',
            'percentComplete desc',
            'planId',
            'planId desc',
            'previewType',
            'previewType desc',
            'priority',
            'priority desc',
            'referenceCount',
            'referenceCount desc',
            'startDateTime',
            'startDateTime desc',
            'title',
            'title desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'activeChecklistItemCount',
            'appliedCategories',
            'assigneePriority',
            'assignments',
            'bucketId',
            'checklistItemCount',
            'completedBy',
            'completedDateTime',
            'conversationThreadId',
            'createdBy',
            'createdDateTime',
            'dueDateTime',
            'hasDescription',
            'orderHint',
            'percentComplete',
            'planId',
            'previewType',
            'priority',
            'referenceCount',
            'startDateTime',
            'title',
            'assignedToTaskBoardFormat',
            'bucketTaskBoardFormat',
            'details',
            'progressTaskBoardFormat',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignedToTaskBoardFormat' | 'bucketTaskBoardFormat' | 'details' | 'progressTaskBoardFormat'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPlannerTaskCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerBucketsPlannerBucketIdTasks: t.procedure
    .input(type({ 'plannerBucket-id': 'string', body: MicrosoftGraphPlannerTaskSchema }))
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksCount: t.procedure
    .input(type({ 'plannerBucket-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      type({
        'plannerBucket-id': 'string',
        'plannerTask-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'activeChecklistItemCount',
            'appliedCategories',
            'assigneePriority',
            'assignments',
            'bucketId',
            'checklistItemCount',
            'completedBy',
            'completedDateTime',
            'conversationThreadId',
            'createdBy',
            'createdDateTime',
            'dueDateTime',
            'hasDescription',
            'orderHint',
            'percentComplete',
            'planId',
            'previewType',
            'priority',
            'referenceCount',
            'startDateTime',
            'title',
            'assignedToTaskBoardFormat',
            'bucketTaskBoardFormat',
            'details',
            'progressTaskBoardFormat',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignedToTaskBoardFormat' | 'bucketTaskBoardFormat' | 'details' | 'progressTaskBoardFormat'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(type({ 'plannerBucket-id': 'string', 'plannerTask-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      type({
        'plannerBucket-id': 'string',
        'plannerTask-id': 'string',
        body: MicrosoftGraphPlannerTaskSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerBucket-id': 'string',
        'plannerTask-id': 'string',
        '$select?': type("'id' | 'orderHintsByAssignee' | 'unassignedOrderHint'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(type({ 'plannerBucket-id': 'string', 'plannerTask-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerBucket-id': 'string',
        'plannerTask-id': 'string',
        body: MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerBucket-id': 'string',
        'plannerTask-id': 'string',
        '$select?': type("'id' | 'orderHint'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(type({ 'plannerBucket-id': 'string', 'plannerTask-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerBucket-id': 'string',
        'plannerTask-id': 'string',
        body: MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      type({
        'plannerBucket-id': 'string',
        'plannerTask-id': 'string',
        '$select?': type("'id' | 'checklist' | 'description' | 'previewType' | 'references'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(type({ 'plannerBucket-id': 'string', 'plannerTask-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      type({
        'plannerBucket-id': 'string',
        'plannerTask-id': 'string',
        body: MicrosoftGraphPlannerTaskDetailsSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerBucket-id': 'string',
        'plannerTask-id': 'string',
        '$select?': type("'id' | 'orderHint'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(type({ 'plannerBucket-id': 'string', 'plannerTask-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerBucket-id': 'string',
        'plannerTask-id': 'string',
        body: MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlans: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'container' | 'container desc' | 'createdBy' | 'createdBy desc' | 'createdDateTime' | 'createdDateTime desc' | 'owner' | 'owner desc' | 'title' | 'title desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'container' | 'createdBy' | 'createdDateTime' | 'owner' | 'title' | 'buckets' | 'details' | 'tasks'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'buckets' | 'details' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPlannerPlanCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerPlans: t.procedure
    .input(MicrosoftGraphPlannerPlanSchema)
    .output(MicrosoftGraphPlannerPlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanId: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        '$select?': type(
          "'id' | 'container' | 'createdBy' | 'createdDateTime' | 'owner' | 'title' | 'buckets' | 'details' | 'tasks'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'buckets' | 'details' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPlannerPlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanId: t.procedure
    .input(type({ 'plannerPlan-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanId: t.procedure
    .input(type({ 'plannerPlan-id': 'string', body: MicrosoftGraphPlannerPlanSchema }))
    .output(MicrosoftGraphPlannerPlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBuckets: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'name' | 'name desc' | 'orderHint' | 'orderHint desc' | 'planId' | 'planId desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'name' | 'orderHint' | 'planId' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPlannerBucketCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerPlansPlannerPlanIdBuckets: t.procedure
    .input(type({ 'plannerPlan-id': 'string', body: MicrosoftGraphPlannerBucketSchema }))
    .output(MicrosoftGraphPlannerBucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsCount: t.procedure
    .input(type({ 'plannerPlan-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketId: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerBucket-id': 'string',
        '$select?': type("'id' | 'name' | 'orderHint' | 'planId' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPlannerBucketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketId: t.procedure
    .input(type({ 'plannerPlan-id': 'string', 'plannerBucket-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketId: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerBucket-id': 'string',
        body: MicrosoftGraphPlannerBucketSchema,
      }),
    )
    .output(MicrosoftGraphPlannerBucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasks: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerBucket-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'activeChecklistItemCount',
            'activeChecklistItemCount desc',
            'appliedCategories',
            'appliedCategories desc',
            'assigneePriority',
            'assigneePriority desc',
            'assignments',
            'assignments desc',
            'bucketId',
            'bucketId desc',
            'checklistItemCount',
            'checklistItemCount desc',
            'completedBy',
            'completedBy desc',
            'completedDateTime',
            'completedDateTime desc',
            'conversationThreadId',
            'conversationThreadId desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'dueDateTime',
            'dueDateTime desc',
            'hasDescription',
            'hasDescription desc',
            'orderHint',
            'orderHint desc',
            'percentComplete',
            'percentComplete desc',
            'planId',
            'planId desc',
            'previewType',
            'previewType desc',
            'priority',
            'priority desc',
            'referenceCount',
            'referenceCount desc',
            'startDateTime',
            'startDateTime desc',
            'title',
            'title desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'activeChecklistItemCount',
            'appliedCategories',
            'assigneePriority',
            'assignments',
            'bucketId',
            'checklistItemCount',
            'completedBy',
            'completedDateTime',
            'conversationThreadId',
            'createdBy',
            'createdDateTime',
            'dueDateTime',
            'hasDescription',
            'orderHint',
            'percentComplete',
            'planId',
            'previewType',
            'priority',
            'referenceCount',
            'startDateTime',
            'title',
            'assignedToTaskBoardFormat',
            'bucketTaskBoardFormat',
            'details',
            'progressTaskBoardFormat',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignedToTaskBoardFormat' | 'bucketTaskBoardFormat' | 'details' | 'progressTaskBoardFormat'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPlannerTaskCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasks: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerBucket-id': 'string',
        body: MicrosoftGraphPlannerTaskSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksCount: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerBucket-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerBucket-id': 'string',
        'plannerTask-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'activeChecklistItemCount',
            'appliedCategories',
            'assigneePriority',
            'assignments',
            'bucketId',
            'checklistItemCount',
            'completedBy',
            'completedDateTime',
            'conversationThreadId',
            'createdBy',
            'createdDateTime',
            'dueDateTime',
            'hasDescription',
            'orderHint',
            'percentComplete',
            'planId',
            'previewType',
            'priority',
            'referenceCount',
            'startDateTime',
            'title',
            'assignedToTaskBoardFormat',
            'bucketTaskBoardFormat',
            'details',
            'progressTaskBoardFormat',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignedToTaskBoardFormat' | 'bucketTaskBoardFormat' | 'details' | 'progressTaskBoardFormat'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerBucket-id': 'string',
        'plannerTask-id': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerBucket-id': 'string',
        'plannerTask-id': 'string',
        body: MicrosoftGraphPlannerTaskSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat:
    t.procedure
      .input(
        type({
          'plannerPlan-id': 'string',
          'plannerBucket-id': 'string',
          'plannerTask-id': 'string',
          '$select?': type("'id' | 'orderHintsByAssignee' | 'unassignedOrderHint'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat:
    t.procedure
      .input(
        type({
          'plannerPlan-id': 'string',
          'plannerBucket-id': 'string',
          'plannerTask-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat:
    t.procedure
      .input(
        type({
          'plannerPlan-id': 'string',
          'plannerBucket-id': 'string',
          'plannerTask-id': 'string',
          body: MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
        }),
      )
      .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat:
    t.procedure
      .input(
        type({
          'plannerPlan-id': 'string',
          'plannerBucket-id': 'string',
          'plannerTask-id': 'string',
          '$select?': type("'id' | 'orderHint'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat:
    t.procedure
      .input(
        type({
          'plannerPlan-id': 'string',
          'plannerBucket-id': 'string',
          'plannerTask-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat:
    t.procedure
      .input(
        type({
          'plannerPlan-id': 'string',
          'plannerBucket-id': 'string',
          'plannerTask-id': 'string',
          body: MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
        }),
      )
      .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerBucket-id': 'string',
        'plannerTask-id': 'string',
        '$select?': type("'id' | 'checklist' | 'description' | 'previewType' | 'references'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerBucket-id': 'string',
        'plannerTask-id': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerBucket-id': 'string',
        'plannerTask-id': 'string',
        body: MicrosoftGraphPlannerTaskDetailsSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat:
    t.procedure
      .input(
        type({
          'plannerPlan-id': 'string',
          'plannerBucket-id': 'string',
          'plannerTask-id': 'string',
          '$select?': type("'id' | 'orderHint'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat:
    t.procedure
      .input(
        type({
          'plannerPlan-id': 'string',
          'plannerBucket-id': 'string',
          'plannerTask-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat:
    t.procedure
      .input(
        type({
          'plannerPlan-id': 'string',
          'plannerBucket-id': 'string',
          'plannerTask-id': 'string',
          body: MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
        }),
      )
      .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPlannerPlansPlannerPlanIdDetails: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        '$select?': type("'id' | 'categoryDescriptions' | 'sharedWith'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPlannerPlanDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdDetails: t.procedure
    .input(type({ 'plannerPlan-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdDetails: t.procedure
    .input(type({ 'plannerPlan-id': 'string', body: MicrosoftGraphPlannerPlanDetailsSchema }))
    .output(MicrosoftGraphPlannerPlanDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasks: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'activeChecklistItemCount',
            'activeChecklistItemCount desc',
            'appliedCategories',
            'appliedCategories desc',
            'assigneePriority',
            'assigneePriority desc',
            'assignments',
            'assignments desc',
            'bucketId',
            'bucketId desc',
            'checklistItemCount',
            'checklistItemCount desc',
            'completedBy',
            'completedBy desc',
            'completedDateTime',
            'completedDateTime desc',
            'conversationThreadId',
            'conversationThreadId desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'dueDateTime',
            'dueDateTime desc',
            'hasDescription',
            'hasDescription desc',
            'orderHint',
            'orderHint desc',
            'percentComplete',
            'percentComplete desc',
            'planId',
            'planId desc',
            'previewType',
            'previewType desc',
            'priority',
            'priority desc',
            'referenceCount',
            'referenceCount desc',
            'startDateTime',
            'startDateTime desc',
            'title',
            'title desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'activeChecklistItemCount',
            'appliedCategories',
            'assigneePriority',
            'assignments',
            'bucketId',
            'checklistItemCount',
            'completedBy',
            'completedDateTime',
            'conversationThreadId',
            'createdBy',
            'createdDateTime',
            'dueDateTime',
            'hasDescription',
            'orderHint',
            'percentComplete',
            'planId',
            'previewType',
            'priority',
            'referenceCount',
            'startDateTime',
            'title',
            'assignedToTaskBoardFormat',
            'bucketTaskBoardFormat',
            'details',
            'progressTaskBoardFormat',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignedToTaskBoardFormat' | 'bucketTaskBoardFormat' | 'details' | 'progressTaskBoardFormat'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPlannerTaskCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerPlansPlannerPlanIdTasks: t.procedure
    .input(type({ 'plannerPlan-id': 'string', body: MicrosoftGraphPlannerTaskSchema }))
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksCount: t.procedure
    .input(type({ 'plannerPlan-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskId: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerTask-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'activeChecklistItemCount',
            'appliedCategories',
            'assigneePriority',
            'assignments',
            'bucketId',
            'checklistItemCount',
            'completedBy',
            'completedDateTime',
            'conversationThreadId',
            'createdBy',
            'createdDateTime',
            'dueDateTime',
            'hasDescription',
            'orderHint',
            'percentComplete',
            'planId',
            'previewType',
            'priority',
            'referenceCount',
            'startDateTime',
            'title',
            'assignedToTaskBoardFormat',
            'bucketTaskBoardFormat',
            'details',
            'progressTaskBoardFormat',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignedToTaskBoardFormat' | 'bucketTaskBoardFormat' | 'details' | 'progressTaskBoardFormat'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskId: t.procedure
    .input(type({ 'plannerPlan-id': 'string', 'plannerTask-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskId: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerTask-id': 'string',
        body: MicrosoftGraphPlannerTaskSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerTask-id': 'string',
        '$select?': type("'id' | 'orderHintsByAssignee' | 'unassignedOrderHint'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(type({ 'plannerPlan-id': 'string', 'plannerTask-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerTask-id': 'string',
        body: MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerTask-id': 'string',
        '$select?': type("'id' | 'orderHint'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(type({ 'plannerPlan-id': 'string', 'plannerTask-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerTask-id': 'string',
        body: MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerTask-id': 'string',
        '$select?': type("'id' | 'checklist' | 'description' | 'previewType' | 'references'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails: t.procedure
    .input(type({ 'plannerPlan-id': 'string', 'plannerTask-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerTask-id': 'string',
        body: MicrosoftGraphPlannerTaskDetailsSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerTask-id': 'string',
        '$select?': type("'id' | 'orderHint'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(type({ 'plannerPlan-id': 'string', 'plannerTask-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerPlan-id': 'string',
        'plannerTask-id': 'string',
        body: MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasks: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'activeChecklistItemCount',
            'activeChecklistItemCount desc',
            'appliedCategories',
            'appliedCategories desc',
            'assigneePriority',
            'assigneePriority desc',
            'assignments',
            'assignments desc',
            'bucketId',
            'bucketId desc',
            'checklistItemCount',
            'checklistItemCount desc',
            'completedBy',
            'completedBy desc',
            'completedDateTime',
            'completedDateTime desc',
            'conversationThreadId',
            'conversationThreadId desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'dueDateTime',
            'dueDateTime desc',
            'hasDescription',
            'hasDescription desc',
            'orderHint',
            'orderHint desc',
            'percentComplete',
            'percentComplete desc',
            'planId',
            'planId desc',
            'previewType',
            'previewType desc',
            'priority',
            'priority desc',
            'referenceCount',
            'referenceCount desc',
            'startDateTime',
            'startDateTime desc',
            'title',
            'title desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'activeChecklistItemCount',
            'appliedCategories',
            'assigneePriority',
            'assignments',
            'bucketId',
            'checklistItemCount',
            'completedBy',
            'completedDateTime',
            'conversationThreadId',
            'createdBy',
            'createdDateTime',
            'dueDateTime',
            'hasDescription',
            'orderHint',
            'percentComplete',
            'planId',
            'previewType',
            'priority',
            'referenceCount',
            'startDateTime',
            'title',
            'assignedToTaskBoardFormat',
            'bucketTaskBoardFormat',
            'details',
            'progressTaskBoardFormat',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignedToTaskBoardFormat' | 'bucketTaskBoardFormat' | 'details' | 'progressTaskBoardFormat'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPlannerTaskCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerTasks: t.procedure
    .input(MicrosoftGraphPlannerTaskSchema)
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskId: t.procedure
    .input(
      type({
        'plannerTask-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'activeChecklistItemCount',
            'appliedCategories',
            'assigneePriority',
            'assignments',
            'bucketId',
            'checklistItemCount',
            'completedBy',
            'completedDateTime',
            'conversationThreadId',
            'createdBy',
            'createdDateTime',
            'dueDateTime',
            'hasDescription',
            'orderHint',
            'percentComplete',
            'planId',
            'previewType',
            'priority',
            'referenceCount',
            'startDateTime',
            'title',
            'assignedToTaskBoardFormat',
            'bucketTaskBoardFormat',
            'details',
            'progressTaskBoardFormat',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignedToTaskBoardFormat' | 'bucketTaskBoardFormat' | 'details' | 'progressTaskBoardFormat'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskId: t.procedure
    .input(type({ 'plannerTask-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskId: t.procedure
    .input(type({ 'plannerTask-id': 'string', body: MicrosoftGraphPlannerTaskSchema }))
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerTask-id': 'string',
        '$select?': type("'id' | 'orderHintsByAssignee' | 'unassignedOrderHint'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(type({ 'plannerTask-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerTask-id': 'string',
        body: MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerTask-id': 'string',
        '$select?': type("'id' | 'orderHint'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(type({ 'plannerTask-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerTask-id': 'string',
        body: MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskIdDetails: t.procedure
    .input(
      type({
        'plannerTask-id': 'string',
        '$select?': type("'id' | 'checklist' | 'description' | 'previewType' | 'references'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskIdDetails: t.procedure
    .input(type({ 'plannerTask-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskIdDetails: t.procedure
    .input(type({ 'plannerTask-id': 'string', body: MicrosoftGraphPlannerTaskDetailsSchema }))
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerTask-id': 'string',
        '$select?': type("'id' | 'orderHint'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(type({ 'plannerTask-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      type({
        'plannerTask-id': 'string',
        body: MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
