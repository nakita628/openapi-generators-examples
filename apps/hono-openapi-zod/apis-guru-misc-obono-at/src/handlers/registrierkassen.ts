import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AbschlussbelegdatenSchema,
  BelegSchema,
  BelegdatenSchema,
  BelegeSchema,
  MonatsbelegSchema,
  RegistrierkasseSchema,
} from '../components'

export const registrierkassenHandler = new Hono()
  .get(
    '/registrierkassen/:registrierkasseUuid',
    describeRoute({
      description: 'Returns information about a particular `Registrierkasse`.',
      operationId: 'getRegistrierkasse',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegistrierkasseSchema) } },
          description: 'Information about a particular `Registrierkasse`.',
        },
        '404': { description: 'This particular `Registrierkasse` does not exist.' },
      },
      tags: ['registrierkasse'],
    }),
    validator('param', z.object({ registrierkasseUuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registrierkassen/:registrierkasseUuid/abschluss',
    describeRoute({
      description: 'Generates an `Abschlussbeleg`.',
      operationId: 'createAbschluss',
      responses: {
        '201': {
          description:
            'The `Abschlussbeleg` has been created, signed and added to the "Datenerfassungsprotokoll".',
          headers: {
            Location: {
              description: 'The URL (`_href`) of the newly created `Beleg` resource.',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
      },
      tags: ['beleg'],
    }),
    validator('param', z.object({ registrierkasseUuid: z.string() })),
    validator('json', AbschlussbelegdatenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/belege',
    describeRoute({
      description: 'Retrieves the `Beleg` collection from the "Datenerfassungsprotokoll".',
      operationId: 'getBelege',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BelegeSchema) } },
          description: 'The `Beleg` collection from the "Datenerfassungsprotokoll".',
        },
      },
      tags: ['beleg'],
    }),
    validator('param', z.object({ registrierkasseUuid: z.string() })),
    validator(
      'query',
      z.object({
        format: z.enum(['export', 'beleg', 'uuidlist']).default('export'),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
        gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lte: z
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
    '/registrierkassen/:registrierkasseUuid/belege/:belegUuid',
    describeRoute({
      description: 'Retrieves a particular `Beleg` from the "Datenerfassungsprotokoll".',
      operationId: 'getBeleg',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BelegSchema) } },
          description: 'The requested `Beleg` resource.',
        },
        '404': { description: 'The requested `Beleg` resource does not exist.' },
      },
      tags: ['beleg'],
    }),
    validator('param', z.object({ registrierkasseUuid: z.string(), belegUuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/registrierkassen/:registrierkasseUuid/belege/:belegUuid',
    describeRoute({
      description: 'Signs a receipt and stores it in the "Datenerfassungsprotokoll".',
      operationId: 'addBeleg',
      responses: {
        '201': {
          description: 'The `Beleg` has been signed and added to the "Datenerfassungsprotokoll".',
          headers: {
            Location: {
              description: 'The URL (`_href`) of the newly created `Beleg` resource.',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': {
          description:
            'The provided request payload is invalid i.e. not conform the the JSON schema.',
        },
        '403': {
          description:
            'Access token is either missing or invalid. Be sure to include the Authorization HTTP header.',
        },
        '409': { description: 'A `Beleg` with this particular `belegUuid` already exists.' },
        '415': { description: 'The provided request payload is not JSON encoded.' },
        '429': { description: 'Request limit exceeded.' },
        '500': {
          description:
            'The receipt could not be signed either because the HSM delivered invalid data or the request signing request timed out (currently after 10 seconds).',
        },
      },
      tags: ['beleg'],
    }),
    validator('param', z.object({ registrierkasseUuid: z.string(), belegUuid: z.string() })),
    validator('json', BelegdatenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/dep',
    describeRoute({
      description: 'Generates a DEP file.',
      operationId: 'getDEP',
      responses: { '200': { description: 'The DEP file.' } },
      tags: ['registrierkasse'],
    }),
    validator('param', z.object({ registrierkasseUuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/monatsbelege',
    describeRoute({
      description: 'Returns a list of `Monatsbelege`.',
      operationId: 'getMonatsbelege',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MonatsbelegSchema)) } },
          description: 'Information about `Monatsbelege`.',
        },
      },
      tags: ['monatsbelege'],
    }),
    validator('param', z.object({ registrierkasseUuid: z.string() })),
    validator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        month: z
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
