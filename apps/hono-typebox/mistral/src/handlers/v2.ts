import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ListSortDirectionSchema,
  ListSortFieldSchema,
  ShareRelationSchema,
  RegistrySharingScopeSchema,
  AliasListSchema,
  CreatePromptRequestSchema,
  PromptDefinitionSchema,
  CreateSkillRequestSchema,
  SkillDefinitionSchema,
  VoiceGenderSchema,
  VoiceKindSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/prompts',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/prompts', tbValidator('json', CreatePromptRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/prompts/:prompt_id',
    tbValidator('param', Type.Object({ prompt_id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/prompts/:prompt_id',
    tbValidator('param', Type.Object({ prompt_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/prompts/:prompt_id',
    tbValidator('param', Type.Object({ prompt_id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/prompts/:prompt_id/versions',
    tbValidator('param', Type.Object({ prompt_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/prompts/:prompt_id/versions',
    tbValidator('param', Type.Object({ prompt_id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/prompts/:prompt_id/versions/:version',
    tbValidator(
      'param',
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
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/prompts/:prompt_id/versions/:version',
    tbValidator(
      'param',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/skills',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/skills', tbValidator('json', CreateSkillRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/skills/:skill_id',
    tbValidator('param', Type.Object({ skill_id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/skills/:skill_id',
    tbValidator('param', Type.Object({ skill_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/skills/:skill_id',
    tbValidator('param', Type.Object({ skill_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          sharingScope: Type.Optional(Type.Union([RegistrySharingScopeSchema, Type.Null()])),
          workspaceRelation: Type.Optional(Type.Union([ShareRelationSchema, Type.Null()])),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/skills/:skill_id/versions',
    tbValidator('param', Type.Object({ skill_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/skills/:skill_id/versions',
    tbValidator('param', Type.Object({ skill_id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/skills/:skill_id/versions/:version',
    tbValidator(
      'param',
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
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/skills/:skill_id/versions/:version',
    tbValidator(
      'param',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/voices',
    tbValidator(
      'query',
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
          Type.Union([Type.Array(Type.String({ maxLength: 12 }), { maxItems: 16 }), Type.Null()], {
            description: 'Keep voices supporting any of these languages',
          }),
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
    (c) => { throw new Error('Not implemented') },
  )
