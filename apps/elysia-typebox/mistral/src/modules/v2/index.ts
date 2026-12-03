import { Elysia } from 'elysia'
import {
  AliasListSchema,
  CreatePromptRequestSchema,
  CreatePromptVersionResponseSchema,
  CreateSkillRequestSchema,
  CreateSkillVersionResponseSchema,
  DeletePromptResponseSchema,
  DeleteSkillResponseSchema,
  HTTPValidationErrorSchema,
  ListPromptVersionsResponseSchema,
  ListPromptsResponseSchema,
  ListSkillVersionsResponseSchema,
  ListSkillsResponseSchema,
  PromptSchema,
  PromptDefinitionSchema,
  PromptVariableSchema,
  PromptVersionSchema,
  RegistrySharingScopeSchema,
  ShareRelationSchema,
  SkillSchema,
  SkillAssetContentSchema,
  SkillDefinitionSchema,
  SkillVersionSchema,
  TimestampSchema,
  ValidationErrorSchema,
  VoiceKindSchema,
  VoiceListPageSchema,
  VoiceResponseSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AliasList: AliasListSchema,
    CreatePromptRequest: CreatePromptRequestSchema,
    CreatePromptVersionResponse: CreatePromptVersionResponseSchema,
    CreateSkillRequest: CreateSkillRequestSchema,
    CreateSkillVersionResponse: CreateSkillVersionResponseSchema,
    DeletePromptResponse: DeletePromptResponseSchema,
    DeleteSkillResponse: DeleteSkillResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ListPromptVersionsResponse: ListPromptVersionsResponseSchema,
    ListPromptsResponse: ListPromptsResponseSchema,
    ListSkillVersionsResponse: ListSkillVersionsResponseSchema,
    ListSkillsResponse: ListSkillsResponseSchema,
    Prompt: PromptSchema,
    PromptDefinition: PromptDefinitionSchema,
    PromptVariable: PromptVariableSchema,
    PromptVersion: PromptVersionSchema,
    RegistrySharingScope: RegistrySharingScopeSchema,
    ShareRelation: ShareRelationSchema,
    Skill: SkillSchema,
    SkillAssetContent: SkillAssetContentSchema,
    SkillDefinition: SkillDefinitionSchema,
    SkillVersion: SkillVersionSchema,
    Timestamp: TimestampSchema,
    ValidationError: ValidationErrorSchema,
    VoiceKind: VoiceKindSchema,
    VoiceListPage: VoiceListPageSchema,
    VoiceResponse: VoiceResponseSchema,
  })
  .get('/v2/prompts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.prompts_listQuery,
    response: { 200: 'ListPromptsResponse' },
    detail: {
      tags: ['beta.prompts'],
      summary: 'ListPrompts',
      description: 'ListPrompts',
      operationId: 'prompts_list',
    },
  })
  .post('/v2/prompts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePromptRequest',
    response: { 200: 'Prompt' },
    detail: {
      tags: ['beta.prompts'],
      summary: 'CreatePrompt',
      description: 'CreatePrompt',
      operationId: 'prompts_create',
    },
  })
  .get('/v2/prompts/:prompt_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.prompts_getParams,
    query: V2Model.prompts_getQuery,
    response: { 200: 'Prompt' },
    detail: {
      tags: ['beta.prompts'],
      summary: 'GetPrompt',
      description: 'GetPrompt',
      operationId: 'prompts_get',
    },
  })
  .delete('/v2/prompts/:prompt_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.prompts_deleteParams,
    response: { 200: 'DeletePromptResponse' },
    detail: {
      tags: ['beta.prompts'],
      summary: 'DeletePrompt',
      description: 'DeletePrompt',
      operationId: 'prompts_delete',
    },
  })
  .patch('/v2/prompts/:prompt_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.prompts_updateParams,
    body: V2Model.prompts_updateBody,
    response: { 200: 'Prompt' },
    detail: {
      tags: ['beta.prompts'],
      summary: 'UpdatePrompt',
      description: 'UpdatePrompt',
      operationId: 'prompts_update',
    },
  })
  .get('/v2/prompts/:prompt_id/versions', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.prompts_list_versionsParams,
    response: { 200: 'ListPromptVersionsResponse' },
    detail: {
      tags: ['beta.prompts'],
      summary: 'ListPromptVersions',
      description: 'ListPromptVersions',
      operationId: 'prompts_list_versions',
    },
  })
  .post('/v2/prompts/:prompt_id/versions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.prompts_create_versionParams,
    body: V2Model.prompts_create_versionBody,
    response: { 200: 'CreatePromptVersionResponse' },
    detail: {
      tags: ['beta.prompts'],
      summary: 'CreatePromptVersion',
      description: 'CreatePromptVersion',
      operationId: 'prompts_create_version',
    },
  })
  .get('/v2/prompts/:prompt_id/versions/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.prompts_get_versionParams,
    query: V2Model.prompts_get_versionQuery,
    response: { 200: 'Prompt' },
    detail: {
      tags: ['beta.prompts'],
      summary: 'GetPromptVersion',
      description: 'GetPromptVersion',
      operationId: 'prompts_get_version',
    },
  })
  .patch('/v2/prompts/:prompt_id/versions/:version', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.prompts_update_version_metadataParams,
    body: V2Model.prompts_update_version_metadataBody,
    response: { 200: 'Prompt' },
    detail: {
      tags: ['beta.prompts'],
      summary: 'UpdatePromptVersionMetadata',
      description: 'UpdatePromptVersionMetadata',
      operationId: 'prompts_update_version_metadata',
    },
  })
  .get('/v2/skills', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.skills_listQuery,
    response: { 200: 'ListSkillsResponse' },
    detail: {
      tags: ['beta.skills'],
      summary: 'ListSkills',
      description: 'ListSkills',
      operationId: 'skills_list',
    },
  })
  .post('/v2/skills', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSkillRequest',
    response: { 200: 'Skill' },
    detail: {
      tags: ['beta.skills'],
      summary: 'CreateSkill',
      description: 'CreateSkill',
      operationId: 'skills_create',
    },
  })
  .get('/v2/skills/:skill_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.skills_getParams,
    query: V2Model.skills_getQuery,
    response: { 200: 'Skill' },
    detail: {
      tags: ['beta.skills'],
      summary: 'GetSkill',
      description: 'GetSkill',
      operationId: 'skills_get',
    },
  })
  .delete('/v2/skills/:skill_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.skills_deleteParams,
    response: { 200: 'DeleteSkillResponse' },
    detail: {
      tags: ['beta.skills'],
      summary: 'DeleteSkill',
      description: 'DeleteSkill',
      operationId: 'skills_delete',
    },
  })
  .patch('/v2/skills/:skill_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.skills_updateParams,
    body: V2Model.skills_updateBody,
    response: { 200: 'Skill' },
    detail: {
      tags: ['beta.skills'],
      summary: 'UpdateSkill',
      description: 'UpdateSkill',
      operationId: 'skills_update',
    },
  })
  .get('/v2/skills/:skill_id/versions', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.skills_list_versionsParams,
    response: { 200: 'ListSkillVersionsResponse' },
    detail: {
      tags: ['beta.skills'],
      summary: 'ListSkillVersions',
      description: 'ListSkillVersions',
      operationId: 'skills_list_versions',
    },
  })
  .post('/v2/skills/:skill_id/versions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.skills_create_versionParams,
    body: V2Model.skills_create_versionBody,
    response: { 200: 'CreateSkillVersionResponse' },
    detail: {
      tags: ['beta.skills'],
      summary: 'CreateSkillVersion',
      description: 'CreateSkillVersion',
      operationId: 'skills_create_version',
    },
  })
  .get('/v2/skills/:skill_id/versions/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.skills_get_versionParams,
    query: V2Model.skills_get_versionQuery,
    response: { 200: 'Skill' },
    detail: {
      tags: ['beta.skills'],
      summary: 'GetSkillVersion',
      description: 'GetSkillVersion',
      operationId: 'skills_get_version',
    },
  })
  .patch('/v2/skills/:skill_id/versions/:version', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.skills_update_version_metadataParams,
    body: V2Model.skills_update_version_metadataBody,
    response: { 200: 'Skill' },
    detail: {
      tags: ['beta.skills'],
      summary: 'UpdateSkillVersionMetadata',
      description: 'UpdateSkillVersionMetadata',
      operationId: 'skills_update_version_metadata',
    },
  })
  .get('/v2/audio/voices', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.audio_v2_voices_listQuery,
    response: { 200: 'VoiceListPage', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.voices'],
      summary: 'List voices, cursor-paginated',
      description: 'List voices, cursor-paginated',
      operationId: 'audio_v2_voices_list',
    },
  })
