import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddCustomFieldSettingRequestSchema,
  AddFollowersRequestSchema,
  AddMembersRequestSchema,
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  JobCompactSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
  ProjectCompactSchema,
  ProjectDuplicateRequestSchema,
  ProjectMembershipCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectSaveAsTemplateRequestSchema,
  ProjectSectionInsertRequestSchema,
  ProjectStatusBaseSchema,
  ProjectStatusCompactSchema,
  ProjectStatusResponseSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveFollowersRequestSchema,
  RemoveMembersRequestSchema,
  SectionCompactSchema,
  SectionRequestSchema,
  SectionResponseSchema,
  TaskCompactSchema,
  TaskCountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
        'workspace?': 'string',
        'team?': 'string',
        'archived?': 'boolean',
      }),
    )
    .output(type({ 'data?': type(ProjectCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(
      type({ 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]', 'data?': ProjectRequestSchema }),
    )
    .output(type({ 'data?': ProjectResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectGid: t.procedure
    .input(type({ project_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }))
    .output(type({ 'data?': ProjectResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectGid: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': ProjectRequestSchema,
      }),
    )
    .output(type({ 'data?': ProjectResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectGid: t.procedure
    .input(type({ project_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectGidAddCustomFieldSetting: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'data?': AddCustomFieldSettingRequestSchema,
      }),
    )
    .output(type({ 'data?': CustomFieldSettingResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectGidAddFollowers: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': AddFollowersRequestSchema,
      }),
    )
    .output(type({ 'data?': ProjectResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectGidAddMembers: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': AddMembersRequestSchema,
      }),
    )
    .output(type({ 'data?': ProjectResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectGidCustomFieldSettings: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(CustomFieldSettingResponseSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectGidDuplicate: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': ProjectDuplicateRequestSchema,
      }),
    )
    .output(type({ 'data?': JobCompactSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectGidProjectBriefs: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': ProjectBriefRequestSchema,
      }),
    )
    .output(type({ 'data?': ProjectBriefResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectGidProjectMemberships: t.procedure
    .input(
      type({
        project_gid: 'string',
        'user?': 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(ProjectMembershipCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectGidProjectStatuses: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(ProjectStatusCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectGidProjectStatuses: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': ProjectStatusBaseSchema,
      }),
    )
    .output(type({ 'data?': ProjectStatusResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectGidRemoveCustomFieldSetting: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'data?': RemoveCustomFieldSettingRequestSchema,
      }),
    )
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectGidRemoveFollowers: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': RemoveFollowersRequestSchema,
      }),
    )
    .output(type({ 'data?': ProjectResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectGidRemoveMembers: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': RemoveMembersRequestSchema,
      }),
    )
    .output(type({ 'data?': ProjectResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectGidSaveAsTemplate: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': ProjectSaveAsTemplateRequestSchema,
      }),
    )
    .output(type({ 'data?': JobCompactSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectGidSections: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(SectionCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectGidSections: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': SectionRequestSchema,
      }),
    )
    .output(type({ 'data?': SectionResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectGidSectionsInsert: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': ProjectSectionInsertRequestSchema,
      }),
    )
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectGidTaskCounts: t.procedure
    .input(
      type({
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': TaskCountResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectGidTasks: t.procedure
    .input(
      type({
        'completed_since?': 'string',
        project_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(TaskCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
