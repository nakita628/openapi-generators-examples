import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const changeRequestsHandler = new Hono()
  .get(
    '/changeRequests/:changeRequestId',
    sValidator(
      'param',
      type({
        changeRequestId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Change request id'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changeRequests/:changeRequestId',
    sValidator(
      'param',
      type({
        changeRequestId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Change request id'),
      }),
    ),
    sValidator(
      'json',
      type({
        'description?': type('string').describe('Change request description'),
        'name?': type('string').describe('Change request name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/changeRequests/:changeRequestId',
    sValidator(
      'param',
      type({
        changeRequestId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Change request id'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changeRequests/:changeRequestId/accept',
    sValidator(
      'param',
      type({
        changeRequestId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Change request id'),
      }),
    ),
    sValidator(
      'json',
      type({
        'status?': type("'pending deployment' | 'deployed'").describe(
          'New status of the change request',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
