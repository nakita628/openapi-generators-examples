import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        cid: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    validator('query', z.object({ nid: z.string() })),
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
    validator(
      'query',
      z.object({ file: z.string(), fmt: z.enum(['kml', 'kml', 'kmzppa', 'shp', 'tiff']) }),
    ),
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
      z.object({
        n: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        e: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        w: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
