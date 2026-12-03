import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const collectionsHandler = new Hono()
  .get('/collections/', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections/',
    sValidator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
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
    sValidator('param', v.object({ collection_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/',
    sValidator('param', v.object({ collection_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/',
    sValidator('param', v.object({ collection_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/collected_metadata/',
    sValidator('param', v.object({ collection_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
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
    sValidator('param', v.object({ collection_id: v.string(), cgm_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/collected_metadata/:cgm_id',
    sValidator('param', v.object({ collection_id: v.string(), cgm_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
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
    sValidator('param', v.object({ collection_id: v.string(), cgm_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id/relationships/subjects/',
    sValidator('param', v.object({ collection_id: v.string(), cgm_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/collected_metadata/:cgm_id/relationships/subjects/',
    sValidator('param', v.object({ collection_id: v.string(), cgm_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            { 'application/json': { data: { id: '5fd228b7e64e1300aa99ee15', type: 'subjects' } } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id/subjects/',
    sValidator('param', v.object({ collection_id: v.string(), cgm_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_nodes',
    sValidator('param', v.object({ collection_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_nodes/relationships/',
    sValidator('param', v.object({ collection_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/linked_nodes/relationships/',
    sValidator('param', v.object({ collection_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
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
    sValidator('param', v.object({ collection_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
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
    sValidator('param', v.object({ collection_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_registrations/',
    sValidator('param', v.object({ collection_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_registrations/relationships/',
    sValidator('param', v.object({ collection_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/linked_registrations/relationships/',
    sValidator('param', v.object({ collection_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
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
    sValidator('param', v.object({ collection_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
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
