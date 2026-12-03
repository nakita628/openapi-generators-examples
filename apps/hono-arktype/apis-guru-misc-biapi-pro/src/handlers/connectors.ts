import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const connectorsHandler = new Hono()
  .get('/connectors', sValidator('query', type({ 'expand?': 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/connectors',
    sValidator('query', type({ 'expand?': 'string' })),
    sValidator(
      'form',
      type({
        'hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('to enable  or disable connector (bank or provider)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connectors',
    sValidator('query', type({ 'expand?': 'string' })),
    sValidator(
      'form',
      type({
        'comment?': type('string').describe('Optionnal comment'),
        'email?': type('string').describe('Email of the user'),
        login: type('string').describe('Users login'),
        name: type('string').describe('Name of the bank or provider'),
        password: type('string').describe('Users password'),
        'sendmail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('if set, send an email to user'),
        'types?': type('string').describe('Type of connector, eg. banks or providers'),
        'url?': type('string').describe('Url of the bank'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connectors/:id_connector',
    sValidator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connectors/:id_connector',
    sValidator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    sValidator(
      'form',
      type({
        'auth_mechanism?': type('string').describe(
          'the authentication mechanism to use for this connector',
        ),
        'hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('to enable  or disable connector (bank or provider)'),
        'id_categories?': type('string').describe(
          'one or several comma separated categories to map to the given connector (or null to map no category)',
        ),
        'sync_frequency?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Allows you to overload global sync_frequency param'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connectors/:id_connector/logos',
    sValidator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connectors/:id_connector/logos',
    sValidator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connectors/:id_connector/logos',
    sValidator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connectors/:id_connector/logos/main',
    sValidator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connectors/:id_connector/logos/thumbnail',
    sValidator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connectors/:id_connector/logos/:id_logo',
    sValidator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_logo: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connectors/:id_connector/logos/:id_logo',
    sValidator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_logo: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connectors/:id_connector/sources',
    sValidator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connectors/:id_connector/sources',
    sValidator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    sValidator(
      'form',
      type({
        'disabled_capabilities?': type('string').describe(
          'list (json format) of capabilities the sources will be disabled for',
        ),
        'unavailable_capabilities?': type('string').describe(
          'list (json format) of capabilities the sources will be unavailable for',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connectors/:id_connector/sources/:id_connector_source/fields',
    sValidator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_connector_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connectors/:id_connector/sources/:id_source',
    sValidator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connectors/:id_connector/sources/:id_source',
    sValidator(
      'param',
      type({
        id_connector: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_source: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    sValidator(
      'form',
      type({
        'auth_mechanism?': type('string').describe(
          'the authentication mechanism to use for this connector source',
        ),
        'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('to enable or disable connector source'),
        'disabled_capabilities?': type('string').describe(
          'list (json format) of capabilities this source will be disabled for',
        ),
        'unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('to enable or disable the source (can only be edited by BI employees)'),
        'unavailable_capabilities?': type('string').describe(
          'list (json format) of capabilities this source will be unavailable for',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
