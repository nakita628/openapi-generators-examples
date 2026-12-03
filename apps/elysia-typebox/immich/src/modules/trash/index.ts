import { Elysia } from 'elysia'
import { BulkIdsDtoSchema, TrashResponseDtoSchema } from '../../components/schemas'
import { TrashModel } from './model'

export const trash = new Elysia()
  .model({ BulkIdsDto: BulkIdsDtoSchema, TrashResponseDto: TrashResponseDtoSchema })
  .post('/trash/empty', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TrashResponseDto' },
    detail: {
      tags: ['Trash'],
      summary: 'Empty trash',
      description: 'Permanently delete all items in the trash.',
      operationId: 'emptyTrash',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/trash/restore', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TrashResponseDto' },
    detail: {
      tags: ['Trash'],
      summary: 'Restore trash',
      description: 'Restore all items in the trash.',
      operationId: 'restoreTrash',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/trash/restore/assets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkIdsDto',
    response: { 200: 'TrashResponseDto' },
    detail: {
      tags: ['Trash'],
      summary: 'Restore assets',
      description: 'Restore specific assets from the trash.',
      operationId: 'restoreAssets',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
