import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { IssueCommentSchema } from '../components'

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

export const issueCommentHandler = new Hono()
  .get(
    '/issueComment/:commentId',
    describeRoute({
      summary: 'Get issue comment',
      description: 'Returns a single issue comment in JSON format.\n',
      tags: ['issue'],
      responses: {
        '200': {
          description: 'Comment returned',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IssueCommentSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ commentId: Type.String({ examples: [1] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issueComment/:commentId',
    describeRoute({
      summary: 'Update issue comment',
      description: 'Updates and returns a single issue comment in JSON format.\n',
      tags: ['issue'],
      responses: {
        '200': {
          description: 'Comment updated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IssueCommentSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ commentId: Type.String({ examples: [1] }) })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issueComment/:commentId',
    describeRoute({
      summary: 'Delete issue comment',
      description:
        'Deletes an issue comment. Only users with `MANAGE_ISSUES` or the user who created the comment can perform this action.\n',
      tags: ['issue'],
      responses: { '204': { description: 'Succesfully removed issue comment' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ commentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
