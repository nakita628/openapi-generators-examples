import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConnectionSchema,
  ConnectorSchema,
  ConnectorCategorySchema,
  ConnectorLogoSchema,
  ConnectorSourceSchema,
  ConnectorSourceFieldSchema,
} from '../components'

export const banksHandler = new Hono()
  .get(
    '/banks',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  banks: type(ConnectorSchema).array(),
                  'total?': type('number').describe('total number of results'),
                }),
              ),
            },
          },
          description: 'banks',
        },
      },
      summary: 'Get list of connectors',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/banks/categories',
    describeRoute({
      description: 'It requires the name of the category to be created<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectorCategorySchema) } },
          description: 'Successful POST on ConnectorCategory resource',
        },
      },
      summary: 'Create bank categories',
      tags: ['Banks'],
    }),
    validator('query', type({ 'expand?': 'string' })),
    validator(
      'form',
      type({ name: type('string').describe('name of the category to be created') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/banks/categories/:id_category',
    describeRoute({
      description: 'Edit the name for the supplied category.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectorCategorySchema) } },
          description: 'Successful POST on ConnectorCategory resource',
        },
      },
      summary: 'Edit a bank categories',
      tags: ['Banks'],
    }),
    validator(
      'param',
      type({
        id_category: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    validator(
      'form',
      type({ name: type('string').describe('new name for the supplied category') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/banks/categories/:id_category',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectorCategorySchema) } },
          description: 'Successful DELETE on ConnectorCategory resource',
        },
      },
      summary: 'Delete the supplied category',
      tags: ['Banks'],
    }),
    validator(
      'param',
      type({
        id_category: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/banks/:id_bank',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectorSchema) } },
          description: 'Successful GET on Connector resource',
        },
      },
      summary: 'Get a connector',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      type({
        id_bank: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/banks/:id_connector/connections',
    describeRoute({
      description:
        "By default, it selects a set of 3 connections with the 'diversity' method<br><br>",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  connections: type(ConnectionSchema).array(),
                  'total?': type('number').describe('total number of results'),
                }),
              ),
            },
          },
          description: 'connections',
        },
      },
      summary:
        'Get a subset of id_connection for a given bank. Different selection methode are possible',
      tags: ['Banks', 'Connections'],
    }),
    validator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'method?': 'string',
        'n?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'occurences?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': 'string',
        'minutes_without_sync?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/banks/:id_connector/logos',
    describeRoute({
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  connectorlogos: type(ConnectorLogoSchema).array(),
                  'total?': type('number').describe('total number of results'),
                }),
              ),
            },
          },
          description: 'connectorlogos',
        },
      },
      summary: 'Get all links to the files associated with this connector.',
      tags: ['Banks', 'Providers'],
    }),
    validator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/banks/:id_connector/logos/main',
    describeRoute({
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  connectorlogos: type(ConnectorLogoSchema).array(),
                  'total?': type('number').describe('total number of results'),
                }),
              ),
            },
          },
          description: 'connectorlogos',
        },
      },
      summary: 'Get all links to the files associated with this connector.',
      tags: ['Banks', 'Providers'],
    }),
    validator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/banks/:id_connector/logos/thumbnail',
    describeRoute({
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  connectorlogos: type(ConnectorLogoSchema).array(),
                  'total?': type('number').describe('total number of results'),
                }),
              ),
            },
          },
          description: 'connectorlogos',
        },
      },
      summary: 'Get all links to the files associated with this connector.',
      tags: ['Banks', 'Providers'],
    }),
    validator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/banks/:id_connector/sources',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  sources: type(ConnectorSourceSchema).array(),
                  'total?': type('number').describe('total number of results'),
                }),
              ),
            },
          },
          description: 'sources',
        },
      },
      summary: 'Get list of connector sources',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/banks/:id_connector/sources/:id_connector_source/fields',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  source_fields: type(ConnectorSourceFieldSchema).array(),
                  'total?': type('number').describe('total number of results'),
                }),
              ),
            },
          },
          description: 'source_fields',
        },
      },
      summary: 'Get fields specific to a domain and a source',
      tags: ['Connections', 'Banks'],
    }),
    validator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_connector_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/banks/:id_connector/sources/:id_source',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectorSourceSchema) } },
          description: 'Successful GET on ConnectorSource resource',
        },
      },
      summary: 'Get the connector source',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
