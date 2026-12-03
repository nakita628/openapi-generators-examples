import { Elysia, t } from 'elysia'
import { MediaSchema } from '../../components/schemas'
import { IdModel } from './model'

export const id = new Elysia()
  .model({ Media: MediaSchema })
  .delete('/:id', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete a media item',
      description: 'Delete a previously created media item by ID.',
      operationId: 'delete-a-media-item',
    },
  })
  .get('/:id/info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Media' },
    detail: {
      tags: [],
      summary: 'Retrieve a media item',
      description: 'Retrieve information about a single media item',
      operationId: 'retrieve-a-media-item',
    },
  })
  .put('/:id/info', ({ body }) => { throw new Error('Not implemented') }, {
    body: IdModel.updateAMediaItemBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      summary: 'Update a media item',
      description: 'Update a previously created media item by ID.',
      operationId: 'update-a-media-item',
    },
  })
