import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const archivesHandler = new Hono()
  .get(
    '/archives',
    describeRoute({
      operationId: 'list_archives',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ArchiveSummarySchema)) },
          },
          description: 'Archive summary listing',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(ArchivedAnalysesSchema)) },
          },
          description:
            'Image analysis archive listing for the requesting account (not the whole system)',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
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
              schema: resolver(toStandardSchemaV1(AddAnalysisArchiveResultSchema)),
            },
          },
          description: 'Archive statuses',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('json', toStandardSchemaV1(ImageAnalysisReferencesSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ArchivedAnalysisSchema)) },
          },
          description: 'Archived Image',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ imageDigest: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ imageDigest: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
              schema: resolver(toStandardSchemaV1(AnalysisArchiveRulesSchema)),
            },
          },
          description: 'Archive transition rules',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          system_global: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
              schema: resolver(toStandardSchemaV1(AnalysisArchiveTransitionRuleSchema)),
            },
          },
          description: 'Archive transition rule',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('json', toStandardSchemaV1(AnalysisArchiveTransitionRuleSchema)),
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
              schema: resolver(toStandardSchemaV1(AnalysisArchiveTransitionRuleSchema)),
            },
          },
          description: 'Archive transition rule',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ruleId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ruleId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
