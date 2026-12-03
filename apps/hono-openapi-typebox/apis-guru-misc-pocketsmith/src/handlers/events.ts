import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EventSchema,
  _400Response,
  _403Response,
  _404Response,
  _409Response,
  _422Response,
} from '../components'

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

export const eventsHandler = new Hono()
  .get(
    '/events/:id',
    describeRoute({
      description: 'Gets a particular event by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Get event',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/:id',
    describeRoute({
      description: 'Updates an event by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
          description: 'Success',
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '409': _409Response,
        '422': _422Response,
      },
      summary: 'Update event',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          amount: Type.Optional(
            Type.Number({
              description:
                'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
              examples: [11.5],
            }),
          ),
          behaviour: Type.Union(
            [Type.Literal('one'), Type.Literal('forward'), Type.Literal('all')],
            {
              description:
                'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
              examples: ['all'],
            },
          ),
          note: Type.Optional(
            Type.String({ description: 'A note for the event.', examples: ['Need more beer.'] }),
          ),
          repeat_interval: Type.Optional(
            Type.Integer({ description: 'The repeat interval of the event.', examples: [1] }),
          ),
          repeat_type: Type.Optional(
            Type.Union(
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:id',
    describeRoute({
      description: 'Deletes an event by its ID.',
      responses: {
        '204': { description: 'Success' },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '409': _409Response,
      },
      summary: 'Delete event',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          behaviour: Type.Union([
            Type.Literal('one'),
            Type.Literal('forward'),
            Type.Literal('all'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
