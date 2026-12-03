import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListSortDirectionSchema,
  ListSortFieldSchema,
  ShareRelationSchema,
  RegistrySharingScopeSchema,
  AliasListSchema,
  CreatePromptRequestSchema,
  CreatePromptVersionResponseSchema,
  DeletePromptResponseSchema,
  ListPromptVersionsResponseSchema,
  ListPromptsResponseSchema,
  PromptSchema,
  PromptDefinitionSchema,
  CreateSkillRequestSchema,
  CreateSkillVersionResponseSchema,
  DeleteSkillResponseSchema,
  ListSkillVersionsResponseSchema,
  ListSkillsResponseSchema,
  SkillSchema,
  SkillDefinitionSchema,
  HTTPValidationErrorSchema,
  VoiceGenderSchema,
  VoiceKindSchema,
  VoiceListPageSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/prompts',
    describeRoute({
      tags: ['beta.prompts'],
      summary: 'ListPrompts',
      operationId: 'prompts_list',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListPromptsResponseSchema) } },
        },
      },
      description: 'ListPrompts',
    }),
    validator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'sort.field': ListSortFieldSchema.meta({
          description: 'Defaults to created_at when omitted.',
        }).exactOptional(),
        'sort.direction': ListSortDirectionSchema.meta({
          description: 'Defaults to descending for timestamp fields and ascending for text fields.',
        }).exactOptional(),
        sort_by: z
          .string()
          .meta({
            description:
              'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
          })
          .exactOptional(),
        sort_direction: z
          .string()
          .meta({
            description: 'REST-friendly alias for sort.direction. Supported values: asc, desc.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/prompts',
    describeRoute({
      tags: ['beta.prompts'],
      summary: 'CreatePrompt',
      operationId: 'prompts_create',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PromptSchema) } },
        },
      },
      description: 'CreatePrompt',
    }),
    validator('json', CreatePromptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/prompts/:prompt_id',
    describeRoute({
      tags: ['beta.prompts'],
      summary: 'GetPrompt',
      operationId: 'prompts_get',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PromptSchema) } },
        },
      },
      description: 'GetPrompt',
    }),
    validator('param', z.object({ prompt_id: z.string() })),
    validator(
      'query',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        alias: z.string().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/prompts/:prompt_id',
    describeRoute({
      tags: ['beta.prompts'],
      summary: 'DeletePrompt',
      operationId: 'prompts_delete',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeletePromptResponseSchema) } },
        },
      },
      description: 'DeletePrompt',
    }),
    validator('param', z.object({ prompt_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/prompts/:prompt_id',
    describeRoute({
      tags: ['beta.prompts'],
      summary: 'UpdatePrompt',
      operationId: 'prompts_update',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PromptSchema) } },
        },
      },
      description: 'UpdatePrompt',
    }),
    validator('param', z.object({ prompt_id: z.string() })),
    validator(
      'json',
      z.strictObject({
        title: z.string().nullable().meta({ description: 'Display title.' }).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Display description.' })
          .exactOptional(),
        sharingScope: RegistrySharingScopeSchema.nullable()
          .meta({ description: 'Registry sharing scope.' })
          .exactOptional(),
        workspaceRelation: ShareRelationSchema.nullable()
          .meta({
            description:
              "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/prompts/:prompt_id/versions',
    describeRoute({
      tags: ['beta.prompts'],
      summary: 'ListPromptVersions',
      operationId: 'prompts_list_versions',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListPromptVersionsResponseSchema) } },
        },
      },
      description: 'ListPromptVersions',
    }),
    validator('param', z.object({ prompt_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/prompts/:prompt_id/versions',
    describeRoute({
      tags: ['beta.prompts'],
      summary: 'CreatePromptVersion',
      operationId: 'prompts_create_version',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreatePromptVersionResponseSchema) } },
        },
      },
      description: 'CreatePromptVersion',
    }),
    validator('param', z.object({ prompt_id: z.string() })),
    validator(
      'json',
      z.strictObject({
        definition: PromptDefinitionSchema,
        notes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for this version.' })
          .exactOptional(),
        aliases: z
          .array(z.string())
          .meta({ description: 'Aliases pointing to this version.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/prompts/:prompt_id/versions/:version',
    describeRoute({
      tags: ['beta.prompts'],
      summary: 'GetPromptVersion',
      operationId: 'prompts_get_version',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PromptSchema) } },
        },
      },
      description: 'GetPromptVersion',
    }),
    validator(
      'param',
      z.object({
        prompt_id: z.string(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/prompts/:prompt_id/versions/:version',
    describeRoute({
      tags: ['beta.prompts'],
      summary: 'UpdatePromptVersionMetadata',
      operationId: 'prompts_update_version_metadata',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PromptSchema) } },
        },
      },
      description: 'UpdatePromptVersionMetadata',
    }),
    validator(
      'param',
      z.object({
        prompt_id: z.string(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        notes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for this version.' })
          .exactOptional(),
        aliases: AliasListSchema.meta({
          description: 'Aliases pointing to this version.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/skills',
    describeRoute({
      tags: ['beta.skills'],
      summary: 'ListSkills',
      operationId: 'skills_list',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListSkillsResponseSchema) } },
        },
      },
      description: 'ListSkills',
    }),
    validator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Projection over each listed Skill. definition.description is the only definition path a list accepts; body and assets are read one skill at a time with GetSkill.',
          })
          .exactOptional(),
        'sort.field': ListSortFieldSchema.meta({
          description: 'Defaults to created_at when omitted.',
        }).exactOptional(),
        'sort.direction': ListSortDirectionSchema.meta({
          description: 'Defaults to descending for timestamp fields and ascending for text fields.',
        }).exactOptional(),
        sort_by: z
          .string()
          .meta({
            description:
              'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
          })
          .exactOptional(),
        sort_direction: z
          .string()
          .meta({
            description: 'REST-friendly alias for sort.direction. Supported values: asc, desc.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/skills',
    describeRoute({
      tags: ['beta.skills'],
      summary: 'CreateSkill',
      operationId: 'skills_create',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SkillSchema) } },
        },
      },
      description: 'CreateSkill',
    }),
    validator('json', CreateSkillRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/skills/:skill_id',
    describeRoute({
      tags: ['beta.skills'],
      summary: 'GetSkill',
      operationId: 'skills_get',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SkillSchema) } },
        },
      },
      description: 'GetSkill',
    }),
    validator('param', z.object({ skill_id: z.string() })),
    validator(
      'query',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        alias: z.string().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/skills/:skill_id',
    describeRoute({
      tags: ['beta.skills'],
      summary: 'DeleteSkill',
      operationId: 'skills_delete',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteSkillResponseSchema) } },
        },
      },
      description: 'DeleteSkill',
    }),
    validator('param', z.object({ skill_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/skills/:skill_id',
    describeRoute({
      tags: ['beta.skills'],
      summary: 'UpdateSkill',
      operationId: 'skills_update',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SkillSchema) } },
        },
      },
      description: 'UpdateSkill',
    }),
    validator('param', z.object({ skill_id: z.string() })),
    validator(
      'json',
      z.strictObject({
        sharingScope: RegistrySharingScopeSchema.nullable()
          .meta({ description: 'Registry sharing scope.' })
          .exactOptional(),
        workspaceRelation: ShareRelationSchema.nullable()
          .meta({
            description:
              "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/skills/:skill_id/versions',
    describeRoute({
      tags: ['beta.skills'],
      summary: 'ListSkillVersions',
      operationId: 'skills_list_versions',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListSkillVersionsResponseSchema) } },
        },
      },
      description: 'ListSkillVersions',
    }),
    validator('param', z.object({ skill_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/skills/:skill_id/versions',
    describeRoute({
      tags: ['beta.skills'],
      summary: 'CreateSkillVersion',
      operationId: 'skills_create_version',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateSkillVersionResponseSchema) } },
        },
      },
      description: 'CreateSkillVersion',
    }),
    validator('param', z.object({ skill_id: z.string() })),
    validator(
      'json',
      z.strictObject({
        definition: SkillDefinitionSchema,
        notes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for this version.' })
          .exactOptional(),
        aliases: z
          .array(z.string())
          .meta({ description: 'Aliases pointing to this version.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/skills/:skill_id/versions/:version',
    describeRoute({
      tags: ['beta.skills'],
      summary: 'GetSkillVersion',
      operationId: 'skills_get_version',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SkillSchema) } },
        },
      },
      description: 'GetSkillVersion',
    }),
    validator(
      'param',
      z.object({
        skill_id: z.string(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/skills/:skill_id/versions/:version',
    describeRoute({
      tags: ['beta.skills'],
      summary: 'UpdateSkillVersionMetadata',
      operationId: 'skills_update_version_metadata',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SkillSchema) } },
        },
      },
      description: 'UpdateSkillVersionMetadata',
    }),
    validator(
      'param',
      z.object({
        skill_id: z.string(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        notes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for this version.' })
          .exactOptional(),
        aliases: AliasListSchema.meta({
          description: 'Aliases pointing to this version.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/voices',
    describeRoute({
      operationId: 'audio_v2_voices_list',
      summary: 'List voices, cursor-paginated',
      tags: ['audio.voices'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(VoiceListPageSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      description: 'List voices, cursor-paginated',
    }),
    validator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ description: 'Maximum number of voices to return' })
          .exactOptional(),
        page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor returned as next_page_token by the previous page' })
          .exactOptional(),
        type: z
          .enum(['all', 'custom', 'preset'])
          .default('all')
          .meta({ description: 'Filter the voices between customs and presets' })
          .exactOptional(),
        gender: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(VoiceGenderSchema).max(3),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Keep voices matching any of these genders' })
              .nullable(),
          )
          .exactOptional(),
        language: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().max(12)).max(16),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Keep voices supporting any of these languages' })
              .nullable(),
          )
          .exactOptional(),
        query: z
          .union([
            z.string().max(100),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Case-insensitive match on voice name' })
          .exactOptional(),
        kind: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                VoiceKindSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Keep voices cloned with this technology' })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
