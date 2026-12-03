import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const countryHandler = new Hono()
  .get(
    '/country',
    describeRoute({
      description:
        'Get latest data for specific country. Country name and format are in parametars.',
      operationId: 'getLatestCountryDataByName',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    confirmed: z.int().exactOptional(),
                    country: z.string().exactOptional(),
                    critical: z.int().exactOptional(),
                    deaths: z.int().exactOptional(),
                    lastChange: z.iso.datetime({ offset: true }).exactOptional(),
                    lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
                    latitude: z.float32().exactOptional(),
                    longitude: z.float32().exactOptional(),
                    recovered: z.int().exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.array(
                  z.object({
                    confirmed: z.int().exactOptional(),
                    country: z.string().exactOptional(),
                    critical: z.int().exactOptional(),
                    deaths: z.int().exactOptional(),
                    lastChange: z.iso.datetime({ offset: true }).exactOptional(),
                    lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
                    latitude: z.float32().exactOptional(),
                    longitude: z.float32().exactOptional(),
                    recovered: z.int().exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'Latest data about COVID-19 for selected country',
        },
      },
      summary: 'getLatestCountryDataByName',
      tags: ['Country'],
    }),
    validator(
      'query',
      z.object({
        name: z.string(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/country/all',
    describeRoute({
      description: 'Get latest data from all countries.',
      operationId: 'getLatestAllCountries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    confirmed: z.int().exactOptional(),
                    country: z.string().exactOptional(),
                    critical: z.int().exactOptional(),
                    deaths: z.int().exactOptional(),
                    lastChange: z.iso.datetime({ offset: true }).exactOptional(),
                    lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
                    latitude: z.float32().exactOptional(),
                    longitude: z.float32().exactOptional(),
                    recovered: z.int().exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.array(
                  z.object({
                    confirmed: z.int().exactOptional(),
                    country: z.string().exactOptional(),
                    critical: z.int().exactOptional(),
                    deaths: z.int().exactOptional(),
                    lastChange: z.iso.datetime({ offset: true }).exactOptional(),
                    lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
                    latitude: z.float32().exactOptional(),
                    longitude: z.float32().exactOptional(),
                    recovered: z.int().exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'Returns all countries with latest data about COVID-19',
        },
      },
      summary: 'getLatestAllCountries',
      tags: ['Country'],
    }),
    validator(
      'query',
      z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/country/code',
    describeRoute({
      description:
        'Get latest data for specific country. Country code and format are in parametars. Country code is in ISO 3166-1 standard. It can be 2 chars (Alpha-2) or 3 chars (Alpha-3) type.',
      operationId: 'getLatestCountryDataByCode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    confirmed: z.int().exactOptional(),
                    country: z.string().exactOptional(),
                    critical: z.int().exactOptional(),
                    deaths: z.int().exactOptional(),
                    lastChange: z.iso.datetime({ offset: true }).exactOptional(),
                    lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
                    latitude: z.float32().exactOptional(),
                    longitude: z.float32().exactOptional(),
                    recovered: z.int().exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.array(
                  z.object({
                    confirmed: z.int().exactOptional(),
                    country: z.string().exactOptional(),
                    critical: z.int().exactOptional(),
                    deaths: z.int().exactOptional(),
                    lastChange: z.iso.datetime({ offset: true }).exactOptional(),
                    lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
                    latitude: z.float32().exactOptional(),
                    longitude: z.float32().exactOptional(),
                    recovered: z.int().exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'Latest data about COVID-19 for selected country',
        },
      },
      summary: 'getLatestCountryDataByCode',
      tags: ['Country'],
    }),
    validator(
      'query',
      z.object({
        code: z.string(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
