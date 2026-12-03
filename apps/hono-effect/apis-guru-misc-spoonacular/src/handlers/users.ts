import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const usersHandler = new Hono().post(
  '/users/connect',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        email: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        firstName: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        lastName: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        username: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      }).annotate({ description: '' }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
