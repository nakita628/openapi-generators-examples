import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProviderResourceSchema, ProviderResourcePaginatedResponseSchema } from '../components'

export const providerHandler = new Hono()
  .get(
    '/provider/:provider/:resourceName',
    describeRoute({
      operationId: 'ProviderResourceController_getProviderResourcesPaginated',
      summary: 'List Provider Resources',
      responses: {
        '200': {
          description: 'List of provider resources',
          content: {
            'application/json': { schema: resolver(ProviderResourcePaginatedResponseSchema) },
          },
        },
      },
      tags: ['Provider Resources'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      type({ provider: "'cartesia' | '11labs'", resourceName: "'pronunciation-dictionary'" }),
    ),
    validator(
      'query',
      type({
        'id?': 'string',
        'resourceId?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': "'ASC' | 'DESC'",
        'sortBy?': "'createdAt' | 'duration' | 'cost'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/provider/:provider/:resourceName',
    describeRoute({
      operationId: 'ProviderResourceController_createProviderResource',
      summary: 'Create Provider Resource',
      responses: {
        '201': {
          description: 'Successfully created provider resource',
          content: { 'application/json': { schema: resolver(ProviderResourceSchema) } },
        },
      },
      tags: ['Provider Resources'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      type({ provider: "'cartesia' | '11labs'", resourceName: "'pronunciation-dictionary'" }),
    ),
    validator('header', type({ 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/provider/:provider/:resourceName/:id',
    describeRoute({
      operationId: 'ProviderResourceController_getProviderResource',
      summary: 'Get Provider Resource',
      responses: {
        '200': {
          description: 'Successfully retrieved provider resource',
          content: { 'application/json': { schema: resolver(ProviderResourceSchema) } },
        },
        '404': { description: 'Provider resource not found' },
      },
      tags: ['Provider Resources'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      type({
        provider: "'cartesia' | '11labs'",
        resourceName: "'pronunciation-dictionary'",
        id: 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/provider/:provider/:resourceName/:id',
    describeRoute({
      operationId: 'ProviderResourceController_deleteProviderResource',
      summary: 'Delete Provider Resource',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ProviderResourceSchema) } },
        },
        '404': { description: 'Provider resource not found' },
      },
      tags: ['Provider Resources'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      type({
        provider: "'cartesia' | '11labs'",
        resourceName: "'pronunciation-dictionary'",
        id: 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/provider/:provider/:resourceName/:id',
    describeRoute({
      operationId: 'ProviderResourceController_updateProviderResource',
      summary: 'Update Provider Resource',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ProviderResourceSchema) } },
        },
        '404': { description: 'Provider resource not found' },
      },
      tags: ['Provider Resources'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      type({
        provider: "'cartesia' | '11labs'",
        resourceName: "'pronunciation-dictionary'",
        id: 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
