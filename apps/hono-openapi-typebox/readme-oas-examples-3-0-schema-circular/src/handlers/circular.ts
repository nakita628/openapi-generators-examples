import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MessageBodyWorkersSchema, MultiPartSchema, ParameterizedHeaderSchema } from '../components'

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

export const circularHandler = new Hono().put(
  '/circular',
  describeRoute({
    responses: {
      '200': { description: 'Successfully processed.' },
      '400': {
        description: 'Invalid payload. This can be due to invalid headers or form-data params.',
      },
      '401': {
        description:
          'Permissions error. The Authorization header may be missing, the value may be invalid or the associated organization/user does not have permission to modify the specified typename.',
      },
      '500': {
        description:
          'Server error. Something unexpected happened while processing the request. Try again later.',
      },
    },
  }),
  validator('header', toStandardSchemaV1(Type.Object({ authorization: Type.String() }))),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        file: Type.Optional(
          Type.Object(
            {
              contentDisposition: Type.Optional(
                Type.Object({
                  type: Type.Optional(Type.String()),
                  parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
                  fileName: Type.Optional(Type.String()),
                  creationDate: Type.Optional(Type.String({ format: 'date-time' })),
                  modificationDate: Type.Optional(Type.String({ format: 'date-time' })),
                  readDate: Type.Optional(Type.String({ format: 'date-time' })),
                  size: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
              ),
              entity: Type.Optional(Type.Object({})),
              headers: Type.Optional(
                Type.Object(
                  {
                    empty: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                  },
                  { additionalProperties: Type.Array(Type.String()) },
                ),
              ),
              mediaType: Type.Optional(
                Type.Object({
                  type: Type.Optional(Type.String()),
                  subtype: Type.Optional(Type.String()),
                  parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
                  wildcardType: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  wildcardSubtype: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                }),
              ),
              messageBodyWorkers: Type.Optional(MessageBodyWorkersSchema),
              parent: Type.Optional(
                Type.Object({
                  contentDisposition: Type.Optional(
                    Type.Object({
                      type: Type.Optional(Type.String()),
                      parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
                      fileName: Type.Optional(Type.String()),
                      creationDate: Type.Optional(Type.String({ format: 'date-time' })),
                      modificationDate: Type.Optional(Type.String({ format: 'date-time' })),
                      readDate: Type.Optional(Type.String({ format: 'date-time' })),
                      size: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                    }),
                  ),
                  entity: Type.Optional(Type.Object({})),
                  headers: Type.Optional(
                    Type.Object(
                      {
                        empty: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      { additionalProperties: Type.Array(Type.String()) },
                    ),
                  ),
                  mediaType: Type.Optional(
                    Type.Object({
                      type: Type.Optional(Type.String()),
                      subtype: Type.Optional(Type.String()),
                      parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
                      wildcardType: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      wildcardSubtype: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                    }),
                  ),
                  messageBodyWorkers: Type.Optional(MessageBodyWorkersSchema),
                  parent: Type.Optional(MultiPartSchema),
                  providers: Type.Optional(Type.Object({})),
                  bodyParts: Type.Optional(
                    Type.Array(
                      Type.Object({
                        contentDisposition: Type.Optional(
                          Type.Object({
                            type: Type.Optional(Type.String()),
                            parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
                            fileName: Type.Optional(Type.String()),
                            creationDate: Type.Optional(Type.String({ format: 'date-time' })),
                            modificationDate: Type.Optional(Type.String({ format: 'date-time' })),
                            readDate: Type.Optional(Type.String({ format: 'date-time' })),
                            size: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          }),
                        ),
                        entity: Type.Optional(Type.Object({})),
                        headers: Type.Optional(
                          Type.Object(
                            {
                              empty: Type.Optional(
                                Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                              ),
                            },
                            { additionalProperties: Type.Array(Type.String()) },
                          ),
                        ),
                        mediaType: Type.Optional(
                          Type.Object({
                            type: Type.Optional(Type.String()),
                            subtype: Type.Optional(Type.String()),
                            parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
                            wildcardType: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            wildcardSubtype: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                          }),
                        ),
                        messageBodyWorkers: Type.Optional(MessageBodyWorkersSchema),
                        parent: Type.Optional(MultiPartSchema),
                        providers: Type.Optional(Type.Object({})),
                        parameterizedHeaders: Type.Optional(
                          Type.Object(
                            {
                              empty: Type.Optional(
                                Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                              ),
                            },
                            { additionalProperties: Type.Array(ParameterizedHeaderSchema) },
                          ),
                        ),
                      }),
                    ),
                  ),
                  parameterizedHeaders: Type.Optional(
                    Type.Object(
                      {
                        empty: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      { additionalProperties: Type.Array(ParameterizedHeaderSchema) },
                    ),
                  ),
                }),
              ),
              providers: Type.Optional(Type.Object({})),
              name: Type.Optional(Type.String()),
              value: Type.Optional(Type.String()),
              formDataContentDisposition: Type.Optional(
                Type.Object({
                  type: Type.Optional(Type.String()),
                  parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
                  fileName: Type.Optional(Type.String()),
                  creationDate: Type.Optional(Type.String({ format: 'date-time' })),
                  modificationDate: Type.Optional(Type.String({ format: 'date-time' })),
                  readDate: Type.Optional(Type.String({ format: 'date-time' })),
                  size: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  name: Type.Optional(Type.String()),
                }),
              ),
              simple: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              parameterizedHeaders: Type.Optional(
                Type.Object(
                  {
                    empty: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                  },
                  { additionalProperties: Type.Array(ParameterizedHeaderSchema) },
                ),
              ),
            },
            {
              description:
                'A single file which will be added/updated or a ZIP archive containing files that will be added/updated. The name of the ZIP archive does not matter but the names of the files contained within do.',
              examples: ['file=@2018-report.pdf'],
            },
          ),
        ),
        typename: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
