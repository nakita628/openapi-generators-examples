import { t, type UnwrapSchema } from 'elysia'
import {
  AliasListSchema,
  PromptDefinitionSchema,
  RegistrySharingScopeSchema,
  ShareRelationSchema,
  SkillDefinitionSchema,
} from '../../components/schemas'

export const V2Model = {
  prompts_listQuery: t.Object({
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'page_size' }),
    ),
    pageToken: t.Optional(t.String({ title: 'page_token' })),
    alias: t.Optional(t.String({ title: 'alias' })),
    fields: t.Optional(t.Array(t.String(), { title: 'fields' })),
    'sort.field': t.Optional(
      t.UnionEnum(
        [
          'list_sort_field_unspecified',
          'list_sort_field_created_at',
          'list_sort_field_last_modified_at',
          'list_sort_field_name',
          'list_sort_field_title',
        ],
        { title: 'field', description: 'Defaults to created_at when omitted.', default: undefined },
      ),
    ),
    'sort.direction': t.Optional(
      t.UnionEnum(
        ['list_sort_direction_unspecified', 'list_sort_direction_asc', 'list_sort_direction_desc'],
        {
          title: 'direction',
          description: 'Defaults to descending for timestamp fields and ascending for text fields.',
          default: undefined,
        },
      ),
    ),
    sort_by: t.Optional(
      t.String({
        title: 'sort_by',
        description:
          'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
      }),
    ),
    sort_direction: t.Optional(
      t.String({
        title: 'sort_direction',
        description: 'REST-friendly alias for sort.direction. Supported values: asc, desc.',
      }),
    ),
  }),
  prompts_getParams: t.Object({ prompt_id: t.String({ title: 'prompt_id' }) }),
  prompts_getQuery: t.Object({
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        title: 'version',
      }),
    ),
    alias: t.Optional(t.String({ title: 'alias' })),
    fields: t.Optional(t.Array(t.String(), { title: 'fields' })),
  }),
  prompts_deleteParams: t.Object({ prompt_id: t.String({ title: 'prompt_id' }) }),
  prompts_updateParams: t.Object({ prompt_id: t.String({ title: 'prompt_id' }) }),
  prompts_updateBody: t.Object(
    {
      title: t.Optional(
        t.Union([t.String({ title: 'title', description: 'Display title.' }), t.Null()]),
      ),
      description: t.Optional(
        t.Union([
          t.String({ title: 'description', description: 'Display description.' }),
          t.Null(),
        ]),
      ),
      sharingScope: t.Optional(RegistrySharingScopeSchema),
      workspaceRelation: t.Optional(ShareRelationSchema),
    },
    { additionalProperties: false, title: 'UpdatePromptRequest' },
  ),
  prompts_list_versionsParams: t.Object({ prompt_id: t.String({ title: 'prompt_id' }) }),
  prompts_create_versionParams: t.Object({ prompt_id: t.String({ title: 'prompt_id' }) }),
  prompts_create_versionBody: t.Object(
    {
      definition: PromptDefinitionSchema,
      notes: t.Optional(
        t.Union([t.String({ title: 'notes', description: 'Notes for this version.' }), t.Null()]),
      ),
      aliases: t.Optional(
        t.Array(t.String(), { title: 'aliases', description: 'Aliases pointing to this version.' }),
      ),
    },
    { additionalProperties: false, title: 'CreatePromptVersionRequest' },
  ),
  prompts_get_versionParams: t.Object({
    prompt_id: t.String({ title: 'prompt_id' }),
    version: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      title: 'version',
    }),
  }),
  prompts_get_versionQuery: t.Object({
    fields: t.Optional(t.Array(t.String(), { title: 'fields' })),
  }),
  prompts_update_version_metadataParams: t.Object({
    prompt_id: t.String({ title: 'prompt_id' }),
    version: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      title: 'version',
    }),
  }),
  prompts_update_version_metadataBody: t.Object(
    {
      notes: t.Optional(
        t.Union([t.String({ title: 'notes', description: 'Notes for this version.' }), t.Null()]),
      ),
      aliases: t.Optional(AliasListSchema),
    },
    { additionalProperties: false, title: 'UpdatePromptVersionRequest' },
  ),
  skills_listQuery: t.Object({
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'page_size' }),
    ),
    pageToken: t.Optional(t.String({ title: 'page_token' })),
    alias: t.Optional(t.String({ title: 'alias' })),
    fields: t.Optional(
      t.Array(t.String(), {
        title: 'fields',
        description:
          'Projection over each listed Skill. definition.description is the only definition path a list accepts; body and assets are read one skill at a time with GetSkill.',
      }),
    ),
    'sort.field': t.Optional(
      t.UnionEnum(
        [
          'list_sort_field_unspecified',
          'list_sort_field_created_at',
          'list_sort_field_last_modified_at',
          'list_sort_field_name',
          'list_sort_field_title',
        ],
        { title: 'field', description: 'Defaults to created_at when omitted.', default: undefined },
      ),
    ),
    'sort.direction': t.Optional(
      t.UnionEnum(
        ['list_sort_direction_unspecified', 'list_sort_direction_asc', 'list_sort_direction_desc'],
        {
          title: 'direction',
          description: 'Defaults to descending for timestamp fields and ascending for text fields.',
          default: undefined,
        },
      ),
    ),
    sort_by: t.Optional(
      t.String({
        title: 'sort_by',
        description:
          'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
      }),
    ),
    sort_direction: t.Optional(
      t.String({
        title: 'sort_direction',
        description: 'REST-friendly alias for sort.direction. Supported values: asc, desc.',
      }),
    ),
  }),
  skills_getParams: t.Object({ skill_id: t.String({ title: 'skill_id' }) }),
  skills_getQuery: t.Object({
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        title: 'version',
      }),
    ),
    alias: t.Optional(t.String({ title: 'alias' })),
    fields: t.Optional(t.Array(t.String(), { title: 'fields' })),
  }),
  skills_deleteParams: t.Object({ skill_id: t.String({ title: 'skill_id' }) }),
  skills_updateParams: t.Object({ skill_id: t.String({ title: 'skill_id' }) }),
  skills_updateBody: t.Object(
    {
      sharingScope: t.Optional(RegistrySharingScopeSchema),
      workspaceRelation: t.Optional(ShareRelationSchema),
    },
    { additionalProperties: false, title: 'UpdateSkillRequest' },
  ),
  skills_list_versionsParams: t.Object({ skill_id: t.String({ title: 'skill_id' }) }),
  skills_create_versionParams: t.Object({ skill_id: t.String({ title: 'skill_id' }) }),
  skills_create_versionBody: t.Object(
    {
      definition: SkillDefinitionSchema,
      notes: t.Optional(
        t.Union([t.String({ title: 'notes', description: 'Notes for this version.' }), t.Null()]),
      ),
      aliases: t.Optional(
        t.Array(t.String(), { title: 'aliases', description: 'Aliases pointing to this version.' }),
      ),
    },
    { additionalProperties: false, title: 'CreateSkillVersionRequest' },
  ),
  skills_get_versionParams: t.Object({
    skill_id: t.String({ title: 'skill_id' }),
    version: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      title: 'version',
    }),
  }),
  skills_get_versionQuery: t.Object({
    fields: t.Optional(t.Array(t.String(), { title: 'fields' })),
  }),
  skills_update_version_metadataParams: t.Object({
    skill_id: t.String({ title: 'skill_id' }),
    version: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      title: 'version',
    }),
  }),
  skills_update_version_metadataBody: t.Object(
    {
      notes: t.Optional(
        t.Union([t.String({ title: 'notes', description: 'Notes for this version.' }), t.Null()]),
      ),
      aliases: t.Optional(AliasListSchema),
    },
    { additionalProperties: false, title: 'UpdateSkillVersionRequest' },
  ),
  audio_v2_voices_listQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Maximum number of voices to return',
        default: 10,
      }),
    ),
    page_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Page Token',
        description: 'Cursor returned as next_page_token by the previous page',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['all', 'custom', 'preset'], {
        title: 'Type',
        description: 'Filter the voices between customs and presets',
        default: 'all',
      }),
    ),
    gender: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['female', 'male', 'neutral'], {
              title: 'VoiceGender',
              default: undefined,
            }),
            { maxItems: 3 },
          ),
          t.Null(),
        ],
        { title: 'Gender', description: 'Keep voices matching any of these genders' },
      ),
    ),
    language: t.Optional(
      t.Union([t.Array(t.String({ maxLength: 12 }), { maxItems: 16 }), t.Null()], {
        title: 'Language',
        description: 'Keep voices supporting any of these languages',
      }),
    ),
    query: t.Optional(
      t.Union([t.String({ maxLength: 100 }), t.Null()], {
        title: 'Query',
        description: 'Case-insensitive match on voice name',
      }),
    ),
    kind: t.Optional(
      t.Union([t.UnionEnum(['ivc', 'pvc'], { title: 'VoiceKind', default: undefined }), t.Null()], {
        title: 'Kind',
        description: 'Keep voices cloned with this technology',
      }),
    ),
  }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
