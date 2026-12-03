import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const workspacesHandler = new Hono()
  .get('/workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/workspaces',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(
            Schema.Struct({
              collections: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Straw hats'] }),
                    ),
                    uid: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'],
                      }),
                    ),
                  }),
                ),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Some description'] }),
              ),
              environments: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['env'] }),
                    ),
                    uid: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'],
                      }),
                    ),
                  }),
                ),
              ),
              mocks: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'],
                      }),
                    ),
                  }),
                ),
              ),
              monitors: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'],
                      }),
                    ),
                  }),
                ),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['New Workspace'] }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['personal'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(
            Schema.Struct({
              collections: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Straw hats'] }),
                    ),
                    uid: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'],
                      }),
                    ),
                  }),
                ),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Some description'] }),
              ),
              environments: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['env'] }),
                    ),
                    uid: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'],
                      }),
                    ),
                  }),
                ),
              ),
              mocks: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'],
                      }),
                    ),
                  }),
                ),
              ),
              monitors: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'],
                      }),
                    ),
                  }),
                ),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['New Workspace updated'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
