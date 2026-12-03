import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
    sValidator(
      'json',
      type(type({ 'a?': 'string', 'b?': 'string' })).and(type({ 'c?': 'string', 'd?': 'string' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/any-of-object',
    sValidator(
      'json',
      type(type({ 'a?': 'string', 'b?': 'string' })).or(type({ 'c?': 'string', 'd?': 'string' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/any-of-primitive',
    sValidator('json', type('string | number.integer')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-object',
    sValidator(
      'json',
      type(type({ 'a?': 'string', 'b?': 'string' })).or(type({ 'c?': 'string', 'd?': 'string' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-primitive',
    sValidator('json', type('string | number.integer')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-object-ref',
    sValidator('json', type(Object1Schema).or(Object2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-ref',
    sValidator('json', type({ 'config?': type(Object1Schema).or(Object2Schema), '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-ref',
    sValidator('json', type({ 'config?': type(String1Schema).or(String2Schema), '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-with-nested-one-of',
    sValidator(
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
