import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesIdSchema,
  TypesScriptSourceSchema,
  RenderSearchTemplate200Response,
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

export const renderHandler = new Hono()
  .get(
    '/_render/template',
    describeRoute({
      tags: ['search'],
      summary: 'Render a search template',
      description:
        'Render a search template as a search request body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'render-search-template',
      responses: { '200': RenderSearchTemplate200Response },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(TypesIdSchema),
          file: Type.Optional(Type.String()),
          params: Type.Optional(
            Type.Record(Type.String(), Type.Object({}), {
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            }),
          ),
          source: Type.Optional(TypesScriptSourceSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_render/template',
    describeRoute({
      tags: ['search'],
      summary: 'Render a search template',
      description:
        'Render a search template as a search request body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'render-search-template-1',
      responses: { '200': RenderSearchTemplate200Response },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(TypesIdSchema),
          file: Type.Optional(Type.String()),
          params: Type.Optional(
            Type.Record(Type.String(), Type.Object({}), {
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            }),
          ),
          source: Type.Optional(TypesScriptSourceSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_render/template/:id',
    describeRoute({
      tags: ['search'],
      summary: 'Render a search template',
      description:
        'Render a search template as a search request body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'render-search-template-2',
      responses: { '200': RenderSearchTemplate200Response },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(TypesIdSchema),
          file: Type.Optional(Type.String()),
          params: Type.Optional(
            Type.Record(Type.String(), Type.Object({}), {
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            }),
          ),
          source: Type.Optional(TypesScriptSourceSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_render/template/:id',
    describeRoute({
      tags: ['search'],
      summary: 'Render a search template',
      description:
        'Render a search template as a search request body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'render-search-template-3',
      responses: { '200': RenderSearchTemplate200Response },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(TypesIdSchema),
          file: Type.Optional(Type.String()),
          params: Type.Optional(
            Type.Record(Type.String(), Type.Object({}), {
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            }),
          ),
          source: Type.Optional(TypesScriptSourceSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
