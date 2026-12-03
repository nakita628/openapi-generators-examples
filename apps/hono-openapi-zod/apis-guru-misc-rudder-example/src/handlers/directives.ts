import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  action: z.literal('listDirectives').meta({ description: 'The id of the action' }),
                  data: z.object({ directives: z.array(DirectiveSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z
                    .literal('createDirective')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({ directives: z.array(DirectiveSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z
                    .literal('directiveDetails')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({ directives: z.array(DirectiveSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({
        directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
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
                z.object({
                  action: z
                    .literal('updateDirective')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({ directives: z.array(DirectiveSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({
        directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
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
                z.object({
                  action: z
                    .literal('deleteDirective')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({ directives: z.array(DirectiveSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({
        directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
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
                z.object({
                  action: z.literal('checkDirective').meta({ description: 'The id of the action' }),
                  data: z.object({ directives: z.array(DirectiveSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({
        directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      }),
    ),
    validator('json', DirectiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
