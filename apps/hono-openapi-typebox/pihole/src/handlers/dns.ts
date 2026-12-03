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

export const dnsHandler = new Hono()
  .get(
    '/dns/blocking',
    describeRoute({
      summary: 'Get current blocking status',
      tags: ['DNS control'],
      operationId: 'get_blocking',
      description:
        'The property `timer` may contain additional details concerning a temporary en-/disabling.\nIt is `null` when no timer is active (the current status is permanent).\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      blocking: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('enabled'),
                            Type.Literal('disabled'),
                            Type.Literal('failed'),
                            Type.Literal('unknown'),
                          ],
                          { description: 'Blocking status', examples: ['enabled'] },
                        ),
                      ),
                    }),
                    Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/blocking',
    describeRoute({
      summary: 'Change current blocking status',
      tags: ['DNS control'],
      operationId: 'set_blocking',
      description:
        'Change the current blocking mode by setting `blocking` to the desired value.\nThe optional `timer` object may used to set a timer. Once this timer elapsed, the opposite blocking mode is automatically set.\nFor instance, you can request `{blocking: false, timer: 60}` to disable Pi-hole for one minute.\nBlocking will be automatically resumed afterwards.\n\nYou can terminate a possibly running timer by setting `timer` to `null` (the set mode becomes permanent).\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1dns1blockingGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Union([
                      Type.Object(
                        {
                          error: Type.Optional(
                            Type.Object({
                              key: Type.Optional(
                                Type.String({
                                  description: 'Machine-readable error type',
                                  examples: ['bad_request'],
                                }),
                              ),
                              message: Type.Optional(
                                Type.String({
                                  description: 'Human-readable error message',
                                  examples: ['Invalid request body data (no valid JSON)'],
                                }),
                              ),
                              hint: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description: 'Additional data (if available)',
                                    examples: [null],
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                            }),
                          ),
                        },
                        { description: 'No JSON payload found' },
                      ),
                      Type.Object(
                        {
                          error: Type.Optional(
                            Type.Object({
                              key: Type.Optional(
                                Type.String({
                                  description: 'Machine-readable error type',
                                  examples: ['body_error'],
                                }),
                              ),
                              message: Type.Optional(
                                Type.String({
                                  description: 'Human-readable error message',
                                  examples: ['No \\"blocking\\" boolean in body data'],
                                }),
                              ),
                              hint: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description: 'Additional data (if available)',
                                    examples: [null],
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                            }),
                          ),
                        },
                        { description: 'Item to be modified is missing' },
                      ),
                    ]),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          Type.Object({
            blocking: Type.Optional(
              Type.Boolean({ description: 'Blocking status', examples: [true], default: true }),
            ),
          }),
          Type.Object({
            timer: Type.Optional(
              Type.Union([
                Type.Number({
                  description: 'Remaining seconds until blocking mode is automatically changed',
                  examples: [15],
                }),
                Type.Null(),
              ]),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
