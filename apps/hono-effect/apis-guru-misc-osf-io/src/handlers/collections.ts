import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const collectionsHandler = new Hono()
  .get('/collections/', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections/',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              data: { attributes: { title: 'An Excellent Collection Title' }, type: 'collections' },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/collected_metadata/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              'application/json': {
                data: {
                  attributes: {
                    guid: 'test0',
                    subjects: '5fd228b7e64e1300aa99ee15',
                    volume: 'test',
                  },
                  type: 'collected-metadata',
                },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, cgm_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/collected_metadata/:cgm_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, cgm_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              'application/json': {
                data: {
                  attributes: {
                    guid: 'test0',
                    subjects: '5fd228b7e64e1300aa99ee15',
                    volume: 'test',
                  },
                  type: 'collected-metadata',
                },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/collected_metadata/:cgm_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, cgm_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id/relationships/subjects/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, cgm_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/collected_metadata/:cgm_id/relationships/subjects/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, cgm_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            { 'application/json': { data: { id: '5fd228b7e64e1300aa99ee15', type: 'subjects' } } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id/subjects/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, cgm_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_nodes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_nodes/relationships/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/linked_nodes/relationships/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              data: [
                { id: 'guid0', type: 'linked_nodes' },
                { id: 'newid', type: 'linked_nodes' },
                { id: 'test2', type: 'linked_nodes' },
                { id: 'guid4', type: 'linked_nodes' },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/linked_nodes/relationships/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              data: [
                { id: 'guid0', type: 'linked_nodes' },
                { id: 'newid', type: 'linked_nodes' },
                { id: 'test2', type: 'linked_nodes' },
                { id: 'guid4', type: 'linked_nodes' },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_preprints/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_registrations/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_registrations/relationships/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/linked_registrations/relationships/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              data: [
                { id: 'guid0', type: 'linked_registrations' },
                { id: 'newid', type: 'linked_registrations' },
                { id: 'test2', type: 'linked_registrations' },
                { id: 'guid4', type: 'linked_registrations' },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/linked_registrations/relationships/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              data: [
                { id: 'guid0', type: 'linked_registrations' },
                { id: 'newid', type: 'linked_registrations' },
                { id: 'test2', type: 'linked_registrations' },
                { id: 'guid4', type: 'linked_registrations' },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
