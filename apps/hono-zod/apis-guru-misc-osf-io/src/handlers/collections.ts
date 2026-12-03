import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsHandler = new Hono()
  .get('/collections/', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections/',
    sValidator(
      'json',
      z
        .object({})
        .meta({
          examples: [
            {
              data: { attributes: { title: 'An Excellent Collection Title' }, type: 'collections' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/',
    sValidator('param', z.object({ collection_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/',
    sValidator('param', z.object({ collection_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/',
    sValidator('param', z.object({ collection_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/collected_metadata/',
    sValidator('param', z.object({ collection_id: z.string() })),
    sValidator(
      'json',
      z
        .object({})
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id',
    sValidator('param', z.object({ collection_id: z.string(), cgm_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/collected_metadata/:cgm_id',
    sValidator('param', z.object({ collection_id: z.string(), cgm_id: z.string() })),
    sValidator(
      'json',
      z
        .object({})
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/collected_metadata/:cgm_id',
    sValidator('param', z.object({ collection_id: z.string(), cgm_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id/relationships/subjects/',
    sValidator('param', z.object({ collection_id: z.string(), cgm_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/collected_metadata/:cgm_id/relationships/subjects/',
    sValidator('param', z.object({ collection_id: z.string(), cgm_id: z.string() })),
    sValidator(
      'json',
      z
        .object({})
        .meta({
          examples: [
            { 'application/json': { data: { id: '5fd228b7e64e1300aa99ee15', type: 'subjects' } } },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id/subjects/',
    sValidator('param', z.object({ collection_id: z.string(), cgm_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_nodes',
    sValidator('param', z.object({ collection_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_nodes/relationships/',
    sValidator('param', z.object({ collection_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/linked_nodes/relationships/',
    sValidator('param', z.object({ collection_id: z.string() })),
    sValidator(
      'json',
      z.object({}).meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/linked_nodes/relationships/',
    sValidator('param', z.object({ collection_id: z.string() })),
    sValidator(
      'json',
      z.object({}).meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_preprints/',
    sValidator('param', z.object({ collection_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_registrations/',
    sValidator('param', z.object({ collection_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_registrations/relationships/',
    sValidator('param', z.object({ collection_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/linked_registrations/relationships/',
    sValidator('param', z.object({ collection_id: z.string() })),
    sValidator(
      'json',
      z.object({}).meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/linked_registrations/relationships/',
    sValidator('param', z.object({ collection_id: z.string() })),
    sValidator(
      'json',
      z.object({}).meta({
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
    (c) => { throw new Error('Not implemented') },
  )
