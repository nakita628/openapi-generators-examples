import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EventSchema,
  MessageSchema,
  SessionSchema,
  StatusSchema,
  StoryCollaboratorSchema,
  StorySchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(type({ 'include_relationships?': 'boolean', 'include_outline?': 'boolean' }))
    .output(type(StorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post: t.procedure
    .input(type({ 'include_outline?': 'boolean', 'outline?': 'string' }))
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include_relationships?': 'boolean',
        'include_outline?': 'boolean',
        'full?': 'boolean',
        'refresh_cache?': 'boolean',
      }),
    )
    .output(StorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putId: t.procedure
    .input(type({ id: 'string.uuid', 'include_outline?': 'boolean', body: StorySchema }))
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdAnalytics: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type('string').describe('html document with reveal.js presenation of story'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdCollaborators: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(StoryCollaboratorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdCollaborators: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'collaborator_type?': 'string',
        'user_email?': 'string',
        'user_id?': 'string.uuid',
      }),
    )
    .output(StoryCollaboratorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontype: t.procedure
    .input(
      type({
        id: 'string.uuid',
        story_collaborator_userid: 'string.uuid',
        permissiontype: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdCollaboratorsInactive: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'action?': 'string',
        'lead_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'user_id?': 'string.uuid',
      }),
    )
    .output(StoryCollaboratorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdCollaboratorsStoryCollaboratorUserid: t.procedure
    .input(type({ id: 'string.uuid', story_collaborator_userid: 'string.uuid' }))
    .output(StoryCollaboratorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIdCollaboratorsStoryCollaboratorUserid: t.procedure
    .input(
      type({
        id: 'string.uuid',
        story_collaborator_userid: 'string.uuid',
        body: StoryCollaboratorSchema,
      }),
    )
    .output(StoryCollaboratorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdCollaboratorsStoryCollaboratorUserid: t.procedure
    .input(type({ id: 'string.uuid', story_collaborator_userid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdEvents: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(EventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdEvents: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'action?': "'create' | 'fire' | 'change' | 'delete'",
        'action_params?': 'unknown',
        'name?': 'string | null',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdFile: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'replace_existing?': 'boolean',
        'obsolete_id?': 'string.uuid',
        'include_outline?': 'boolean',
      }),
    )
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdFileOoxmlAutomationId: t.procedure
    .input(type({ id: 'string.uuid', ooxml_automation_id: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdFileOoxmlAutomationId: t.procedure
    .input(type({ id: 'string.uuid', ooxml_automation_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdMessages: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(MessageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdMessages: t.procedure.input(type({ id: 'string.uuid', body: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdOutline: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdOutline: t.procedure.input(type({ id: 'string.uuid', body: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdPublic: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type('string').describe('html document with reveal.js presenation of story'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdReveal: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type('string').describe('html document with reveal.js presenation of story'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdSessions: t.procedure
    .input(type({ id: 'string.uuid', 'include_relationships?': 'boolean' }))
    .output(type(SessionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdSessions: t.procedure
    .input(type({ id: 'string.uuid', 'collaboratorUserId?': 'string.uuid', 'host?': 'string' }))
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdStatus: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(StatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
