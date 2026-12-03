import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { EmptySchema, ErrorSchema, PostSignUpSchema, SignUpSchema } from '../components'

export const signupHandler = new Hono()
  .post(
    '/signup',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SignUpSchema) } },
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
    }),
    validator('header', v.object({ 'content-type': v.string() })),
    validator('json', PostSignUpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/signup',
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
