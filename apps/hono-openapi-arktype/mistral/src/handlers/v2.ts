import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
        'alias?': 'string',
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    validator('param', type({ prompt_id: 'string' })),
    validator(
      'query',
      type({
        'version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'alias?': 'string',
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    validator('param', type({ prompt_id: 'string' })),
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
    validator('param', type({ prompt_id: 'string' })),
    validator(
      'json',
      type({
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
        '+': 'reject',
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
    validator('param', type({ prompt_id: 'string' })),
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
    validator('param', type({ prompt_id: 'string' })),
    validator(
      'json',
      type({
        definition: PromptDefinitionSchema,
        'notes?': type('string | null').describe('Notes for this version.'),
        'aliases?': type('string[]').describe('Aliases pointing to this version.'),
        '+': 'reject',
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
      type({
        prompt_id: 'string',
        version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        prompt_id: 'string',
        version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'json',
      type({
        'notes?': type('string | null').describe('Notes for this version.'),
        'aliases?': AliasListSchema.describe('Aliases pointing to this version.'),
        '+': 'reject',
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
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
        'alias?': 'string',
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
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
    validator('param', type({ skill_id: 'string' })),
    validator(
      'query',
      type({
        'version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'alias?': 'string',
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    validator('param', type({ skill_id: 'string' })),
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
    validator('param', type({ skill_id: 'string' })),
    validator(
      'json',
      type({
        'sharingScope?': type(RegistrySharingScopeSchema)
          .or('null')
          .describe('Registry sharing scope.'),
        'workspaceRelation?': type(ShareRelationSchema)
          .or('null')
          .describe(
            "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
          ),
        '+': 'reject',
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
    validator('param', type({ skill_id: 'string' })),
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
    validator('param', type({ skill_id: 'string' })),
    validator(
      'json',
      type({
        definition: SkillDefinitionSchema,
        'notes?': type('string | null').describe('Notes for this version.'),
        'aliases?': type('string[]').describe('Aliases pointing to this version.'),
        '+': 'reject',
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
      type({
        skill_id: 'string',
        version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        skill_id: 'string',
        version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'json',
      type({
        'notes?': type('string | null').describe('Notes for this version.'),
        'aliases?': AliasListSchema.describe('Aliases pointing to this version.'),
        '+': 'reject',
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
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Maximum number of voices to return'),
        'page_token?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor returned as next_page_token by the previous page'),
        'type?': type("'all' | 'custom' | 'preset'").describe(
          'Filter the voices between customs and presets',
        ),
        'gender?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type(VoiceGenderSchema).array()).and(type('unknown[] <= 3')),
                  ),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Keep voices matching any of these genders'),
          ).or('null'),
        ),
        'language?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type(
                        type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 12 || ctx.mustBe('at most 12 characters'),
                        ),
                      ).array(),
                    ).and(type('unknown[] <= 16')),
                  ),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Keep voices supporting any of these languages'),
          ).or('null'),
        ),
        'query?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Case-insensitive match on voice name'),
        'kind?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  VoiceKindSchema,
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Keep voices cloned with this technology'),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
