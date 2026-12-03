import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { EmptySchema, ErrorSchema, PlanSchema, PlansSchema } from '../components'

export const plansHandler = new Hono()
  .get(
    '/plans',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlansSchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/plans:read'] }],
    }),
    validator(
      'query',
      v.partial(v.object({ owner: v.string(), nextToken: v.string(), maxResults: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/plans',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Methods': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
    }),
    validator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:planId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlanSchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/plans:read'] }],
    }),
    validator('param', v.object({ planId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/plans/:planId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Methods': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
    }),
    validator('param', v.object({ planId: v.string() })),
    validator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
