import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MarkdownOptionSchema, MarkdownRenderResponse, ErrorResponse } from '../components'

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

export const markdownHandler = new Hono()
  .post(
    '/markdown',
    describeRoute({
      operationId: 'renderMarkdown',
      responses: { '200': MarkdownRenderResponse, default: ErrorResponse },
      summary: 'Render a markdown document as HTML',
      tags: ['miscellaneous'],
    }),
    validator('json', toStandardSchemaV1(MarkdownOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/markdown/raw',
    describeRoute({
      operationId: 'renderMarkdownRaw',
      responses: { '200': MarkdownRenderResponse, default: ErrorResponse },
      summary: 'Render raw markdown as HTML',
      tags: ['miscellaneous'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
