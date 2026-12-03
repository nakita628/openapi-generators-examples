import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          alias: v.string(),
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'sort.field': v.pipe(
            ListSortFieldSchema,
            v.description('Defaults to created_at when omitted.'),
          ),
          'sort.direction': v.pipe(
            ListSortDirectionSchema,
            v.description(
              'Defaults to descending for timestamp fields and ascending for text fields.',
            ),
          ),
          sort_by: v.pipe(
            v.string(),
            v.description(
              'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
            ),
          ),
          sort_direction: v.pipe(
            v.string(),
            v.description('REST-friendly alias for sort.direction. Supported values: asc, desc.'),
          ),
        }),
      ),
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
    validator('param', v.object({ prompt_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          version: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
          alias: v.string(),
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
    validator('param', v.object({ prompt_id: v.string() })),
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
    validator('param', v.object({ prompt_id: v.string() })),
    validator(
      'json',
      v.partial(
        v.strictObject({
          title: v.pipe(v.nullable(v.string()), v.description('Display title.')),
          description: v.pipe(v.nullable(v.string()), v.description('Display description.')),
          sharingScope: v.pipe(
            v.nullable(RegistrySharingScopeSchema),
            v.description('Registry sharing scope.'),
          ),
          workspaceRelation: v.pipe(
            v.nullable(ShareRelationSchema),
            v.description(
              "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ prompt_id: v.string() })),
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
    validator('param', v.object({ prompt_id: v.string() })),
    validator(
      'json',
      v.strictObject({
        definition: PromptDefinitionSchema,
        notes: v.optional(v.pipe(v.nullable(v.string()), v.description('Notes for this version.'))),
        aliases: v.optional(
          v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
        ),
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
      v.object({
        prompt_id: v.string(),
        version: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
      v.object({
        prompt_id: v.string(),
        version: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.strictObject({
          notes: v.pipe(v.nullable(v.string()), v.description('Notes for this version.')),
          aliases: v.pipe(AliasListSchema, v.description('Aliases pointing to this version.')),
        }),
      ),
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
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          alias: v.string(),
          fields: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'Projection over each listed Skill. definition.description is the only definition path a list accepts; body and assets are read one skill at a time with GetSkill.',
            ),
          ),
          'sort.field': v.pipe(
            ListSortFieldSchema,
            v.description('Defaults to created_at when omitted.'),
          ),
          'sort.direction': v.pipe(
            ListSortDirectionSchema,
            v.description(
              'Defaults to descending for timestamp fields and ascending for text fields.',
            ),
          ),
          sort_by: v.pipe(
            v.string(),
            v.description(
              'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
            ),
          ),
          sort_direction: v.pipe(
            v.string(),
            v.description('REST-friendly alias for sort.direction. Supported values: asc, desc.'),
          ),
        }),
      ),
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
    validator('param', v.object({ skill_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          version: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
          alias: v.string(),
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
    validator('param', v.object({ skill_id: v.string() })),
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
    validator('param', v.object({ skill_id: v.string() })),
    validator(
      'json',
      v.partial(
        v.strictObject({
          sharingScope: v.pipe(
            v.nullable(RegistrySharingScopeSchema),
            v.description('Registry sharing scope.'),
          ),
          workspaceRelation: v.pipe(
            v.nullable(ShareRelationSchema),
            v.description(
              "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ skill_id: v.string() })),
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
    validator('param', v.object({ skill_id: v.string() })),
    validator(
      'json',
      v.strictObject({
        definition: SkillDefinitionSchema,
        notes: v.optional(v.pipe(v.nullable(v.string()), v.description('Notes for this version.'))),
        aliases: v.optional(
          v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
        ),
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
      v.object({
        skill_id: v.string(),
        version: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
      v.object({
        skill_id: v.string(),
        version: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.strictObject({
          notes: v.pipe(v.nullable(v.string()), v.description('Notes for this version.')),
          aliases: v.pipe(AliasListSchema, v.description('Aliases pointing to this version.')),
        }),
      ),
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
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.description('Maximum number of voices to return'),
          v.metadata({ default: 10 }),
        ),
        page_token: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor returned as next_page_token by the previous page'),
          ),
        ),
        type: v.pipe(
          v.optional(v.picklist(['all', 'custom', 'preset']), 'all'),
          v.description('Filter the voices between customs and presets'),
        ),
        gender: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(VoiceGenderSchema),
                    v.maxLength(3),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Keep voices matching any of these genders'),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.maxCodePoints(12))),
                    v.maxLength(16),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Keep voices supporting any of these languages'),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(100)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Case-insensitive match on voice name'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  VoiceKindSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Keep voices cloned with this technology'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
