import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListPromptsResponseSchema)) },
          },
        },
      },
      description: 'ListPrompts',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          alias: Type.Optional(Type.String()),
          fields: Type.Optional(Type.Array(Type.String())),
          'sort.field': Type.Optional(ListSortFieldSchema),
          'sort.direction': Type.Optional(ListSortDirectionSchema),
          sort_by: Type.Optional(
            Type.String({
              description:
                'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
            }),
          ),
          sort_direction: Type.Optional(
            Type.String({
              description: 'REST-friendly alias for sort.direction. Supported values: asc, desc.',
            }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PromptSchema)) } },
        },
      },
      description: 'CreatePrompt',
    }),
    validator('json', toStandardSchemaV1(CreatePromptRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PromptSchema)) } },
        },
      },
      description: 'GetPrompt',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ prompt_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          version: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          alias: Type.Optional(Type.String()),
          fields: Type.Optional(Type.Array(Type.String())),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeletePromptResponseSchema)),
            },
          },
        },
      },
      description: 'DeletePrompt',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ prompt_id: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PromptSchema)) } },
        },
      },
      description: 'UpdatePrompt',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ prompt_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            title: Type.Optional(
              Type.Union([Type.String({ description: 'Display title.' }), Type.Null()]),
            ),
            description: Type.Optional(
              Type.Union([Type.String({ description: 'Display description.' }), Type.Null()]),
            ),
            sharingScope: Type.Optional(Type.Union([RegistrySharingScopeSchema, Type.Null()])),
            workspaceRelation: Type.Optional(Type.Union([ShareRelationSchema, Type.Null()])),
          },
          { additionalProperties: false },
        ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListPromptVersionsResponseSchema)),
            },
          },
        },
      },
      description: 'ListPromptVersions',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ prompt_id: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreatePromptVersionResponseSchema)),
            },
          },
        },
      },
      description: 'CreatePromptVersion',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ prompt_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            definition: PromptDefinitionSchema,
            notes: Type.Optional(
              Type.Union([Type.String({ description: 'Notes for this version.' }), Type.Null()]),
            ),
            aliases: Type.Optional(
              Type.Array(Type.String(), { description: 'Aliases pointing to this version.' }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PromptSchema)) } },
        },
      },
      description: 'GetPromptVersion',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          prompt_id: Type.String(),
          version: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PromptSchema)) } },
        },
      },
      description: 'UpdatePromptVersionMetadata',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          prompt_id: Type.String(),
          version: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            notes: Type.Optional(
              Type.Union([Type.String({ description: 'Notes for this version.' }), Type.Null()]),
            ),
            aliases: Type.Optional(AliasListSchema),
          },
          { additionalProperties: false },
        ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListSkillsResponseSchema)) },
          },
        },
      },
      description: 'ListSkills',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          alias: Type.Optional(Type.String()),
          fields: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Projection over each listed Skill. definition.description is the only definition path a list accepts; body and assets are read one skill at a time with GetSkill.',
            }),
          ),
          'sort.field': Type.Optional(ListSortFieldSchema),
          'sort.direction': Type.Optional(ListSortDirectionSchema),
          sort_by: Type.Optional(
            Type.String({
              description:
                'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
            }),
          ),
          sort_direction: Type.Optional(
            Type.String({
              description: 'REST-friendly alias for sort.direction. Supported values: asc, desc.',
            }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SkillSchema)) } },
        },
      },
      description: 'CreateSkill',
    }),
    validator('json', toStandardSchemaV1(CreateSkillRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SkillSchema)) } },
        },
      },
      description: 'GetSkill',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ skill_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          version: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          alias: Type.Optional(Type.String()),
          fields: Type.Optional(Type.Array(Type.String())),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteSkillResponseSchema)) },
          },
        },
      },
      description: 'DeleteSkill',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ skill_id: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SkillSchema)) } },
        },
      },
      description: 'UpdateSkill',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ skill_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            sharingScope: Type.Optional(Type.Union([RegistrySharingScopeSchema, Type.Null()])),
            workspaceRelation: Type.Optional(Type.Union([ShareRelationSchema, Type.Null()])),
          },
          { additionalProperties: false },
        ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListSkillVersionsResponseSchema)),
            },
          },
        },
      },
      description: 'ListSkillVersions',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ skill_id: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateSkillVersionResponseSchema)),
            },
          },
        },
      },
      description: 'CreateSkillVersion',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ skill_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            definition: SkillDefinitionSchema,
            notes: Type.Optional(
              Type.Union([Type.String({ description: 'Notes for this version.' }), Type.Null()]),
            ),
            aliases: Type.Optional(
              Type.Array(Type.String(), { description: 'Aliases pointing to this version.' }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SkillSchema)) } },
        },
      },
      description: 'GetSkillVersion',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          skill_id: Type.String(),
          version: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SkillSchema)) } },
        },
      },
      description: 'UpdateSkillVersionMetadata',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          skill_id: Type.String(),
          version: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            notes: Type.Optional(
              Type.Union([Type.String({ description: 'Notes for this version.' }), Type.Null()]),
            ),
            aliases: Type.Optional(AliasListSchema),
          },
          { additionalProperties: false },
        ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VoiceListPageSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      description: 'List voices, cursor-paginated',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Cursor returned as next_page_token by the previous page',
            }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('custom'), Type.Literal('preset')], {
              description: 'Filter the voices between customs and presets',
              default: 'all',
            }),
          ),
          gender: Type.Optional(
            Type.Union([Type.Array(VoiceGenderSchema, { maxItems: 3 }), Type.Null()], {
              description: 'Keep voices matching any of these genders',
            }),
          ),
          language: Type.Optional(
            Type.Union(
              [Type.Array(Type.String({ maxLength: 12 }), { maxItems: 16 }), Type.Null()],
              { description: 'Keep voices supporting any of these languages' },
            ),
          ),
          query: Type.Optional(
            Type.Union([Type.String({ maxLength: 100 }), Type.Null()], {
              description: 'Case-insensitive match on voice name',
            }),
          ),
          kind: Type.Optional(
            Type.Union([VoiceKindSchema, Type.Null()], {
              description: 'Keep voices cloned with this technology',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
