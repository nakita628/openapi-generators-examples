import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AddAnalysisArchiveResultSchema,
  AnalysisArchiveRulesSchema,
  AnalysisArchiveTransitionRuleSchema,
  ApiErrorResponseSchema,
  ArchiveSummarySchema,
  ArchivedAnalysesSchema,
  ArchivedAnalysisSchema,
  ImageAnalysisReferencesSchema,
} from '../components'

export const archivesHandler = new Hono()
  .get(
    '/archives',
    describeRoute({
      operationId: 'list_archives',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ArchiveSummarySchema)),
            },
          },
          description: 'Archive summary listing',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archives/images',
    describeRoute({
      operationId: 'list_analysis_archive',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ArchivedAnalysesSchema)),
            },
          },
          description:
            'Image analysis archive listing for the requesting account (not the whole system)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/archives/images',
    describeRoute({
      operationId: 'archive_image_analysis',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddAnalysisArchiveResultSchema)),
            },
          },
          description: 'Archive statuses',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('json', Schema.toStandardSchemaV1(ImageAnalysisReferencesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archives/images/:imageDigest',
    describeRoute({
      description:
        'Returns the archive metadata record identifying the image and tags for the analysis in the archive.',
      operationId: 'get_archived_analysis',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ArchivedAnalysisSchema)),
            },
          },
          description: 'Archived Image',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ imageDigest: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/images/:imageDigest',
    describeRoute({
      description: 'Performs a synchronous archive deletion',
      operationId: 'delete_archived_analysis',
      responses: {
        '200': { description: 'ArchivdImageAnalysis successfully deleted' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ imageDigest: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archives/rules',
    describeRoute({
      operationId: 'list_analysis_archive_rules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalysisArchiveRulesSchema)),
            },
          },
          description: 'Archive transition rules',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          system_global: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/archives/rules',
    describeRoute({
      operationId: 'create_analysis_archive_rule',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalysisArchiveTransitionRuleSchema)),
            },
          },
          description: 'Archive transition rule',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('json', Schema.toStandardSchemaV1(AnalysisArchiveTransitionRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archives/rules/:ruleId',
    describeRoute({
      operationId: 'get_analysis_archive_rule',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalysisArchiveTransitionRuleSchema)),
            },
          },
          description: 'Archive transition rule',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/rules/:ruleId',
    describeRoute({
      operationId: 'delete_analysis_archive_rule',
      responses: {
        '200': { description: 'Analysis archive rule succesfuly deleted' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
