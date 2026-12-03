import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { MessageBodyWorkersSchema, MultiPartSchema, ParameterizedHeaderSchema } from '../components'

export const circularHandler = new Hono().put(
  '/circular',
  tbValidator('header', Type.Object({ authorization: Type.String() })),
  tbValidator(
    'form',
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
  (c) => { throw new Error('Not implemented') },
)
