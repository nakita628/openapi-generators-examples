import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GroupSchema,
  PolicySchema,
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

export const groupsCreateHandler = new Hono().post(
  '/groups.create',
  describeRoute({
    tags: ['Groups'],
    summary: 'Create a group',
    description:
      'Create a new group with the specified name. Groups can be used to organize users and assign collection permissions to multiple users at once.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(GroupSchema),
                  policies: Type.Optional(Type.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'groupsCreate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        name: Type.String({ maxLength: 255, examples: ['Designers'] }),
        description: Type.Optional(
          Type.Union([
            Type.String({ maxLength: 2000, description: 'A short description of the group.' }),
            Type.Null(),
          ]),
        ),
        icon: Type.Optional(
          Type.Union([
            Type.String({ description: 'An icon or emoji to use as the group icon.' }),
            Type.Null(),
          ]),
        ),
        color: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^#[0-9A-Fa-f]{6}$',
              description: 'The color of the group icon in hex format.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
