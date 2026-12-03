import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EventSchema, _403Response, _404Response, _409Response, _422Response } from '../components'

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

export const scenariosHandler = new Hono()
  .get(
    '/scenarios/:id/events',
    describeRoute({
      description: 'Lists events belonging to a scenario by their ID.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(EventSchema))) },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List events in scenario.',
      tags: ['Events'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ start_date: Type.String(), end_date: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scenarios/:id/events',
    describeRoute({
      description: 'Creates an event in a scenario by its ID.',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '409': _409Response,
        '422': _422Response,
      },
      summary: 'Create event in scenario',
      tags: ['Events'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          amount: Type.Number({
            description:
              'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
            examples: [11.5],
          }),
          category_id: Type.Integer({
            description: 'The unique identifier of the category for the event.',
            examples: [42],
          }),
          date: Type.String({
            description: 'The starting date of the event.',
            examples: ['2020-10-27'],
          }),
          note: Type.Optional(
            Type.String({
              description: 'A note for the event.',
              examples: ['New beers for sampling over the weekends.'],
            }),
          ),
          repeat_interval: Type.Optional(
            Type.Integer({
              description: 'The repeat interval of the event.',
              examples: [1],
              default: 1,
            }),
          ),
          repeat_type: Type.Union(
            [
              Type.Literal('once'),
              Type.Literal('daily'),
              Type.Literal('weekly'),
              Type.Literal('fortnightly'),
              Type.Literal('monthly'),
              Type.Literal('yearly'),
              Type.Literal('each weekday'),
            ],
            { description: 'The repeat type of the event.', examples: ['weekly'] },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
