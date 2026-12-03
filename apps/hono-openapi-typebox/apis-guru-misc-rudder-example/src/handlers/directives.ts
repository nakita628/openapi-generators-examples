import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DirectiveSchema, DirectiveNewSchema } from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listDirectives', { description: 'The id of the action' }),
                    data: Type.Object({ directives: Type.Array(DirectiveSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('createDirective', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ directives: Type.Array(DirectiveSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
    validator('json', toStandardSchemaV1(DirectiveNewSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('directiveDetails', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ directives: Type.Array(DirectiveSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          directiveId: Type.String({
            format: 'uuid',
            examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('updateDirective', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ directives: Type.Array(DirectiveSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          directiveId: Type.String({
            format: 'uuid',
            examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DirectiveSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('deleteDirective', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ directives: Type.Array(DirectiveSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          directiveId: Type.String({
            format: 'uuid',
            examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('checkDirective', { description: 'The id of the action' }),
                    data: Type.Object({ directives: Type.Array(DirectiveSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          directiveId: Type.String({
            format: 'uuid',
            examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DirectiveSchema)),
    (c) => { throw new Error('Not implemented') },
  )
