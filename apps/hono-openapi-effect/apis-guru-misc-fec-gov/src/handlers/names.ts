import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AuditCandidateSearchListSchema,
  AuditCommitteeSearchListSchema,
  CandidateSearchListSchema,
  CommitteeSearchListSchema,
} from '../components'

export const namesHandler = new Hono()
  .get(
    '/names/audit_candidates/',
    describeRoute({
      description:
        "\nSearch for candidates or committees by name. If you're looking for information on a\nparticular person or group, using a name to find the `candidate_id` or `committee_id` on\nthis endpoint can be a helpful first step.\n",
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuditCandidateSearchListSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['audit'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DEMO_KEY'))),
          q: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/audit_committees/',
    describeRoute({
      description:
        "\nSearch for candidates or committees by name. If you're looking for information on a\nparticular person or group, using a name to find the `candidate_id` or `committee_id` on\nthis endpoint can be a helpful first step.\n",
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuditCommitteeSearchListSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['audit'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DEMO_KEY'))),
          q: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/candidates/',
    describeRoute({
      description:
        "\nSearch for candidates or committees by name. If you're looking for information on a\nparticular person or group, using a name to find the `candidate_id` or `committee_id` on\nthis endpoint can be a helpful first step.\n",
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CandidateSearchListSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DEMO_KEY'))),
          q: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/committees/',
    describeRoute({
      description:
        "\nSearch for candidates or committees by name. If you're looking for information on a\nparticular person or group, using a name to find the `candidate_id` or `committee_id` on\nthis endpoint can be a helpful first step.\n",
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CommitteeSearchListSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DEMO_KEY'))),
          q: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
