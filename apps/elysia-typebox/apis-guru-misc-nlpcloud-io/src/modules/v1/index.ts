import { Elysia } from 'elysia'
import {
  ArcSchema,
  DependenciesOutSchema,
  EntitiesOutSchema,
  EntityOutSchema,
  HTTPValidationErrorSchema,
  SentenceDependenciesOutSchema,
  SentenceDependencyOutSchema,
  UserRequestInSchema,
  ValidationErrorSchema,
  VersionOutSchema,
  WordSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Arc: ArcSchema,
    DependenciesOut: DependenciesOutSchema,
    EntitiesOut: EntitiesOutSchema,
    EntityOut: EntityOutSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    SentenceDependenciesOut: SentenceDependenciesOutSchema,
    SentenceDependencyOut: SentenceDependencyOutSchema,
    UserRequestIn: UserRequestInSchema,
    ValidationError: ValidationErrorSchema,
    VersionOut: VersionOutSchema,
    Word: WordSchema,
  })
  .get('/v1/en_core_web_sm', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.read_root_v1_en_core_web_sm__getResponse200 },
    detail: { tags: [], summary: 'Read Root', operationId: 'read_root_v1_en_core_web_sm__get' },
  })
  .post('/v1/en_core_web_sm/dependencies', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserRequestIn',
    response: { 200: 'DependenciesOut', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Read Dependencies',
      operationId: 'read_dependencies_v1_en_core_web_sm_dependencies_post',
    },
  })
  .post('/v1/en_core_web_sm/entities', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserRequestIn',
    response: { 200: 'EntitiesOut', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Read Entities',
      operationId: 'read_entities_v1_en_core_web_sm_entities_post',
    },
  })
  .post('/v1/en_core_web_sm/sentence-dependencies', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserRequestIn',
    response: { 200: 'SentenceDependenciesOut', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Read Sentence Dependencies',
      operationId: 'read_sentence_dependencies_v1_en_core_web_sm_sentence_dependencies_post',
    },
  })
  .get('/v1/en_core_web_sm/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'VersionOut' },
    detail: {
      tags: [],
      summary: 'Read Version',
      operationId: 'read_version_v1_en_core_web_sm_version_get',
    },
  })
