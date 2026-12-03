import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EdgeEnvironmentProjectsListSchemaSchema,
  TokenStringListSchemaSchema,
  ValidatedEdgeTokensSchemaSchema,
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

export const edgeHandler = new Hono()
  .post(
    '/edge/validate',
    describeRoute({
      tags: ['Unleash Edge'],
      security: [{}],
      summary: 'Check which tokens are valid',
      description:
        'This operation accepts a list of tokens to validate. Unleash will validate each token you provide. For each valid token you provide, Unleash will return the token along with its type and which projects it has access to.',
      operationId: 'getValidTokens',
      responses: {
        '200': {
          description: 'validatedEdgeTokensSchema',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ValidatedEdgeTokensSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        description: 'The ID of the error instance',
                        examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description: 'The name of the error kind',
                        examples: ['ValidationError'],
                      }),
                    ),
                    message: Type.Optional(
                      Type.String({
                        description: 'A description of what went wrong.',
                        examples: [
                          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '413': {
          description:
            'The request body is larger than what we accept. By default we only accept bodies of 100kB or less',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        description: 'The ID of the error instance',
                        examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description: 'The name of the error kind',
                        examples: ['ContentTooLarge'],
                      }),
                    ),
                    message: Type.Optional(
                      Type.String({
                        description: 'A description of what went wrong.',
                        examples: [
                          'You provided more data than we can handle. Unleash accepts at most X MB.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        description: 'The ID of the error instance',
                        examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description: 'The name of the error kind',
                        examples: ['ContentTypeerror'],
                      }),
                    ),
                    message: Type.Optional(
                      Type.String({
                        description: 'A description of what went wrong.',
                        examples: [
                          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(TokenStringListSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge/issue-token',
    describeRoute({
      tags: ['Unleash Edge'],
      security: [{}],
      summary: 'Get or create valid tokens for the requested environment',
      description:
        'This operation accepts a list of environments/project pairs to return tokens for. If they do not exist, Unleash will generate them',
      operationId: 'edgeCreateOrReturnTokens',
      responses: {
        '200': {
          description: 'validatedEdgeTokensSchema',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ValidatedEdgeTokensSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        description: 'The ID of the error instance',
                        examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description: 'The name of the error kind',
                        examples: ['ValidationError'],
                      }),
                    ),
                    message: Type.Optional(
                      Type.String({
                        description: 'A description of what went wrong.',
                        examples: [
                          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        description: 'The ID of the error instance',
                        examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description: 'The name of the error kind',
                        examples: ['NoAccessError'],
                      }),
                    ),
                    message: Type.Optional(
                      Type.String({
                        description: 'A description of what went wrong.',
                        examples: [
                          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '413': {
          description:
            'The request body is larger than what we accept. By default we only accept bodies of 100kB or less',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        description: 'The ID of the error instance',
                        examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description: 'The name of the error kind',
                        examples: ['ContentTooLarge'],
                      }),
                    ),
                    message: Type.Optional(
                      Type.String({
                        description: 'A description of what went wrong.',
                        examples: [
                          'You provided more data than we can handle. Unleash accepts at most X MB.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        description: 'The ID of the error instance',
                        examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description: 'The name of the error kind',
                        examples: ['ContentTypeerror'],
                      }),
                    ),
                    message: Type.Optional(
                      Type.String({
                        description: 'A description of what went wrong.',
                        examples: [
                          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(EdgeEnvironmentProjectsListSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
