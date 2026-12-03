import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          cid: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
    validator('query', toStandardSchemaV1(Type.Object({ nid: Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({
          file: Type.String(),
          fmt: Type.Union([
            Type.Literal('kml'),
            Type.Literal('kml'),
            Type.Literal('kmzppa'),
            Type.Literal('shp'),
            Type.Literal('tiff'),
          ]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          n: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          e: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          s: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          w: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
