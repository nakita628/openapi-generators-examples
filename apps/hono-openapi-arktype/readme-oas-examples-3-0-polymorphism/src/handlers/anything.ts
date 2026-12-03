import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DogSchema,
  CatSchema,
  Object1Schema,
  Object2Schema,
  String1Schema,
  String2Schema,
} from '../components'

export const anythingHandler = new Hono()
  .post(
    '/anything/all-of-object',
    describeRoute({
      summary: 'allOf with listed objects',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      type(type({ 'a?': 'string', 'b?': 'string' })).and(type({ 'c?': 'string', 'd?': 'string' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/any-of-object',
    describeRoute({ summary: 'anyOf object', responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      type(type({ 'a?': 'string', 'b?': 'string' })).or(type({ 'c?': 'string', 'd?': 'string' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/any-of-primitive',
    describeRoute({ summary: 'anyOf primitive', responses: { '200': { description: 'OK' } } }),
    validator('json', type('string | number.integer')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-object',
    describeRoute({ summary: 'oneOf object', responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      type(type({ 'a?': 'string', 'b?': 'string' })).or(type({ 'c?': 'string', 'd?': 'string' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-primitive',
    describeRoute({ summary: 'oneOf primitive', responses: { '200': { description: 'OK' } } }),
    validator('json', type('string | number.integer')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-object-ref',
    describeRoute({
      summary: 'oneOf object with $ref pointers',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', type(Object1Schema).or(Object2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-ref',
    describeRoute({
      summary: 'nested oneOf object with $ref pointers',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', type({ 'config?': type(Object1Schema).or(Object2Schema), '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-ref',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator('json', type({ 'config?': type(String1Schema).or(String2Schema), '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-with-nested-one-of',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      type({
        'config?': type(type(Object1Schema).or(Object2Schema)).or(
          type(type(CatSchema).and({ pet_type: "'Cat'" })).or(
            type(DogSchema).and({ pet_type: "'Dog'" }),
          ),
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
