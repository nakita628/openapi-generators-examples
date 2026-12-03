import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagIdSchema,
  TagNoIdSchema,
  TagListResponseResponse,
  TagResponseResponse,
  DeleteTagResponseResponse,
  EditTagResponseResponse,
  SearchTagResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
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

export const tagsHandler = new Hono()
  .get(
    '/tags',
    describeRoute({
      summary: 'Get tags',
      operationId: 'getTags',
      tags: ['Tags'],
      responses: {
        '200': TagListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/view/:tagId',
    describeRoute({
      summary: 'Get tag by ID',
      operationId: 'getTagById',
      tags: ['Tags'],
      responses: {
        '200': TagResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tagId: TagIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/add',
    describeRoute({
      summary: 'Add tag',
      operationId: 'addTag',
      tags: ['Tags'],
      responses: {
        '200': TagResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(TagNoIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/delete/:tagId',
    describeRoute({
      summary: 'Delete tag',
      operationId: 'deleteTag',
      tags: ['Tags'],
      responses: {
        '200': DeleteTagResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tagId: TagIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/edit/:tagId',
    describeRoute({
      summary: 'Edit tag',
      operationId: 'editTag',
      tags: ['Tags'],
      responses: {
        '200': EditTagResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tagId: TagIdSchema }))),
    validator('json', toStandardSchemaV1(TagNoIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/search/:tagSearchTerm',
    describeRoute({
      summary: 'Search tag',
      operationId: 'searchTag',
      tags: ['Tags'],
      responses: {
        '200': SearchTagResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tagSearchTerm: Type.String({ examples: ['%tlp%'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
