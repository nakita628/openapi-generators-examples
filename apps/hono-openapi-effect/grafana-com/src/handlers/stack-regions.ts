import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ErrorConflictSchema,
  ErrorForbiddenSchema,
  ErrorInvalidCredentialsSchema,
  FormattedApiStackRegionSchema,
  GetStackRegions200ResponseSchema,
} from '../components'

export const stackRegionsHandler = new Hono()
  .get(
    '/stack-regions',
    describeRoute({
      operationId: 'getStackRegions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetStackRegions200ResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorForbiddenSchema)),
            },
          },
          description: 'Forbidden',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)),
            },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['stack-regions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryCode: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          idIn: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          labels: Schema.optionalKey(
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
          orderBy: Schema.optionalKey(
            Schema.Literals(['id', 'createdAt', 'updatedAt', 'sortOrder']),
          ),
          orgId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          provider: Schema.optionalKey(
            Schema.Literals(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']),
          ),
          providerRegion: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          slugIn: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stack-regions/closest',
    describeRoute({
      operationId: 'getClosestStackRegion',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormattedApiStackRegionSchema)),
            },
          },
          description: 'OK',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)),
            },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['stack-regions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          provider: Schema.optionalKey(
            Schema.Literals(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
