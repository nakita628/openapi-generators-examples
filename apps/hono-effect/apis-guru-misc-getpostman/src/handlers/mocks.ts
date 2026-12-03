import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const mocksHandler = new Hono()
  .get('/mocks', (c) => { throw new Error('Not implemented') })
  .post(
    '/mocks',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mock: Schema.optionalKey(
            Schema.Struct({
              collection: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'],
                }),
              ),
              environment: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'],
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mocks/:mock_uid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mocks/:mock_uid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mock: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['example describing update mock description'],
                }),
              ),
              environment: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['My Mock Server'] }),
              ),
              private: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
              versionTag: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['abf07d3d-f8ec-47d4-8015-9fe83078b4ec'],
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mocks/:mock_uid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mocks/:mock_uid/publish',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mocks/:mock_uid/unpublish',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
