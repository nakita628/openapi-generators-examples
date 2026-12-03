import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CommentSchema,
  CommentResponseResponse,
  GenericErrorResponseResponse,
  ReadCommentResponseResponse,
  ListCommentsResponseResponse,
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

export const commentsHandler = new Hono()
  .get(
    '/comments',
    describeRoute({
      operationId: 'listComments',
      responses: { '200': ListCommentsResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve all comments',
      tags: ['Number Orders'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[comment_record_type]': Type.String({ examples: ['sub_number_order'] }),
          'filter[comment_record_id]': Type.String({
            examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/comments',
    describeRoute({
      operationId: 'createComment',
      responses: { '200': CommentResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Create a comment',
      tags: ['Number Orders'],
    }),
    validator('json', toStandardSchemaV1(CommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id',
    describeRoute({
      operationId: 'retrieveComment',
      responses: { '200': CommentResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve a comment',
      tags: ['Number Orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/comments/:id/read',
    describeRoute({
      operationId: 'markCommentRead',
      responses: { '200': ReadCommentResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Mark a comment as read',
      tags: ['Number Orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
