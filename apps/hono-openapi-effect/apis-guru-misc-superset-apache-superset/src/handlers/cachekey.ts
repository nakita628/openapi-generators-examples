import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CacheInvalidationRequestSchemaSchema, _400Response, _500Response } from '../components'

export const cachekeyHandler = new Hono().post(
  '/cachekey/invalidate',
  describeRoute({
    description:
      'Takes a list of datasources, finds the associated cache records and invalidates them and removes the database records',
    responses: {
      '201': { description: 'cache was successfully invalidated' },
      '400': _400Response,
      '500': _500Response,
    },
    security: [{ jwt: [] }],
    tags: ['CacheRestApi'],
  }),
  validator('json', Schema.toStandardSchemaV1(CacheInvalidationRequestSchemaSchema)),
  (c) => { throw new Error('Not implemented') },
)
