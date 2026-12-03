import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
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

export const documentsDeleteHandler = new Hono().post(
  '/documents.delete',
  describeRoute({
    tags: ['Documents'],
    summary: 'Delete a document',
    description:
      'Deleting a document moves it to the trash. If not restored within 30 days it is permanently deleted.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ success: Type.Optional(Type.Boolean({ examples: [true] })) }),
              ),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsDelete',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        id: Type.String({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          examples: ['hDYep1TPAM'],
        }),
        permanent: Type.Optional(
          Type.Boolean({
            description:
              'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
            examples: [false],
          }),
        ),
        reason: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 2000,
              description:
                'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
