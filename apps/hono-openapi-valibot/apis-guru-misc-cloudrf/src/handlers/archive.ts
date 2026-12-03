import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({
        cid: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
    validator('query', v.object({ nid: v.string() })),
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
      v.object({ file: v.string(), fmt: v.picklist(['kml', 'kml', 'kmzppa', 'shp', 'tiff']) }),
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
      v.partial(
        v.object({
          n: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          e: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          s: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          w: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
