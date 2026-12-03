import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections',
    sValidator(
      'json',
      z.object({
        collection: z
          .object({
            info: z
              .object({
                description: z
                  .string()
                  .meta({ examples: ['This is just a sample collection.'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['Sample Collection {{$randomInt}}'] })
                  .exactOptional(),
                schema: z
                  .string()
                  .meta({
                    examples: [
                      'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            item: z
              .array(
                z.object({
                  item: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({ examples: ['Sample POST Request'] })
                          .exactOptional(),
                        request: z
                          .object({
                            body: z
                              .object({
                                mode: z
                                  .string()
                                  .meta({ examples: ['raw'] })
                                  .exactOptional(),
                                raw: z
                                  .string()
                                  .meta({ examples: ['{"data": "123"}'] })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            description: z
                              .string()
                              .meta({ examples: ['This is a sample POST Request'] })
                              .exactOptional(),
                            header: z
                              .array(
                                z.object({
                                  key: z
                                    .string()
                                    .meta({ examples: ['Content-Type'] })
                                    .exactOptional(),
                                  value: z
                                    .string()
                                    .meta({ examples: ['application/json'] })
                                    .exactOptional(),
                                }),
                              )
                              .exactOptional(),
                            method: z
                              .string()
                              .meta({ examples: ['POST'] })
                              .exactOptional(),
                            url: z
                              .string()
                              .meta({ examples: ['https://postman-echo.com/post'] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['This is a folder'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/fork/:collection_uid',
    sValidator('param', z.object({ collection_uid: z.string() })),
    sValidator(
      'query',
      z.object({
        workspace: z
          .string()
          .meta({ examples: ['{{workspace_id}}'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ examples: ['Fork name'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/merge',
    sValidator(
      'json',
      z.object({
        destination: z
          .string()
          .meta({ examples: ['{{destination_collection_uid}}'] })
          .exactOptional(),
        source: z
          .string()
          .meta({ examples: ['{{source_collection_uid}}'] })
          .exactOptional(),
        strategy: z
          .string()
          .meta({ examples: ['deleteSource'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_uid',
    sValidator('param', z.object({ collection_uid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection_uid',
    sValidator('param', z.object({ collection_uid: z.string() })),
    sValidator(
      'json',
      z.object({
        collection: z
          .object({
            info: z
              .object({
                _postman_id: z
                  .string()
                  .meta({ examples: ['174bad7c-07e3-45f3-914f-36cf84e5586f'] })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ examples: ['This is just a sample collection.'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['Sample Collection {{$randomInt}}'] })
                  .exactOptional(),
                schema: z
                  .string()
                  .meta({
                    examples: [
                      'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            item: z
              .array(
                z.object({
                  item: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({ examples: ['Sample POST Request'] })
                          .exactOptional(),
                        request: z
                          .object({
                            body: z
                              .object({
                                mode: z
                                  .string()
                                  .meta({ examples: ['raw'] })
                                  .exactOptional(),
                                raw: z
                                  .string()
                                  .meta({ examples: ['{"data": "123"}'] })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            description: z
                              .string()
                              .meta({ examples: ['This is a sample POST Request'] })
                              .exactOptional(),
                            header: z
                              .array(
                                z.object({
                                  key: z
                                    .string()
                                    .meta({ examples: ['Content-Type'] })
                                    .exactOptional(),
                                  value: z
                                    .string()
                                    .meta({ examples: ['application/json'] })
                                    .exactOptional(),
                                }),
                              )
                              .exactOptional(),
                            method: z
                              .string()
                              .meta({ examples: ['POST'] })
                              .exactOptional(),
                            url: z
                              .string()
                              .meta({ examples: ['https://postman-echo.com/post'] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['This is a folder'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_uid',
    sValidator('param', z.object({ collection_uid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
