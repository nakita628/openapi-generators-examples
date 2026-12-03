import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CalculateResultSchema, ItinerarySchema, ProgramSchema } from '../components'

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

export const apiHandler = new Hono()
  .post(
    '/api/1.0/calculate',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CalculateResultSchema))),
            },
          },
          description:
            'Success.  However individual <code>CalculateResults</code> in the response could have failed.',
        },
        '429': { description: 'Usage limits exceeded. (Free users only)' },
      },
      summary: 'Calculates the number of miles earned for every frequent flyer program.',
      tags: ['Calculate'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Array(ItinerarySchema, {
            description:
              'Collection of <code>Itinerary</code> to allow multiple frequent flyer mile or point calculations at once.',
          }),
          Type.Null(),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1.0/programs',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ProgramSchema))) },
          },
          description: 'Success',
        },
        '429': { description: 'Usage limits exceeded. (Free users only)' },
      },
      summary: 'Lists all supported frequent flyer programs.',
      tags: ['Programs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
