import { t, type UnwrapSchema } from 'elysia'

export const CollectionsModel = {
  allCollectionsResponse200: t.Object({
    collections: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ example: 'dac5eac9-148d-a32e-b76b-3edee9da28f7' })),
          name: t.Optional(t.String({ example: 'Cloud API' })),
          owner: t.Optional(t.String({ example: '631643' })),
          uid: t.Optional(t.String({ example: '631643-dac5eac9-148d-a32e-b76b-3edee9da28f7' })),
        }),
      ),
    ),
  }),
  createCollectionBody: t.Object({
    collection: t.Optional(
      t.Object({
        info: t.Optional(
          t.Object({
            description: t.Optional(t.String({ example: 'This is just a sample collection.' })),
            name: t.Optional(t.String({ example: 'Sample Collection {{$randomInt}}' })),
            schema: t.Optional(
              t.String({
                example: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
              }),
            ),
          }),
        ),
        item: t.Optional(
          t.Array(
            t.Object({
              item: t.Optional(
                t.Array(
                  t.Object({
                    name: t.Optional(t.String({ example: 'Sample POST Request' })),
                    request: t.Optional(
                      t.Object({
                        body: t.Optional(
                          t.Object({
                            mode: t.Optional(t.String({ example: 'raw' })),
                            raw: t.Optional(t.String({ example: '{"data": "123"}' })),
                          }),
                        ),
                        description: t.Optional(
                          t.String({ example: 'This is a sample POST Request' }),
                        ),
                        header: t.Optional(
                          t.Array(
                            t.Object({
                              key: t.Optional(t.String({ example: 'Content-Type' })),
                              value: t.Optional(t.String({ example: 'application/json' })),
                            }),
                          ),
                        ),
                        method: t.Optional(t.String({ example: 'POST' })),
                        url: t.Optional(t.String({ example: 'https://postman-echo.com/post' })),
                      }),
                    ),
                  }),
                ),
              ),
              name: t.Optional(t.String({ example: 'This is a folder' })),
            }),
          ),
        ),
      }),
    ),
  }),
  createCollectionResponse200: t.Object({
    collection: t.Optional(
      t.Object({
        id: t.Optional(t.String({ example: '2412a72c-1d8e-491b-aced-93809c0e94e9' })),
        name: t.Optional(t.String({ example: 'Sample Collection' })),
        uid: t.Optional(t.String({ example: '5852-2412a72c-1d8e-491b-aced-93809c0e94e9' })),
      }),
    ),
  }),
  createCollectionResponse400: t.Object({
    error: t.Optional(
      t.Object({
        message: t.Optional(t.String({ example: 'Missing required property: name at info' })),
        name: t.Optional(t.String({ example: 'malformedRequestError' })),
      }),
    ),
  }),
  createAForkParams: t.Object({ collection_uid: t.String() }),
  createAForkQuery: t.Object({ workspace: t.Optional(t.String({ example: '{{workspace_id}}' })) }),
  createAForkBody: t.Object({ name: t.Optional(t.String({ example: 'Fork name' })) }),
  mergeAForkBody: t.Object({
    destination: t.Optional(t.String({ example: '{{destination_collection_uid}}' })),
    source: t.Optional(t.String({ example: '{{source_collection_uid}}' })),
    strategy: t.Optional(t.String({ example: 'deleteSource' })),
  }),
  singleCollectionParams: t.Object({ collection_uid: t.String() }),
  singleCollectionResponse200: t.Object({
    collection: t.Optional(
      t.Object({
        info: t.Optional(
          t.Object({
            _postman_id: t.Optional(t.String({ example: 'f2e66c2e-5297-e4a5-739e-20cbb90900e3' })),
            description: t.Optional(
              t.String({
                example:
                  'This is a sample collection that makes a tiny request to Postman Echo service to get the list of request headers sent by a HTTP client.',
              }),
            ),
            name: t.Optional(t.String({ example: 'Sample Collection' })),
            schema: t.Optional(
              t.String({
                example: 'https://schema.getpostman.com/json/collection/v2.0.0/collection.json',
              }),
            ),
          }),
        ),
        item: t.Optional(
          t.Array(
            t.Object({
              event: t.Optional(
                t.Array(
                  t.Object({
                    listen: t.Optional(t.String({ example: 'test' })),
                    script: t.Optional(
                      t.Object({
                        exec: t.Optional(
                          t.String({
                            example:
                              'var responseJSON;\ntry {\n    tests["Body contains headers"] = responseBody.has("headers");\n    responseJSON = JSON.parse(responseBody);\n    tests["Header contains host"] = "host" in responseJSON.headers;\n    tests["Header contains test parameter sent as part of request header"] = "my-sample-header" in responseJSON.headers;\n}\ncatch (e) { }\n\n\n\n',
                          }),
                        ),
                        type: t.Optional(t.String({ example: 'text/javascript' })),
                      }),
                    ),
                  }),
                ),
              ),
              id: t.Optional(t.String({ example: '82ee981b-e19f-962a-401e-ea34ebfb4848' })),
              name: t.Optional(t.String({ example: 'Request Headers' })),
              request: t.Optional(
                t.Object({
                  body: t.Optional(
                    t.Object({
                      formdata: t.Optional(t.Array(t.Unknown())),
                      mode: t.Optional(t.String({ example: 'formdata' })),
                    }),
                  ),
                  description: t.Optional(t.String({ example: '' })),
                  header: t.Optional(
                    t.Array(
                      t.Object({
                        description: t.Optional(t.String({ example: '' })),
                        key: t.Optional(t.String({ example: 'my-sample-header' })),
                        value: t.Optional(t.String({ example: 'Lorem ipsum dolor sit amet' })),
                      }),
                    ),
                  ),
                  method: t.Optional(t.String({ example: 'GET' })),
                  url: t.Optional(t.String({ example: 'https://echo.getpostman.com/headers' })),
                }),
              ),
              response: t.Optional(t.Array(t.Unknown())),
            }),
          ),
        ),
        variables: t.Optional(t.Array(t.Unknown())),
      }),
    ),
  }),
  updateCollectionParams: t.Object({ collection_uid: t.String() }),
  updateCollectionBody: t.Object({
    collection: t.Optional(
      t.Object({
        info: t.Optional(
          t.Object({
            _postman_id: t.Optional(t.String({ example: '174bad7c-07e3-45f3-914f-36cf84e5586f' })),
            description: t.Optional(t.String({ example: 'This is just a sample collection.' })),
            name: t.Optional(t.String({ example: 'Sample Collection {{$randomInt}}' })),
            schema: t.Optional(
              t.String({
                example: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
              }),
            ),
          }),
        ),
        item: t.Optional(
          t.Array(
            t.Object({
              item: t.Optional(
                t.Array(
                  t.Object({
                    name: t.Optional(t.String({ example: 'Sample POST Request' })),
                    request: t.Optional(
                      t.Object({
                        body: t.Optional(
                          t.Object({
                            mode: t.Optional(t.String({ example: 'raw' })),
                            raw: t.Optional(t.String({ example: '{"data": "123"}' })),
                          }),
                        ),
                        description: t.Optional(
                          t.String({ example: 'This is a sample POST Request' }),
                        ),
                        header: t.Optional(
                          t.Array(
                            t.Object({
                              key: t.Optional(t.String({ example: 'Content-Type' })),
                              value: t.Optional(t.String({ example: 'application/json' })),
                            }),
                          ),
                        ),
                        method: t.Optional(t.String({ example: 'POST' })),
                        url: t.Optional(t.String({ example: 'https://postman-echo.com/post' })),
                      }),
                    ),
                  }),
                ),
              ),
              name: t.Optional(t.String({ example: 'This is a folder' })),
            }),
          ),
        ),
      }),
    ),
  }),
  updateCollectionResponse200: t.Object({
    collection: t.Optional(
      t.Object({
        id: t.Optional(t.String({ example: '1d3daef4-2037-4584-ab86-bafd8c8f8a55' })),
        name: t.Optional(t.String({ example: 'Sample Collection' })),
        uid: t.Optional(t.String({ example: '5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55' })),
      }),
    ),
  }),
  updateCollectionResponse400: t.Object({
    error: t.Optional(
      t.Object({
        message: t.Optional(
          t.String({
            example:
              'The collection ID in the path does not match the collection ID in the request body.',
          }),
        ),
        name: t.Optional(t.String({ example: 'collectionMismatchError' })),
      }),
    ),
  }),
  updateCollectionResponse403: t.Object({
    error: t.Optional(
      t.Object({
        message: t.Optional(
          t.String({ example: 'You do not have enough permissions to perform this action.' }),
        ),
        name: t.Optional(t.String({ example: 'forbiddenError' })),
      }),
    ),
  }),
  updateCollectionResponse404: t.Object({
    error: t.Optional(
      t.Object({
        details: t.Optional(
          t.Object({
            id: t.Optional(t.String({ example: '1d3daef4-2037-4584-ab86-bafd8c8f8a54' })),
            item: t.Optional(t.String({ example: 'collection' })),
          }),
        ),
        message: t.Optional(t.String({ example: 'The specified item does not exist.' })),
        name: t.Optional(t.String({ example: 'instanceNotFoundError' })),
      }),
    ),
  }),
  deleteCollectionParams: t.Object({ collection_uid: t.String() }),
  deleteCollectionResponse200: t.Object({
    collection: t.Optional(
      t.Object({
        id: t.Optional(t.String({ example: 'a14c6da7-afba-4a84-bf22-4febbaaced6c' })),
        uid: t.Optional(t.String({ example: '5852-a14c6da7-afba-4a84-bf22-4febbaaced6c' })),
      }),
    ),
  }),
  deleteCollectionResponse404: t.Object({
    error: t.Optional(
      t.Object({
        details: t.Optional(
          t.Object({
            id: t.Optional(t.String({ example: 'a14c6da7-afba-4a84-bf22-4febbaaced6c' })),
            item: t.Optional(t.String({ example: 'collection' })),
          }),
        ),
        message: t.Optional(t.String({ example: 'The specified item does not exist.' })),
        name: t.Optional(t.String({ example: 'instanceNotFoundError' })),
      }),
    ),
  }),
} as const

export type CollectionsModel = {
  [k in keyof typeof CollectionsModel]: UnwrapSchema<(typeof CollectionsModel)[k]>
}
