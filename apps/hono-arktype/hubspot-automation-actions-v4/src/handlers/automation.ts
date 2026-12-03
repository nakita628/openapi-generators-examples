import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BatchInputCallbackCompletionBatchRequestSchema,
  CallbackCompletionRequestSchema,
  PublicActionDefinitionEggSchema,
  PublicActionDefinitionPatchSchema,
  PublicActionDefinitionRequiresObjectRequestSchema,
} from '../components'

export const automationHandler = new Hono()
  .get(
    '/automation/actions/2026-09/:appId',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/2026-09/:appId',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('json', PublicActionDefinitionEggSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/automation/actions/2026-09/:appId/:definitionId',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
      }),
    ),
    sValidator('json', PublicActionDefinitionPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
        functionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
        functionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
        functionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/requires-object',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/2026-09/:appId/:definitionId/requires-object',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
      }),
    ),
    sValidator('json', PublicActionDefinitionRequiresObjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/revisions',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/revisions/:revisionId',
    sValidator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: 'string',
        revisionId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/callbacks/2026-09/complete',
    sValidator('json', BatchInputCallbackCompletionBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/callbacks/2026-09/:callbackId/complete',
    sValidator('param', type({ callbackId: 'string' })),
    sValidator('json', CallbackCompletionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
