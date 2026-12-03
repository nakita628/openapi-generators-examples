import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuditCandidateSearchListSchema,
  AuditCommitteeSearchListSchema,
  CandidateSearchListSchema,
  CommitteeSearchListSchema,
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
              schema: resolver(toStandardSchemaV1(AuditCandidateSearchListSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['audit'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          q: Type.Array(Type.String()),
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
              schema: resolver(toStandardSchemaV1(AuditCommitteeSearchListSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['audit'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          q: Type.Array(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CandidateSearchListSchema)) },
          },
          description: '',
        },
      },
      tags: ['search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          q: Type.Array(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CommitteeSearchListSchema)) },
          },
          description: '',
        },
      },
      tags: ['search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          q: Type.Array(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
