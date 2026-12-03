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

export const getChatHistoryHandler = new Hono()
  .get(
    '/getChatHistory',
    describeRoute({
      operationId: 'getChatHistoryUsingGET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Optional(Type.Integer({ examples: [0] })),
                    data: Type.Optional(
                      Type.Object({
                        messages: Type.Optional(
                          Type.Array(
                            Type.Object({
                              text: Type.Optional(Type.String()),
                              time: Type.Optional(Type.Integer()),
                              userId: Type.Optional(Type.String()),
                              userName: Type.Optional(Type.String()),
                            }),
                          ),
                        ),
                      }),
                    ),
                    message: Type.Optional(Type.String({ examples: ['ok'] })),
                  }),
                ),
              ),
            },
          },
          description: 'ok (code 0)',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Object({}, { examples: [null] })),
                    message: Type.Optional(Type.String({ examples: ['error message'] })),
                  }),
                ),
              ),
            },
          },
          description: 'generic api error (code 1)',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Optional(Type.Integer({ examples: [4] })),
                    data: Type.Optional(Type.Object({}, { examples: [null] })),
                    message: Type.Optional(Type.String({ examples: ['no or wrong API key'] })),
                  }),
                ),
              ),
            },
          },
          description: 'no or wrong API key (code 4)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Optional(Type.Integer({ examples: [2] })),
                    data: Type.Optional(Type.Object({}, { examples: [null] })),
                    message: Type.Optional(Type.String({ examples: ['internal error'] })),
                  }),
                ),
              ),
            },
          },
          description: 'internal api error (code 2)',
        },
      },
      summary: 'returns the chat history',
      tags: ['pad'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          padID: Type.Optional(Type.String()),
          start: Type.Optional(Type.String()),
          end: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getChatHistory',
    describeRoute({
      operationId: 'getChatHistoryUsingPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Optional(Type.Integer({ examples: [0] })),
                    data: Type.Optional(
                      Type.Object({
                        messages: Type.Optional(
                          Type.Array(
                            Type.Object({
                              text: Type.Optional(Type.String()),
                              time: Type.Optional(Type.Integer()),
                              userId: Type.Optional(Type.String()),
                              userName: Type.Optional(Type.String()),
                            }),
                          ),
                        ),
                      }),
                    ),
                    message: Type.Optional(Type.String({ examples: ['ok'] })),
                  }),
                ),
              ),
            },
          },
          description: 'ok (code 0)',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Object({}, { examples: [null] })),
                    message: Type.Optional(Type.String({ examples: ['error message'] })),
                  }),
                ),
              ),
            },
          },
          description: 'generic api error (code 1)',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Optional(Type.Integer({ examples: [4] })),
                    data: Type.Optional(Type.Object({}, { examples: [null] })),
                    message: Type.Optional(Type.String({ examples: ['no or wrong API key'] })),
                  }),
                ),
              ),
            },
          },
          description: 'no or wrong API key (code 4)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Optional(Type.Integer({ examples: [2] })),
                    data: Type.Optional(Type.Object({}, { examples: [null] })),
                    message: Type.Optional(Type.String({ examples: ['internal error'] })),
                  }),
                ),
              ),
            },
          },
          description: 'internal api error (code 2)',
        },
      },
      summary: 'returns the chat history',
      tags: ['pad'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          padID: Type.Optional(Type.String()),
          start: Type.Optional(Type.String()),
          end: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
