import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(MemberJoiningRuleSchema)) } },
          description: 'List of: Polymorphic Member Joining Rule',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [400] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Some fields did not validate.'] }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/validation-error.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [401] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/authentication-error.html',
                        'https://errors.ix-api.net/v2/signature-expired.html',
                      ]),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [403] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/permission-denied.html'),
                    }),
                  ),
                  v.any(),
                ]),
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
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
          network_service: v.string(),
        }),
      ),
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
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [400] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Some fields did not validate.'] }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/validation-error.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [401] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/authentication-error.html',
                        'https://errors.ix-api.net/v2/signature-expired.html',
                      ]),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [403] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/permission-denied.html'),
                    }),
                  ),
                  v.any(),
                ]),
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
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [401] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/authentication-error.html',
                        'https://errors.ix-api.net/v2/signature-expired.html',
                      ]),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [403] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/permission-denied.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [404] })),
                      title: v.pipe(v.any(), v.metadata({ examples: ['Not found.'] })),
                      type: v.literal('https://errors.ix-api.net/v2/not-found.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['member-joining-rules'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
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
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [400] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Some fields did not validate.'] }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/validation-error.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [401] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/authentication-error.html',
                        'https://errors.ix-api.net/v2/signature-expired.html',
                      ]),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [403] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/permission-denied.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [404] })),
                      title: v.pipe(v.any(), v.metadata({ examples: ['Not found.'] })),
                      type: v.literal('https://errors.ix-api.net/v2/not-found.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['member-joining-rules'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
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
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [400] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Unable to fulfill your request.'] }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/unable-to-fulfill.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'UnableToFulfill',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [401] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/authentication-error.html',
                        'https://errors.ix-api.net/v2/signature-expired.html',
                      ]),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [403] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/permission-denied.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [404] })),
                      title: v.pipe(v.any(), v.metadata({ examples: ['Not found.'] })),
                      type: v.literal('https://errors.ix-api.net/v2/not-found.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['member-joining-rules'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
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
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [400] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Some fields did not validate.'] }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/validation-error.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [401] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/authentication-error.html',
                        'https://errors.ix-api.net/v2/signature-expired.html',
                      ]),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [403] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/permission-denied.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [404] })),
                      title: v.pipe(v.any(), v.metadata({ examples: ['Not found.'] })),
                      type: v.literal('https://errors.ix-api.net/v2/not-found.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['member-joining-rules'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator('json', MemberJoiningRuleUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
