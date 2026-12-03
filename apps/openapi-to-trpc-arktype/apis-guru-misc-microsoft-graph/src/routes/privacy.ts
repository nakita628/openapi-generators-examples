import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphAuthoredNoteCollectionResponseSchema,
  MicrosoftGraphAuthoredNoteSchema,
  MicrosoftGraphPrivacySchema,
  MicrosoftGraphSubjectRightsRequestCollectionResponseSchema,
  MicrosoftGraphSubjectRightsRequestSchema,
  MicrosoftGraphTeamSchema,
} from '../components'

const t = initTRPC.create()

export const privacyRouter = t.router({
  getPrivacy: t.procedure
    .input(
      type({
        '$select?': type("'subjectRightsRequests'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*' | 'subjectRightsRequests'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrivacySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrivacy: t.procedure
    .input(MicrosoftGraphPrivacySchema)
    .output(MicrosoftGraphPrivacySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequests: t.procedure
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
            'assignedTo',
            'assignedTo desc',
            'closedDateTime',
            'closedDateTime desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'dataSubject',
            'dataSubject desc',
            'dataSubjectType',
            'dataSubjectType desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'history',
            'history desc',
            'insight',
            'insight desc',
            'internalDueDateTime',
            'internalDueDateTime desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'regulations',
            'regulations desc',
            'stages',
            'stages desc',
            'status',
            'status desc',
            'type',
            'type desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'assignedTo',
            'closedDateTime',
            'createdBy',
            'createdDateTime',
            'dataSubject',
            'dataSubjectType',
            'description',
            'displayName',
            'history',
            'insight',
            'internalDueDateTime',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'regulations',
            'stages',
            'status',
            'type',
            'notes',
            'team',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'notes' | 'team'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSubjectRightsRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrivacySubjectRightsRequests: t.procedure
    .input(MicrosoftGraphSubjectRightsRequestSchema)
    .output(MicrosoftGraphSubjectRightsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestId: t.procedure
    .input(
      type({
        'subjectRightsRequest-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'assignedTo',
            'closedDateTime',
            'createdBy',
            'createdDateTime',
            'dataSubject',
            'dataSubjectType',
            'description',
            'displayName',
            'history',
            'insight',
            'internalDueDateTime',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'regulations',
            'stages',
            'status',
            'type',
            'notes',
            'team',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'notes' | 'team'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSubjectRightsRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrivacySubjectRightsRequestsSubjectRightsRequestId: t.procedure
    .input(type({ 'subjectRightsRequest-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrivacySubjectRightsRequestsSubjectRightsRequestId: t.procedure
    .input(
      type({ 'subjectRightsRequest-id': 'string', body: MicrosoftGraphSubjectRightsRequestSchema }),
    )
    .output(MicrosoftGraphSubjectRightsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalAttachment: t.procedure
    .input(type({ 'subjectRightsRequest-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalReport: t.procedure
    .input(type({ 'subjectRightsRequest-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotes: t.procedure
    .input(
      type({
        'subjectRightsRequest-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'author' | 'author desc' | 'content' | 'content desc' | 'createdDateTime' | 'createdDateTime desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'author' | 'content' | 'createdDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAuthoredNoteCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrivacySubjectRightsRequestsSubjectRightsRequestIdNotes: t.procedure
    .input(type({ 'subjectRightsRequest-id': 'string', body: MicrosoftGraphAuthoredNoteSchema }))
    .output(MicrosoftGraphAuthoredNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesCount: t.procedure
    .input(
      type({ 'subjectRightsRequest-id': 'string', '$search?': 'string', '$filter?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId: t.procedure
    .input(
      type({
        'subjectRightsRequest-id': 'string',
        'authoredNote-id': 'string',
        '$select?': type("'id' | 'author' | 'content' | 'createdDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAuthoredNoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId: t.procedure
    .input(type({ 'subjectRightsRequest-id': 'string', 'authoredNote-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId: t.procedure
    .input(
      type({
        'subjectRightsRequest-id': 'string',
        'authoredNote-id': 'string',
        body: MicrosoftGraphAuthoredNoteSchema,
      }),
    )
    .output(MicrosoftGraphAuthoredNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdTeam: t.procedure
    .input(
      type({
        'subjectRightsRequest-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'classification',
            'createdDateTime',
            'description',
            'displayName',
            'funSettings',
            'guestSettings',
            'internalId',
            'isArchived',
            'memberSettings',
            'messagingSettings',
            'specialization',
            'summary',
            'tenantId',
            'visibility',
            'webUrl',
            'allChannels',
            'channels',
            'group',
            'incomingChannels',
            'installedApps',
            'members',
            'operations',
            'photo',
            'primaryChannel',
            'tags',
            'template',
            'schedule',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'allChannels' | 'channels' | 'group' | 'incomingChannels' | 'installedApps' | 'members' | 'operations' | 'photo' | 'primaryChannel' | 'tags' | 'template' | 'schedule'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
