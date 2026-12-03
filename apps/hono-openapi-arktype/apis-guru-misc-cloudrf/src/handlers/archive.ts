import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const archiveHandler = new Hono()
  .get(
    '/archive/delete',
    describeRoute({
      description:
        'Warning! you could lose data. This function will delete the entry from the database and the file from the disk. Accidental deletion can be reversed by contacting support with biscuits who maintain an offsite backup.',
      operationId: 'delete',
      responses: { '200': { content: {}, description: 'Request OK' } },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete a calculation from the database.',
      tags: ['Manage'],
    }),
    validator(
      'query',
      type({
        cid: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archive/delete/network',
    describeRoute({
      description:
        'Warning! you could lose data. This function will delete the entry from the database and the file from the disk. Accidental deletion can be reversed by contacting support with biscuits who maintain an offsite backup.',
      operationId: 'deleteNetwork',
      responses: { '200': { content: {}, description: 'Request OK' } },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete an entire network',
      tags: ['Manage'],
    }),
    validator('query', type({ nid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archive/export',
    describeRoute({
      description:
        'Download your data in a format suitable for a third party viewer like Google Earth or ESRI Arcmap.',
      operationId: 'export',
      responses: { '200': { content: {}, description: 'Request OK' } },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Export a calculation in a GIS file format',
      tags: ['Manage'],
    }),
    validator('query', type({ file: 'string', fmt: "'kml' | 'kml' | 'kmzppa' | 'shp' | 'tiff'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archive/list',
    describeRoute({
      description:
        "List your area and path calculations, sorted by time and limited to the last few hundred. To fetch all for a given network append a 'net' filter with the network name.",
      operationId: 'list',
      responses: { '200': { content: {}, description: 'Request OK' } },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List calculations from your archive',
      tags: ['Manage'],
    }),
    validator(
      'query',
      type({
        'n?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'e?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        's?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'w?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
