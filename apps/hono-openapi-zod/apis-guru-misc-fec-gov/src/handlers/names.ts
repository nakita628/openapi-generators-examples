import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(AuditCandidateSearchListSchema) } },
          description: '',
        },
      },
      tags: ['audit'],
    }),
    validator(
      'query',
      z.object({
        api_key: z.string().default('DEMO_KEY'),
        q: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(AuditCommitteeSearchListSchema) } },
          description: '',
        },
      },
      tags: ['audit'],
    }),
    validator(
      'query',
      z.object({
        api_key: z.string().default('DEMO_KEY'),
        q: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(CandidateSearchListSchema) } },
          description: '',
        },
      },
      tags: ['search'],
    }),
    validator(
      'query',
      z.object({
        api_key: z.string().default('DEMO_KEY'),
        q: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(CommitteeSearchListSchema) } },
          description: '',
        },
      },
      tags: ['search'],
    }),
    validator(
      'query',
      z.object({
        api_key: z.string().default('DEMO_KEY'),
        q: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
