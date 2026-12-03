import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { EntryInfoResponseSchema, ErrorResponseSchema, InfoResponseSchema } from '../components'

export const infoHandler = new Hono()
  .get(
    '/info',
    describeRoute({
      operationId: 'get_info_info_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InfoResponseSchema) } },
          description: 'Successful Response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad Request',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Unprocessable Entity',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Internal Server Error',
        },
        '501': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not Implemented',
        },
        '553': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Version Not Supported',
        },
      },
      summary: 'Get Info',
      tags: ['Info'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/:entry',
    describeRoute({
      operationId: 'get_entry_info_info__entry__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EntryInfoResponseSchema) } },
          description: 'Successful Response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad Request',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Unprocessable Entity',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Internal Server Error',
        },
        '501': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not Implemented',
        },
        '553': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Version Not Supported',
        },
      },
      summary: 'Get Entry Info',
      tags: ['Info'],
    }),
    validator('param', v.object({ entry: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
