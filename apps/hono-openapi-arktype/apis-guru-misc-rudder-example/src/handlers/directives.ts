import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  action: type("'listDirectives'").describe('The id of the action'),
                  data: type({ directives: type(DirectiveSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
                type({
                  action: type("'createDirective'").describe('The id of the action'),
                  data: type({ directives: type(DirectiveSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
                type({
                  action: type("'directiveDetails'").describe('The id of the action'),
                  data: type({ directives: type(DirectiveSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
    validator('param', type({ directiveId: 'string.uuid' })),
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
                type({
                  action: type("'updateDirective'").describe('The id of the action'),
                  data: type({ directives: type(DirectiveSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
    validator('param', type({ directiveId: 'string.uuid' })),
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
                type({
                  action: type("'deleteDirective'").describe('The id of the action'),
                  data: type({ directives: type(DirectiveSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
    validator('param', type({ directiveId: 'string.uuid' })),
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
                type({
                  action: type("'checkDirective'").describe('The id of the action'),
                  data: type({ directives: type(DirectiveSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
    validator('param', type({ directiveId: 'string.uuid' })),
    validator('json', DirectiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
