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

export const catchementAreasHandler = new Hono()
  .get(
    '/catchement_areas',
    describeRoute({
      description: '',
      operationId: 'List all catchement areas',
      responses: {
        '200': {
          content: {
            'application/vnd.geo+json': {
              examples: {
                response: {
                  value: {
                    features: [
                      {
                        geometry: {
                          coordinates: [
                            [
                              [2.653829, 50.642377],
                              [2.648937, 50.627461],
                              [2.780256, 50.586548],
                              [2.900204, 50.663704],
                              [2.831196, 50.705252],
                              [2.778325, 50.700468],
                              [2.653829, 50.642377],
                            ],
                          ],
                          type: 'Polygon',
                        },
                        properties: { id: 4, label: 'Lille forbidden' },
                        type: 'Feature',
                      },
                      {
                        geometry: {
                          coordinates: [
                            [
                              [2.85468817138667, 50.7209296468011],
                              [2.82172918701167, 50.6948395473376],
                              [2.75512457275386, 50.6582890133086],
                              [2.69401312255854, 50.6391321348964],
                              [2.80318975830073, 50.5240267810597],
                              [2.92953253173823, 50.4803527849672],
                              [3.02772283935542, 50.4742352023462],
                              [3.25980902099604, 50.4571891900493],
                              [3.31817388916011, 50.5558832982945],
                              [3.43709230804438, 50.6039001101805],
                              [3.34576845550532, 50.6888041447647],
                              [3.32585573577876, 50.7431491302235],
                              [3.11780214691157, 50.8208614514023],
                              [2.89120912933345, 50.7431491302235],
                              [2.85468817138667, 50.7209296468011],
                            ],
                          ],
                          type: 'Polygon',
                        },
                        properties: { id: 1, label: 'Lille' },
                        type: 'Feature',
                      },
                      {
                        geometry: {
                          coordinates: [
                            [
                              [1.34239196777344, 43.665388118352],
                              [1.37603759765625, 43.7284369679607],
                              [1.54838562011719, 43.6713483259687],
                              [1.54220581054688, 43.4947753137023],
                              [1.34925842285156, 43.5002543647898],
                              [1.22085571289062, 43.5788986029537],
                              [1.34239196777344, 43.665388118352],
                            ],
                          ],
                          type: 'Polygon',
                        },
                        properties: { id: 2, label: 'Toulouse' },
                        type: 'Feature',
                      },
                      {
                        geometry: {
                          coordinates: [
                            [
                              [2.874408, 50.702182],
                              [2.918353, 50.753905],
                              [2.833212, 50.772398],
                              [2.812956, 50.702651],
                              [2.861475, 50.656127],
                              [2.979921, 50.661786],
                              [2.874408, 50.702182],
                            ],
                          ],
                          type: 'Polygon',
                        },
                        properties: { id: 3, label: 'Lille exclusive' },
                        type: 'Feature',
                      },
                    ],
                    type: 'FeatureCollection',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all catchement areas',
      tags: ['Catchement Areas'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catchement_areas/:id',
    describeRoute({
      description: '',
      operationId: 'Get a Catchement Area',
      responses: {
        '200': {
          content: {
            'application/vnd.geo+json': {
              examples: {
                response: {
                  value: {
                    geometry: {
                      coordinates: [
                        [
                          [2.85468817138667, 50.7209296468011],
                          [2.82172918701167, 50.6948395473376],
                          [2.75512457275386, 50.6582890133086],
                          [2.69401312255854, 50.6391321348964],
                          [2.80318975830073, 50.5240267810597],
                          [2.92953253173823, 50.4803527849672],
                          [3.02772283935542, 50.4742352023462],
                          [3.25980902099604, 50.4571891900493],
                          [3.31817388916011, 50.5558832982945],
                          [3.43709230804438, 50.6039001101805],
                          [3.34576845550532, 50.6888041447647],
                          [3.32585573577876, 50.7431491302235],
                          [3.11780214691157, 50.8208614514023],
                          [2.89120912933345, 50.7431491302235],
                          [2.85468817138667, 50.7209296468011],
                        ],
                      ],
                      type: 'Polygon',
                    },
                    properties: { id: 1, label: 'Lille' },
                    type: 'Feature',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a Catchement Area',
      tags: ['Catchement Areas'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
