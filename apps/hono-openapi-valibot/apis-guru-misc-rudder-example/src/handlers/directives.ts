import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DirectiveSchema, DirectiveNewSchema } from '../components'

export const directivesHandler = new Hono()
  .get(
    '/directives',
    describeRoute({
      description: 'List all directives',
      operationId: 'listDirectives',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  action: v.pipe(
                    v.literal('listDirectives'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ directives: v.array(DirectiveSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
                }),
              ),
            },
          },
          description: 'Directives information',
        },
      },
      summary: 'List all directives',
      tags: ['Directives'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/directives',
    describeRoute({
      description:
        'Create a new directive from provided parameters. You can specify a source directive to clone it.',
      operationId: 'createDirective',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  action: v.pipe(
                    v.literal('createDirective'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ directives: v.array(DirectiveSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
                }),
              ),
            },
          },
          description: 'Directives information',
        },
      },
      summary: 'Create a directive',
      tags: ['Directives'],
    }),
    validator('json', DirectiveNewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/directives/:directiveId',
    describeRoute({
      description: 'Get all information about a given directive',
      operationId: 'directiveDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  action: v.pipe(
                    v.literal('directiveDetails'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ directives: v.array(DirectiveSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
                }),
              ),
            },
          },
          description: 'Directives information',
        },
      },
      summary: 'Get directive details',
      tags: ['Directives'],
    }),
    validator(
      'param',
      v.object({
        directiveId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/directives/:directiveId',
    describeRoute({
      description: 'Update directive information',
      operationId: 'updateDirective',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  action: v.pipe(
                    v.literal('updateDirective'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ directives: v.array(DirectiveSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
                }),
              ),
            },
          },
          description: 'Directives information',
        },
      },
      summary: 'Update a directive details',
      tags: ['Directives'],
    }),
    validator(
      'param',
      v.object({
        directiveId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    validator('json', DirectiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/directives/:directiveId',
    describeRoute({
      description: 'Delete a directive',
      operationId: 'deleteDirective',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  action: v.pipe(
                    v.literal('deleteDirective'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ directives: v.array(DirectiveSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
                }),
              ),
            },
          },
          description: 'Directives information',
        },
      },
      summary: 'Delete a directive',
      tags: ['Directives'],
    }),
    validator(
      'param',
      v.object({
        directiveId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/directives/:directiveId/check',
    describeRoute({
      description: 'Check that update on a directive is valid',
      operationId: 'checkDirective',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  action: v.pipe(
                    v.literal('checkDirective'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ directives: v.array(DirectiveSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
                }),
              ),
            },
          },
          description: 'Directives information',
        },
      },
      summary: 'Check that update on a directive is valid',
      tags: ['Directives'],
    }),
    validator(
      'param',
      v.object({
        directiveId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    validator('json', DirectiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
