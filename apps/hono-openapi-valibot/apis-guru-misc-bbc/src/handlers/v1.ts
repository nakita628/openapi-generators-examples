import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { NitroSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/brands/:pid',
    describeRoute({
      description: 'Get raw brand',
      operationId: 'Get_Raw_brand',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NitroSchema) },
            'application/xml': { schema: resolver(NitroSchema) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw brand',
      tags: ['Raw'],
    }),
    validator('param', v.object({ pid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brands/:pid/franchises/',
    describeRoute({
      description: 'Get raw brand franchises',
      operationId: 'Get_Raw_brand franchises',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NitroSchema) },
            'application/xml': { schema: resolver(NitroSchema) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw brand franchise',
      tags: ['Raw'],
    }),
    validator('param', v.object({ pid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/episodes/:pid',
    describeRoute({
      description: 'Get raw episode',
      operationId: 'Get_Raw_episode',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NitroSchema) },
            'application/xml': { schema: resolver(NitroSchema) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw episode',
      tags: ['Raw'],
    }),
    validator('param', v.object({ pid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/episodes/:pid/ancestors/',
    describeRoute({
      description: 'Get raw ancestors',
      operationId: 'Get_Raw_ancestors',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NitroSchema) },
            'application/xml': { schema: resolver(NitroSchema) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw ancestors',
      tags: ['Raw'],
    }),
    validator('param', v.object({ pid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/episodes/:pid/formats/',
    describeRoute({
      description: 'Get raw formats',
      operationId: 'Get_Raw_formats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NitroSchema) },
            'application/xml': { schema: resolver(NitroSchema) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw formats',
      tags: ['Raw'],
    }),
    validator('param', v.object({ pid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/episodes/:pid/genre_groups/',
    describeRoute({
      description: 'Get raw genre groups',
      operationId: 'Get_Raw_genre_groups',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NitroSchema) },
            'application/xml': { schema: resolver(NitroSchema) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw genre groups',
      tags: ['Raw'],
    }),
    validator('param', v.object({ pid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/images/:pid',
    describeRoute({
      description: 'Get raw image',
      operationId: 'Get_Raw_image',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NitroSchema) },
            'application/xml': { schema: resolver(NitroSchema) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw image',
      tags: ['Raw'],
    }),
    validator('param', v.object({ pid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/master_brands/:mbid',
    describeRoute({
      description: 'Get raw masterbrand',
      operationId: 'Get_Raw_masterbrand',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NitroSchema) },
            'application/xml': { schema: resolver(NitroSchema) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw masterbrand',
      tags: ['Raw'],
    }),
    validator('param', v.object({ mbid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/promotions/:pid',
    describeRoute({
      description: 'Get raw promotion',
      operationId: 'Get_Raw_promotion',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NitroSchema) },
            'application/xml': { schema: resolver(NitroSchema) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw promotion',
      tags: ['Raw'],
    }),
    validator('param', v.object({ pid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
