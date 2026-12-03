import { Elysia, t } from 'elysia'
import { ArchiveModel } from './model'

export const archive = new Elysia()
  .get('/archive/delete', ({ query }) => { throw new Error('Not implemented') }, {
    query: ArchiveModel.deleteModuleQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Manage'],
      summary: 'Delete a calculation from the database.',
      description:
        'Warning! you could lose data. This function will delete the entry from the database and the file from the disk. Accidental deletion can be reversed by contacting support with biscuits who maintain an offsite backup.',
      operationId: 'delete',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/archive/delete/network', ({ query }) => { throw new Error('Not implemented') }, {
    query: ArchiveModel.deleteNetworkQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Manage'],
      summary: 'Delete an entire network',
      description:
        'Warning! you could lose data. This function will delete the entry from the database and the file from the disk. Accidental deletion can be reversed by contacting support with biscuits who maintain an offsite backup.',
      operationId: 'deleteNetwork',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/archive/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: ArchiveModel.exportModuleQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Manage'],
      summary: 'Export a calculation in a GIS file format',
      description:
        'Download your data in a format suitable for a third party viewer like Google Earth or ESRI Arcmap.',
      operationId: 'export',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/archive/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ArchiveModel.listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Manage'],
      summary: 'List calculations from your archive',
      description:
        "List your area and path calculations, sorted by time and limited to the last few hundred. To fetch all for a given network append a 'net' filter with the network name.",
      operationId: 'list',
      security: [{ ApiKeyAuth: [] }],
    },
  })
