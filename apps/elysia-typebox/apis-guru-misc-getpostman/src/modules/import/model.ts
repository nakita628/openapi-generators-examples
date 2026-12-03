import { t, type UnwrapSchema } from 'elysia'

export const ImportModel = {
  importExportedDataResponse200: t.Object({
    collections: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ example: 'b31be584-1b1e-4444-b581-761edf88fe77' })),
          name: t.Optional(t.String({ example: 'Swagger Petstore' })),
          uid: t.Optional(t.String({ example: '2282-b31be584-1b1e-4444-b581-761edf88fe77' })),
        }),
      ),
    ),
  }),
  importExportedDataResponse400: t.Object({
    error: t.Optional(
      t.Object({
        details: t.Optional(t.Object({ param: t.Optional(t.String({ example: 'type' })) })),
        message: t.Optional(
          t.String({
            example:
              'The request body is missing a value for the type parameter. Check your request and try again.',
          }),
        ),
        name: t.Optional(t.String({ example: 'paramMissingError' })),
      }),
    ),
  }),
  importExternalApiSpecificationBody: t.Object({
    input: t.Optional(
      t.Object({
        info: t.Optional(
          t.Object({
            license: t.Optional(t.Object({ name: t.Optional(t.String({ example: 'MIT' })) })),
            title: t.Optional(t.String({ example: 'Swagger Petstore' })),
            version: t.Optional(t.String({ example: '1.0.0' })),
          }),
        ),
        openapi: t.Optional(t.String({ example: '3.0.0' })),
        paths: t.Optional(
          t.Object({
            '/pets': t.Optional(
              t.Object({
                get: t.Optional(
                  t.Object({
                    operationId: t.Optional(t.String({ example: 'listPets' })),
                    parameters: t.Optional(
                      t.Array(
                        t.Object({
                          description: t.Optional(t.String({ example: 'limit' })),
                          in: t.Optional(t.String({ example: 'query' })),
                          name: t.Optional(t.String({ example: 'limit' })),
                          required: t.Optional(t.Boolean({ example: false })),
                          schema: t.Optional(
                            t.Object({
                              format: t.Optional(t.String({ example: 'int32' })),
                              type: t.Optional(t.String({ example: 'integer' })),
                            }),
                          ),
                        }),
                      ),
                    ),
                    responses: t.Optional(
                      t.Object({
                        default: t.Optional(
                          t.Object({
                            content: t.Optional(
                              t.Object({
                                'application/json': t.Optional(
                                  t.Object({
                                    schema: t.Optional(
                                      t.Object({
                                        properties: t.Optional(
                                          t.Object({
                                            code: t.Optional(
                                              t.Object({
                                                format: t.Optional(t.String({ example: 'int32' })),
                                                type: t.Optional(t.String({ example: 'integer' })),
                                              }),
                                            ),
                                            message: t.Optional(
                                              t.Object({
                                                type: t.Optional(t.String({ example: 'string' })),
                                              }),
                                            ),
                                          }),
                                        ),
                                        required: t.Optional(
                                          t.Array(t.String({ example: 'code' })),
                                        ),
                                      }),
                                    ),
                                  }),
                                ),
                              }),
                            ),
                            description: t.Optional(t.String({ example: 'unexpected error' })),
                          }),
                        ),
                      }),
                    ),
                    summary: t.Optional(t.String({ example: 'List all pets' })),
                  }),
                ),
              }),
            ),
          }),
        ),
        servers: t.Optional(
          t.Array(
            t.Object({ url: t.Optional(t.String({ example: 'http://petstore.swagger.io/v1' })) }),
          ),
        ),
      }),
    ),
    type: t.Optional(t.String({ example: 'json' })),
  }),
  importExternalApiSpecificationResponse200: t.Object({
    collections: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ example: 'b31be584-1b1e-4444-b581-761edf88fe77' })),
          name: t.Optional(t.String({ example: 'Swagger Petstore' })),
          uid: t.Optional(t.String({ example: '2282-b31be584-1b1e-4444-b581-761edf88fe77' })),
        }),
      ),
    ),
  }),
  importExternalApiSpecificationResponse400: t.Object({
    error: t.Optional(
      t.Object({
        details: t.Optional(t.Object({ param: t.Optional(t.String({ example: 'type' })) })),
        message: t.Optional(
          t.String({
            example:
              'The request body is missing a value for the type parameter. Check your request and try again.',
          }),
        ),
        name: t.Optional(t.String({ example: 'paramMissingError' })),
      }),
    ),
  }),
} as const

export type ImportModel = { [k in keyof typeof ImportModel]: UnwrapSchema<(typeof ImportModel)[k]> }
