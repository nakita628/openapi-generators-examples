import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CompareInputSchema,
  SimResultSchema,
  SufficiencyOutputSchema,
  SufficiencyPostInputSchema,
} from '../components'

export const simHandler = new Hono()
  .get(
    '/sim/compare',
    describeRoute({
      operationId: 'get_sim_compare',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SimResultSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Compare a reference profile vs one profiles',
      tags: ['sim'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_feature_set: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          metric: Schema.Literals([
            'phenodigm',
            'jaccard',
            'simGIC',
            'resnik',
            'symmetric_resnik',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('phenodigm'))),
          ref_id: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          query_id: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim/compare',
    describeRoute({
      operationId: 'post_sim_compare',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SimResultSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Compare a reference profile vs one or more profiles',
      tags: ['sim'],
    }),
    validator('json', Schema.toStandardSchemaV1(CompareInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim/score',
    describeRoute({
      operationId: 'get_annotation_score',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SufficiencyOutputSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get annotation score',
      tags: ['sim'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          absent_id: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim/score',
    describeRoute({
      operationId: 'post_annotation_score',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SufficiencyOutputSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get annotation score',
      tags: ['sim'],
    }),
    validator('json', Schema.toStandardSchemaV1(SufficiencyPostInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim/search',
    describeRoute({
      operationId: 'get_sim_search',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SimResultSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Search for phenotypically similar diseases or model genes',
      tags: ['sim'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_feature_set: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          metric: Schema.Literals([
            'phenodigm',
            'jaccard',
            'simGIC',
            'resnik',
            'symmetric_resnik',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('phenodigm'))),
          id: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          taxon: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
