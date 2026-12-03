import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('listDirectives').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('createDirective').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Directives information',
        },
      },
      summary: 'Create a directive',
      tags: ['Directives'],
    }),
    validator('json', Schema.toStandardSchemaV1(DirectiveNewSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('directiveDetails').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directiveId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('updateDirective').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directiveId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DirectiveSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('deleteDirective').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directiveId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('checkDirective').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directiveId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DirectiveSchema)),
    (c) => { throw new Error('Not implemented') },
  )
