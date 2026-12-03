import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(ArchiveSummarySchema) } },
          description: 'Archive summary listing',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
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
          content: { 'application/json': { schema: resolver(ArchivedAnalysesSchema) } },
          description:
            'Image analysis archive listing for the requesting account (not the whole system)',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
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
          content: { 'application/json': { schema: resolver(AddAnalysisArchiveResultSchema) } },
          description: 'Archive statuses',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('json', ImageAnalysisReferencesSchema),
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
          content: { 'application/json': { schema: resolver(ArchivedAnalysisSchema) } },
          description: 'Archived Image',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('param', v.object({ imageDigest: v.string() })),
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
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('param', v.object({ imageDigest: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
          content: { 'application/json': { schema: resolver(AnalysisArchiveRulesSchema) } },
          description: 'Archive transition rules',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          system_global: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
            'application/json': { schema: resolver(AnalysisArchiveTransitionRuleSchema) },
          },
          description: 'Archive transition rule',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('json', AnalysisArchiveTransitionRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archives/rules/:ruleId',
    describeRoute({
      operationId: 'get_analysis_archive_rule',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AnalysisArchiveTransitionRuleSchema) },
          },
          description: 'Archive transition rule',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('param', v.object({ ruleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/rules/:ruleId',
    describeRoute({
      operationId: 'delete_analysis_archive_rule',
      responses: {
        '200': { description: 'Analysis archive rule succesfuly deleted' },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      tags: ['Archives'],
    }),
    validator('param', v.object({ ruleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
