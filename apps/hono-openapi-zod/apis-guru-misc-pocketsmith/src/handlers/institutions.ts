import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccountSchema,
  InstitutionSchema,
  _403Response,
  _404Response,
  _422Response,
} from '../components'

export const institutionsHandler = new Hono()
  .get(
    '/institutions/:id',
    describeRoute({
      description: 'Gets an institution by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InstitutionSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Get institution',
      tags: ['Institutions'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/institutions/:id',
    describeRoute({
      description: 'Updates the title and currency code for an institution.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InstitutionSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Update institution',
      tags: ['Institutions'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        currency_code: z
          .string()
          .meta({ description: 'A new currency code for the institution.', examples: ['NZD'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'A new title for the institution.', examples: ['Bank of Foo'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/institutions/:id',
    describeRoute({
      description:
        'Deletes an institution and all data within. Alternatively, another institution can be provided to merge the data into to avoid losing it.',
      responses: {
        '204': { description: 'Success' },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Delete institution',
      tags: ['Institutions'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        merge_into_institution_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:id/accounts',
    describeRoute({
      description: 'Lists accounts belonging to an institution by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AccountSchema)) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List accounts in institution',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
