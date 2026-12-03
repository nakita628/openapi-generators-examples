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

export const aowDateHandler = new Hono().get(
  '/aowDate',
  describeRoute({
    description:
      '__Activity name:__ GetAowDateByDateOfBirth\n\nThis endpoint allows the user to acquire the AOW date of an employee.\n',
    operationId: 'GetAowDateByDateOfBirth',
    responses: {
      '200': {
        content: {
          'application/json;version=2018-01-01': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object(
                    {
                      version: Type.Optional(
                        Type.Object({
                          obsoleteDate: Type.Optional(
                            Type.Union([
                              Type.String({
                                format: 'date',
                                description:
                                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          resourceVersion: Type.Optional(
                            Type.String({
                              format: 'date',
                              description: 'The resource version of the object in the response',
                              examples: ['2018-12-31'],
                            }),
                          ),
                        }),
                      ),
                    },
                    { description: 'The version of the resource' },
                  ),
                  Type.Object(
                    {
                      messages: Type.Optional(
                        Type.Array(
                          Type.Object({
                            code: Type.Optional(
                              Type.Integer({
                                description: 'Identifying code for the message',
                                examples: [12],
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                description: 'Describes the message',
                                examples: ['<some warning>'],
                              }),
                            ),
                            id: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'uuid',
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            properties: Type.Optional(
                              Type.Array(Type.String(), {
                                description: 'An array that can contain additional information',
                              }),
                            ),
                            type: Type.Optional(
                              Type.String({
                                description:
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                examples: ['Warning'],
                              }),
                            ),
                          }),
                        ),
                      ),
                    },
                    {
                      description:
                        'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                    },
                  ),
                  Type.Object({
                    content: Type.Optional(
                      Type.Union([
                        Type.Object({
                          aowDate: Type.Optional(
                            Type.String({
                              format: 'date',
                              description:
                                'The date when, according to Dutch law, the person has the right to a state pension. The value is generated by the system based on the date of birth.',
                              examples: ['2062-08-21'],
                              readOnly: true,
                            }),
                          ),
                        }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                ]),
              ),
            ),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object(
                    {
                      version: Type.Optional(
                        Type.Object({
                          obsoleteDate: Type.Optional(
                            Type.Union([
                              Type.String({
                                format: 'date',
                                description:
                                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          resourceVersion: Type.Optional(
                            Type.String({
                              format: 'date',
                              description: 'The resource version of the object in the response',
                              examples: ['2018-12-31'],
                            }),
                          ),
                        }),
                      ),
                    },
                    { description: 'The version of the resource' },
                  ),
                  Type.Object(
                    {
                      messages: Type.Optional(
                        Type.Array(
                          Type.Object({
                            code: Type.Optional(
                              Type.Integer({
                                description: 'Identifying code for the message',
                                examples: [12],
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                description: 'Describes the message',
                                examples: ['Invalid value for <field>'],
                              }),
                            ),
                            id: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'uuid',
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            properties: Type.Optional(
                              Type.Array(Type.String(), {
                                description: 'An array that can contain additional information',
                              }),
                            ),
                            type: Type.Optional(
                              Type.String({
                                description:
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                examples: ['BrokenBusinessRule'],
                              }),
                            ),
                          }),
                        ),
                      ),
                    },
                    {
                      description:
                        'a broken business rule indacateds that the given payload is not valide',
                    },
                  ),
                  Type.Object({ content: Type.Optional(Type.Object({})) }),
                ]),
              ),
            ),
          },
        },
        description: 'Bad Request',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  message: Type.Optional(
                    Type.String({ examples: ['Authorization has been denied for this request.'] }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Unauthorized',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  message: Type.Optional(
                    Type.String({
                      examples: [
                        'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
                      ],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Forbidden',
      },
      '404': { description: 'Not Found' },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Acquire the AOW date',
    tags: ['AOW date'],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ dateOfBirth: Type.String({ format: 'date' }) })),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
