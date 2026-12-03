import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  MemberJoiningRuleSchema,
  MemberJoiningRuleRequestSchema,
  MemberJoiningRuleUpdateSchema,
  MemberJoiningRuleUpdatePartialSchema,
  ProblemResponseSchema,
} from '../components'

export const memberJoiningRulesHandler = new Hono()
  .get(
    '/member-joining-rules',
    describeRoute({
      description: 'Get a list of joining rules',
      operationId: 'member_joining_rules_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(MemberJoiningRuleSchema).array()) },
          },
          description: 'List of: Polymorphic Member Joining Rule',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/validation-error.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?':
                        "'https://errors.ix-api.net/v2/authentication-error.html' | 'https://errors.ix-api.net/v2/signature-expired.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/permission-denied.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'PermissionDenied',
        },
      },
      tags: ['member-joining-rules'],
    }),
    validator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'network_service?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/member-joining-rules',
    describeRoute({
      description: 'Create a member joining rule',
      operationId: 'member_joining_rules_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(MemberJoiningRuleSchema) } },
          description: 'Polymorphic Member Joining Rule',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/validation-error.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?':
                        "'https://errors.ix-api.net/v2/authentication-error.html' | 'https://errors.ix-api.net/v2/signature-expired.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/permission-denied.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'PermissionDenied',
        },
      },
      tags: ['member-joining-rules'],
    }),
    validator('json', MemberJoiningRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/member-joining-rules/:id',
    describeRoute({
      description: 'Get a single rule',
      operationId: 'member_joining_rules_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MemberJoiningRuleSchema) } },
          description: 'Polymorphic Member Joining Rule',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?':
                        "'https://errors.ix-api.net/v2/authentication-error.html' | 'https://errors.ix-api.net/v2/signature-expired.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/permission-denied.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/not-found.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['member-joining-rules'],
    }),
    validator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/member-joining-rules/:id',
    describeRoute({
      description: 'Update a joining rule',
      operationId: 'member_joining_rules_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MemberJoiningRuleSchema) } },
          description: 'Polymorphic Member Joining Rule',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/validation-error.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?':
                        "'https://errors.ix-api.net/v2/authentication-error.html' | 'https://errors.ix-api.net/v2/signature-expired.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/permission-denied.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/not-found.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['member-joining-rules'],
    }),
    validator('param', type({ id: type('string').describe('') })),
    validator('json', MemberJoiningRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/member-joining-rules/:id',
    describeRoute({
      description: 'Delete a joining rule',
      operationId: 'member_joining_rules_destroy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MemberJoiningRuleSchema) } },
          description: 'Polymorphic Member Joining Rule',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/unable-to-fulfill.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'UnableToFulfill',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?':
                        "'https://errors.ix-api.net/v2/authentication-error.html' | 'https://errors.ix-api.net/v2/signature-expired.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/permission-denied.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/not-found.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['member-joining-rules'],
    }),
    validator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/member-joining-rules/:id',
    describeRoute({
      description: 'Partially update a joining rule',
      operationId: 'member_joining_rules_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MemberJoiningRuleSchema) } },
          description: 'Polymorphic Member Joining Rule',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/validation-error.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?':
                        "'https://errors.ix-api.net/v2/authentication-error.html' | 'https://errors.ix-api.net/v2/signature-expired.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/permission-denied.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/not-found.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['member-joining-rules'],
    }),
    validator('param', type({ id: type('string').describe('') })),
    validator('json', MemberJoiningRuleUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
