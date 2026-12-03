import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const importHandler = new Hono()
  .post('/import/exported', (c) => { throw new Error('Not implemented') })
  .post(
    '/import/openapi',
    tbValidator(
      'json',
      Type.Object({
        input: Type.Optional(
          Type.Object({
            info: Type.Optional(
              Type.Object({
                license: Type.Optional(
                  Type.Object({ name: Type.Optional(Type.String({ examples: ['MIT'] })) }),
                ),
                title: Type.Optional(Type.String({ examples: ['Swagger Petstore'] })),
                version: Type.Optional(Type.String({ examples: ['1.0.0'] })),
              }),
            ),
            openapi: Type.Optional(Type.String({ examples: ['3.0.0'] })),
            paths: Type.Optional(
              Type.Object({
                '/pets': Type.Optional(
                  Type.Object({
                    get: Type.Optional(
                      Type.Object({
                        operationId: Type.Optional(Type.String({ examples: ['listPets'] })),
                        parameters: Type.Optional(
                          Type.Array(
                            Type.Object({
                              description: Type.Optional(Type.String({ examples: ['limit'] })),
                              in: Type.Optional(Type.String({ examples: ['query'] })),
                              name: Type.Optional(Type.String({ examples: ['limit'] })),
                              required: Type.Optional(Type.Boolean({ examples: [false] })),
                              schema: Type.Optional(
                                Type.Object({
                                  format: Type.Optional(Type.String({ examples: ['int32'] })),
                                  type: Type.Optional(Type.String({ examples: ['integer'] })),
                                }),
                              ),
                            }),
                          ),
                        ),
                        responses: Type.Optional(
                          Type.Object({
                            default: Type.Optional(
                              Type.Object({
                                content: Type.Optional(
                                  Type.Object({
                                    'application/json': Type.Optional(
                                      Type.Object({
                                        schema: Type.Optional(
                                          Type.Object({
                                            properties: Type.Optional(
                                              Type.Object({
                                                code: Type.Optional(
                                                  Type.Object({
                                                    format: Type.Optional(
                                                      Type.String({ examples: ['int32'] }),
                                                    ),
                                                    type: Type.Optional(
                                                      Type.String({ examples: ['integer'] }),
                                                    ),
                                                  }),
                                                ),
                                                message: Type.Optional(
                                                  Type.Object({
                                                    type: Type.Optional(
                                                      Type.String({ examples: ['string'] }),
                                                    ),
                                                  }),
                                                ),
                                              }),
                                            ),
                                            required: Type.Optional(
                                              Type.Array(Type.String({ examples: ['code'] })),
                                            ),
                                          }),
                                        ),
                                      }),
                                    ),
                                  }),
                                ),
                                description: Type.Optional(
                                  Type.String({ examples: ['unexpected error'] }),
                                ),
                              }),
                            ),
                          }),
                        ),
                        summary: Type.Optional(Type.String({ examples: ['List all pets'] })),
                      }),
                    ),
                  }),
                ),
              }),
            ),
            servers: Type.Optional(
              Type.Array(
                Type.Object({
                  url: Type.Optional(Type.String({ examples: ['http://petstore.swagger.io/v1'] })),
                }),
              ),
            ),
          }),
        ),
        type: Type.Optional(Type.String({ examples: ['json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
