import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DependenciesOutSchema,
  EntitiesOutSchema,
  HTTPValidationErrorSchema,
  SentenceDependenciesOutSchema,
  UserRequestInSchema,
  VersionOutSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/en_core_web_sm/',
    describeRoute({
      operationId: 'read_root_v1_en_core_web_sm__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
      },
      summary: 'Read Root',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/en_core_web_sm/dependencies',
    describeRoute({
      operationId: 'read_dependencies_v1_en_core_web_sm_dependencies_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DependenciesOutSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Read Dependencies',
    }),
    validator('json', Schema.toStandardSchemaV1(UserRequestInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/en_core_web_sm/entities',
    describeRoute({
      operationId: 'read_entities_v1_en_core_web_sm_entities_post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EntitiesOutSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Read Entities',
    }),
    validator('json', Schema.toStandardSchemaV1(UserRequestInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/en_core_web_sm/sentence-dependencies',
    describeRoute({
      operationId: 'read_sentence_dependencies_v1_en_core_web_sm_sentence_dependencies_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SentenceDependenciesOutSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Read Sentence Dependencies',
    }),
    validator('json', Schema.toStandardSchemaV1(UserRequestInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/en_core_web_sm/version',
    describeRoute({
      operationId: 'read_version_v1_en_core_web_sm_version_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VersionOutSchema)) },
          },
          description: 'Successful Response',
        },
      },
      summary: 'Read Version',
    }),
    (c) => { throw new Error('Not implemented') },
  )
