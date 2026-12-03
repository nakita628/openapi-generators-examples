import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const parcelsHandler = new Hono().get(
  '/parcels/pids/:siteID.:outputFormat',
  describeRoute({
    description: 'Represents all parcel identifiers associated with an individual site',
    responses: {
      '200': {
        description:
          'A comma-separated string containing all the parcel identifiers associated with the requested siteID',
      },
    },
    summary: 'Get a comma-separated string of all pids for a given site',
    tags: ['parcels'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        siteID: Type.String(),
        outputFormat: Type.Optional(
          Type.Union(
            [
              Type.Literal('json'),
              Type.Literal('geojson'),
              Type.Literal('xhtml'),
              Type.Literal('kml'),
              Type.Literal('gml'),
              Type.Literal('csv'),
              Type.Literal('shpz'),
            ],
            { default: 'json' },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
