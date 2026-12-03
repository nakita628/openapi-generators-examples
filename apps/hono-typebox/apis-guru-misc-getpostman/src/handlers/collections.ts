import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections',
    tbValidator(
      'json',
      Type.Object({
        collection: Type.Optional(
          Type.Object({
            info: Type.Optional(
              Type.Object({
                description: Type.Optional(
                  Type.String({ examples: ['This is just a sample collection.'] }),
                ),
                name: Type.Optional(
                  Type.String({ examples: ['Sample Collection {{$randomInt}}'] }),
                ),
                schema: Type.Optional(
                  Type.String({
                    examples: [
                      'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                    ],
                  }),
                ),
              }),
            ),
            item: Type.Optional(
              Type.Array(
                Type.Object({
                  item: Type.Optional(
                    Type.Array(
                      Type.Object({
                        name: Type.Optional(Type.String({ examples: ['Sample POST Request'] })),
                        request: Type.Optional(
                          Type.Object({
                            body: Type.Optional(
                              Type.Object({
                                mode: Type.Optional(Type.String({ examples: ['raw'] })),
                                raw: Type.Optional(Type.String({ examples: ['{"data": "123"}'] })),
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({ examples: ['This is a sample POST Request'] }),
                            ),
                            header: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  key: Type.Optional(Type.String({ examples: ['Content-Type'] })),
                                  value: Type.Optional(
                                    Type.String({ examples: ['application/json'] }),
                                  ),
                                }),
                              ),
                            ),
                            method: Type.Optional(Type.String({ examples: ['POST'] })),
                            url: Type.Optional(
                              Type.String({ examples: ['https://postman-echo.com/post'] }),
                            ),
                          }),
                        ),
                      }),
                    ),
                  ),
                  name: Type.Optional(Type.String({ examples: ['This is a folder'] })),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/fork/:collection_uid',
    tbValidator('param', Type.Object({ collection_uid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ workspace: Type.Optional(Type.String({ examples: ['{{workspace_id}}'] })) }),
    ),
    tbValidator(
      'json',
      Type.Object({ name: Type.Optional(Type.String({ examples: ['Fork name'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/merge',
    tbValidator(
      'json',
      Type.Object({
        destination: Type.Optional(Type.String({ examples: ['{{destination_collection_uid}}'] })),
        source: Type.Optional(Type.String({ examples: ['{{source_collection_uid}}'] })),
        strategy: Type.Optional(Type.String({ examples: ['deleteSource'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_uid',
    tbValidator('param', Type.Object({ collection_uid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection_uid',
    tbValidator('param', Type.Object({ collection_uid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        collection: Type.Optional(
          Type.Object({
            info: Type.Optional(
              Type.Object({
                _postman_id: Type.Optional(
                  Type.String({ examples: ['174bad7c-07e3-45f3-914f-36cf84e5586f'] }),
                ),
                description: Type.Optional(
                  Type.String({ examples: ['This is just a sample collection.'] }),
                ),
                name: Type.Optional(
                  Type.String({ examples: ['Sample Collection {{$randomInt}}'] }),
                ),
                schema: Type.Optional(
                  Type.String({
                    examples: [
                      'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                    ],
                  }),
                ),
              }),
            ),
            item: Type.Optional(
              Type.Array(
                Type.Object({
                  item: Type.Optional(
                    Type.Array(
                      Type.Object({
                        name: Type.Optional(Type.String({ examples: ['Sample POST Request'] })),
                        request: Type.Optional(
                          Type.Object({
                            body: Type.Optional(
                              Type.Object({
                                mode: Type.Optional(Type.String({ examples: ['raw'] })),
                                raw: Type.Optional(Type.String({ examples: ['{"data": "123"}'] })),
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({ examples: ['This is a sample POST Request'] }),
                            ),
                            header: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  key: Type.Optional(Type.String({ examples: ['Content-Type'] })),
                                  value: Type.Optional(
                                    Type.String({ examples: ['application/json'] }),
                                  ),
                                }),
                              ),
                            ),
                            method: Type.Optional(Type.String({ examples: ['POST'] })),
                            url: Type.Optional(
                              Type.String({ examples: ['https://postman-echo.com/post'] }),
                            ),
                          }),
                        ),
                      }),
                    ),
                  ),
                  name: Type.Optional(Type.String({ examples: ['This is a folder'] })),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_uid',
    tbValidator('param', Type.Object({ collection_uid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
