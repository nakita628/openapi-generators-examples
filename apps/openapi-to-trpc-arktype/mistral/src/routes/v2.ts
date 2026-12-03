import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AliasListSchema,
  CreatePromptRequestSchema,
  CreatePromptVersionResponseSchema,
  CreateSkillRequestSchema,
  CreateSkillVersionResponseSchema,
  DeletePromptResponseSchema,
  DeleteSkillResponseSchema,
  ListPromptVersionsResponseSchema,
  ListPromptsResponseSchema,
  ListSkillVersionsResponseSchema,
  ListSkillsResponseSchema,
  ListSortDirectionSchema,
  ListSortFieldSchema,
  PromptDefinitionSchema,
  PromptSchema,
  RegistrySharingScopeSchema,
  ShareRelationSchema,
  SkillDefinitionSchema,
  SkillSchema,
  VoiceGenderSchema,
  VoiceKindSchema,
  VoiceListPageSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Prompts: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
        'alias?': 'string',
        'fields?': 'string[]',
        'sort.field?': ListSortFieldSchema.describe('Defaults to created_at when omitted.'),
        'sort.direction?': ListSortDirectionSchema.describe(
          'Defaults to descending for timestamp fields and ascending for text fields.',
        ),
        'sort_by?': type('string').describe(
          'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
        ),
        'sort_direction?': type('string').describe(
          'REST-friendly alias for sort.direction. Supported values: asc, desc.',
        ),
      }),
    )
    .output(ListPromptsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Prompts: t.procedure
    .input(CreatePromptRequestSchema)
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PromptsPromptId: t.procedure
    .input(
      type({
        prompt_id: 'string',
        'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'alias?': 'string',
        'fields?': 'string[]',
      }),
    )
    .output(PromptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PromptsPromptId: t.procedure
    .input(type({ prompt_id: 'string' }))
    .output(DeletePromptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PromptsPromptId: t.procedure
    .input(
      type({
        prompt_id: 'string',
        'title?': type('string | null').describe('Display title.'),
        'description?': type('string | null').describe('Display description.'),
        'sharingScope?': type(RegistrySharingScopeSchema)
          .or('null')
          .describe('Registry sharing scope.'),
        'workspaceRelation?': type(ShareRelationSchema)
          .or('null')
          .describe(
            "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
          ),
      }),
    )
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PromptsPromptIdVersions: t.procedure
    .input(type({ prompt_id: 'string' }))
    .output(ListPromptVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PromptsPromptIdVersions: t.procedure
    .input(
      type({
        prompt_id: 'string',
        definition: PromptDefinitionSchema,
        'notes?': type('string | null').describe('Notes for this version.'),
        'aliases?': type('string[]').describe('Aliases pointing to this version.'),
      }),
    )
    .output(CreatePromptVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PromptsPromptIdVersionsVersion: t.procedure
    .input(
      type({
        prompt_id: 'string',
        version: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': 'string[]',
      }),
    )
    .output(PromptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PromptsPromptIdVersionsVersion: t.procedure
    .input(
      type({
        prompt_id: 'string',
        version: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'notes?': type('string | null').describe('Notes for this version.'),
        'aliases?': AliasListSchema.describe('Aliases pointing to this version.'),
      }),
    )
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Skills: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
        'alias?': 'string',
        'fields?': type('string[]').describe(
          'Projection over each listed Skill. definition.description is the only definition path a list accepts; body and assets are read one skill at a time with GetSkill.',
        ),
        'sort.field?': ListSortFieldSchema.describe('Defaults to created_at when omitted.'),
        'sort.direction?': ListSortDirectionSchema.describe(
          'Defaults to descending for timestamp fields and ascending for text fields.',
        ),
        'sort_by?': type('string').describe(
          'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
        ),
        'sort_direction?': type('string').describe(
          'REST-friendly alias for sort.direction. Supported values: asc, desc.',
        ),
      }),
    )
    .output(ListSkillsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Skills: t.procedure
    .input(CreateSkillRequestSchema)
    .output(SkillSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SkillsSkillId: t.procedure
    .input(
      type({
        skill_id: 'string',
        'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'alias?': 'string',
        'fields?': 'string[]',
      }),
    )
    .output(SkillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SkillsSkillId: t.procedure
    .input(type({ skill_id: 'string' }))
    .output(DeleteSkillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SkillsSkillId: t.procedure
    .input(
      type({
        skill_id: 'string',
        'sharingScope?': type(RegistrySharingScopeSchema)
          .or('null')
          .describe('Registry sharing scope.'),
        'workspaceRelation?': type(ShareRelationSchema)
          .or('null')
          .describe(
            "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
          ),
      }),
    )
    .output(SkillSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SkillsSkillIdVersions: t.procedure
    .input(type({ skill_id: 'string' }))
    .output(ListSkillVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SkillsSkillIdVersions: t.procedure
    .input(
      type({
        skill_id: 'string',
        definition: SkillDefinitionSchema,
        'notes?': type('string | null').describe('Notes for this version.'),
        'aliases?': type('string[]').describe('Aliases pointing to this version.'),
      }),
    )
    .output(CreateSkillVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SkillsSkillIdVersionsVersion: t.procedure
    .input(
      type({
        skill_id: 'string',
        version: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': 'string[]',
      }),
    )
    .output(SkillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SkillsSkillIdVersionsVersion: t.procedure
    .input(
      type({
        skill_id: 'string',
        version: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'notes?': type('string | null').describe('Notes for this version.'),
        'aliases?': AliasListSchema.describe('Aliases pointing to this version.'),
      }),
    )
    .output(SkillSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioVoices: t.procedure
    .input(
      type({
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of voices to return',
        ),
        'page_token?': type('string | null').describe(
          'Cursor returned as next_page_token by the previous page',
        ),
        'type?': type("'all' | 'custom' | 'preset'").describe(
          'Filter the voices between customs and presets',
        ),
        'gender?': type(type(type(VoiceGenderSchema).array()).and(type('unknown[] <= 3')))
          .or('null')
          .describe('Keep voices matching any of these genders'),
        'language?': type(
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'),
              ),
            ).array(),
          ).and(type('unknown[] <= 16')),
        )
          .or('null')
          .describe('Keep voices supporting any of these languages'),
        'query?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe('Case-insensitive match on voice name'),
        'kind?': type(VoiceKindSchema)
          .or('null')
          .describe('Keep voices cloned with this technology'),
      }),
    )
    .output(VoiceListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
