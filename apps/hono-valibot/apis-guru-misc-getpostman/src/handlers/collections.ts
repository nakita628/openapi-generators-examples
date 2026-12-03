import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections',
    sValidator(
      'json',
      v.partial(
        v.object({
          collection: v.partial(
            v.object({
              info: v.partial(
                v.object({
                  description: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['This is just a sample collection.'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Sample Collection {{$randomInt}}'] }),
                  ),
                  schema: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                      ],
                    }),
                  ),
                }),
              ),
              item: v.array(
                v.partial(
                  v.object({
                    item: v.array(
                      v.partial(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['Sample POST Request'] }),
                          ),
                          request: v.partial(
                            v.object({
                              body: v.partial(
                                v.object({
                                  mode: v.pipe(v.string(), v.metadata({ examples: ['raw'] })),
                                  raw: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['{"data": "123"}'] }),
                                  ),
                                }),
                              ),
                              description: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['This is a sample POST Request'] }),
                              ),
                              header: v.array(
                                v.partial(
                                  v.object({
                                    key: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['Content-Type'] }),
                                    ),
                                    value: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['application/json'] }),
                                    ),
                                  }),
                                ),
                              ),
                              method: v.pipe(v.string(), v.metadata({ examples: ['POST'] })),
                              url: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['https://postman-echo.com/post'] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['This is a folder'] })),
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
    sValidator('param', v.object({ collection_uid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ workspace: v.pipe(v.string(), v.metadata({ examples: ['{{workspace_id}}'] })) }),
      ),
    ),
    sValidator(
      'json',
      v.partial(v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['Fork name'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/merge',
    sValidator(
      'json',
      v.partial(
        v.object({
          destination: v.pipe(
            v.string(),
            v.metadata({ examples: ['{{destination_collection_uid}}'] }),
          ),
          source: v.pipe(v.string(), v.metadata({ examples: ['{{source_collection_uid}}'] })),
          strategy: v.pipe(v.string(), v.metadata({ examples: ['deleteSource'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_uid',
    sValidator('param', v.object({ collection_uid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection_uid',
    sValidator('param', v.object({ collection_uid: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          collection: v.partial(
            v.object({
              info: v.partial(
                v.object({
                  _postman_id: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['174bad7c-07e3-45f3-914f-36cf84e5586f'] }),
                  ),
                  description: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['This is just a sample collection.'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Sample Collection {{$randomInt}}'] }),
                  ),
                  schema: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                      ],
                    }),
                  ),
                }),
              ),
              item: v.array(
                v.partial(
                  v.object({
                    item: v.array(
                      v.partial(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['Sample POST Request'] }),
                          ),
                          request: v.partial(
                            v.object({
                              body: v.partial(
                                v.object({
                                  mode: v.pipe(v.string(), v.metadata({ examples: ['raw'] })),
                                  raw: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['{"data": "123"}'] }),
                                  ),
                                }),
                              ),
                              description: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['This is a sample POST Request'] }),
                              ),
                              header: v.array(
                                v.partial(
                                  v.object({
                                    key: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['Content-Type'] }),
                                    ),
                                    value: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['application/json'] }),
                                    ),
                                  }),
                                ),
                              ),
                              method: v.pipe(v.string(), v.metadata({ examples: ['POST'] })),
                              url: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['https://postman-echo.com/post'] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['This is a folder'] })),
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
    sValidator('param', v.object({ collection_uid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
