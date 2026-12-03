import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.Struct({
              info: Schema.optionalKey(
                Schema.Struct({
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['This is just a sample collection.'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['Sample Collection {{$randomInt}}'],
                    }),
                  ),
                  schema: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                      ],
                    }),
                  ),
                }),
              ),
              item: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    item: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Sample POST Request'] }),
                          ),
                          request: Schema.optionalKey(
                            Schema.Struct({
                              body: Schema.optionalKey(
                                Schema.Struct({
                                  mode: Schema.optionalKey(
                                    Schema.String.annotate({ jsonSchemaExamples: ['raw'] }),
                                  ),
                                  raw: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: ['{"data": "123"}'],
                                    }),
                                  ),
                                }),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['This is a sample POST Request'],
                                }),
                              ),
                              header: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    key: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: ['Content-Type'],
                                      }),
                                    ),
                                    value: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: ['application/json'],
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                              method: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['POST'] }),
                              ),
                              url: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['https://postman-echo.com/post'],
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['This is a folder'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/fork/:collection_uid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection_uid: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{workspace_id}}'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Fork name'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/merge',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destination: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{destination_collection_uid}}'] }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{source_collection_uid}}'] }),
          ),
          strategy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['deleteSource'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_uid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection_uid: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection_uid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection_uid: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.Struct({
              info: Schema.optionalKey(
                Schema.Struct({
                  _postman_id: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['174bad7c-07e3-45f3-914f-36cf84e5586f'],
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['This is just a sample collection.'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['Sample Collection {{$randomInt}}'],
                    }),
                  ),
                  schema: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                      ],
                    }),
                  ),
                }),
              ),
              item: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    item: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Sample POST Request'] }),
                          ),
                          request: Schema.optionalKey(
                            Schema.Struct({
                              body: Schema.optionalKey(
                                Schema.Struct({
                                  mode: Schema.optionalKey(
                                    Schema.String.annotate({ jsonSchemaExamples: ['raw'] }),
                                  ),
                                  raw: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: ['{"data": "123"}'],
                                    }),
                                  ),
                                }),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['This is a sample POST Request'],
                                }),
                              ),
                              header: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    key: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: ['Content-Type'],
                                      }),
                                    ),
                                    value: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: ['application/json'],
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                              method: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['POST'] }),
                              ),
                              url: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['https://postman-echo.com/post'],
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['This is a folder'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_uid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection_uid: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
