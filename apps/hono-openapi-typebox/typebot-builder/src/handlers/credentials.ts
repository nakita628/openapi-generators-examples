import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const credentialsHandler = new Hono()
  .get(
    '/credentials/google-sheets/consent-url',
    describeRoute({
      operationId: 'sheets.getConsentUrl',
      responses: {
        '302': {
          description: 'OK',
          headers: {
            location: { schema: { type: 'string' }, required: true },
            'set-cookie': { schema: { type: 'string' }, required: true },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      defined: Type.Literal(true),
                      code: Type.Literal('BAD_REQUEST'),
                      status: Type.Literal(400),
                      message: Type.Optional(Type.String({ default: 'Bad Request' })),
                      data: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      defined: Type.Literal(false),
                      code: Type.String(),
                      status: Type.Number(),
                      message: Type.String(),
                      data: Type.Optional(Type.Any()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      defined: Type.Literal(true),
                      code: Type.Literal('UNAUTHORIZED'),
                      status: Type.Literal(401),
                      message: Type.Optional(Type.String({ default: 'Unauthorized' })),
                      data: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      defined: Type.Literal(false),
                      code: Type.String(),
                      status: Type.Number(),
                      message: Type.String(),
                      data: Type.Optional(Type.Any()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      defined: Type.Literal(true),
                      code: Type.Literal('FORBIDDEN'),
                      status: Type.Literal(403),
                      message: Type.Optional(Type.String({ default: 'Forbidden' })),
                      data: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      defined: Type.Literal(false),
                      code: Type.String(),
                      status: Type.Number(),
                      message: Type.String(),
                      data: Type.Optional(Type.Any()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      defined: Type.Literal(true),
                      code: Type.Literal('NOT_FOUND'),
                      status: Type.Literal(404),
                      message: Type.Optional(Type.String({ default: 'Not Found' })),
                      data: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      defined: Type.Literal(false),
                      code: Type.String(),
                      status: Type.Number(),
                      message: Type.String(),
                      data: Type.Optional(Type.Any()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      defined: Type.Literal(true),
                      code: Type.Literal('INTERNAL_SERVER_ERROR'),
                      status: Type.Literal(500),
                      message: Type.Optional(Type.String({ default: 'Internal Server Error' })),
                      data: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      defined: Type.Literal(false),
                      code: Type.String(),
                      status: Type.Number(),
                      message: Type.String(),
                      data: Type.Optional(Type.Any()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          redirectUrl: Type.Optional(Type.String()),
          workspaceId: Type.String(),
          typebotId: Type.Optional(Type.String()),
          blockId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/credentials/google-sheets/callback',
    describeRoute({
      operationId: 'sheets.handleCallback',
      responses: {
        '302': {
          description: 'OK',
          headers: {
            location: { schema: { type: 'string' }, required: true },
            'set-cookie': { schema: { type: 'string' }, required: true },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      defined: Type.Literal(true),
                      code: Type.Literal('BAD_REQUEST'),
                      status: Type.Literal(400),
                      message: Type.Optional(Type.String({ default: 'Bad Request' })),
                      data: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      defined: Type.Literal(false),
                      code: Type.String(),
                      status: Type.Number(),
                      message: Type.String(),
                      data: Type.Optional(Type.Any()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      defined: Type.Literal(true),
                      code: Type.Literal('UNAUTHORIZED'),
                      status: Type.Literal(401),
                      message: Type.Optional(Type.String({ default: 'Unauthorized' })),
                      data: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      defined: Type.Literal(false),
                      code: Type.String(),
                      status: Type.Number(),
                      message: Type.String(),
                      data: Type.Optional(Type.Any()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      defined: Type.Literal(true),
                      code: Type.Literal('FORBIDDEN'),
                      status: Type.Literal(403),
                      message: Type.Optional(Type.String({ default: 'Forbidden' })),
                      data: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      defined: Type.Literal(false),
                      code: Type.String(),
                      status: Type.Number(),
                      message: Type.String(),
                      data: Type.Optional(Type.Any()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      defined: Type.Literal(true),
                      code: Type.Literal('NOT_FOUND'),
                      status: Type.Literal(404),
                      message: Type.Optional(Type.String({ default: 'Not Found' })),
                      data: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      defined: Type.Literal(false),
                      code: Type.String(),
                      status: Type.Number(),
                      message: Type.String(),
                      data: Type.Optional(Type.Any()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      defined: Type.Literal(true),
                      code: Type.Literal('INTERNAL_SERVER_ERROR'),
                      status: Type.Literal(500),
                      message: Type.Optional(Type.String({ default: 'Internal Server Error' })),
                      data: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      defined: Type.Literal(false),
                      code: Type.String(),
                      status: Type.Number(),
                      message: Type.String(),
                      data: Type.Optional(Type.Any()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ code: Type.String(), state: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
