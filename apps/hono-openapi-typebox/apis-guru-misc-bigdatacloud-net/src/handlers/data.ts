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

export const dataHandler = new Hono()
  .get(
    '/data/ip-geolocation-full',
    describeRoute({
      description:
        'This API returns additional security hazard report in addition to confidence area and locality information.',
      operationId: 'ipGeolocationWithConfidenceAreaAndHazardReportApi',
      responses: { '200': { description: '' } },
      summary: 'IP Geolocation with Confidence Area and Hazard Report API',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ip: Type.Optional(Type.String({ examples: ['193.114.112.122'] })),
          localityLanguage: Type.Optional(Type.String({ examples: ['en'] })),
          key: Type.Optional(Type.String({ examples: ['{{API KEY}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/ip-geolocation-with-confidence',
    describeRoute({
      description:
        'Returns list of geocoordinates which represents estimated geolocation confidence area.',
      operationId: 'ipGeolocationWithConfidenceAreaApi',
      responses: { '200': { description: '' } },
      summary: 'IP Geolocation with Confidence Area API',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ip: Type.Optional(Type.String({ examples: ['193.114.112.122'] })),
          localityLanguage: Type.Optional(Type.String({ examples: ['en'] })),
          key: Type.Optional(Type.String({ examples: ['{{API KEY}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
