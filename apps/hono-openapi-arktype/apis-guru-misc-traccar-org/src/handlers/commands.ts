import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CommandSchema, CommandTypeSchema } from '../components'

export const commandsHandler = new Hono()
  .get(
    '/commands',
    describeRoute({
      description: 'Without params, it returns a list of Saved Commands the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(CommandSchema).array()) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Saved Commands',
      tags: ['Commands'],
    }),
    validator(
      'query',
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'userId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'deviceId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'groupId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/commands',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommandSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create a Saved Command',
      tags: ['Commands'],
    }),
    validator('json', CommandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/commands/send',
    describeRoute({
      description:
        'Return a list of saved commands linked to Device and its groups, filtered by current Device protocol support',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(CommandSchema).array()) } },
          description: 'OK',
        },
        '400': {
          content: {},
          description: "Could happen when the user doesn't have permission for the device",
        },
      },
      summary: 'Fetch a list of Saved Commands supported by Device at the moment',
      tags: ['Commands'],
    }),
    validator(
      'query',
      type({
        'deviceId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/commands/send',
    describeRoute({
      description: 'Dispatch a new command or Saved Command if _body.id_ set',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommandSchema) } },
          description: 'Command sent',
        },
        '202': {
          content: { 'application/json': { schema: resolver(CommandSchema) } },
          description: 'Command queued',
        },
        '400': {
          content: {},
          description:
            "Could happen when the user doesn't have permission or an incorrect command _type_ for the device",
        },
      },
      summary: 'Dispatch commands to device',
      tags: ['Commands'],
    }),
    validator('json', CommandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/commands/types',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(CommandTypeSchema).array()) } },
          description: 'OK',
        },
        '400': {
          content: {},
          description:
            'Could happen when trying to fetch from a device the user does not have permission',
        },
      },
      summary:
        'Fetch a list of available Commands for the Device or all possible Commands if Device ommited',
      tags: ['Commands'],
    }),
    validator(
      'query',
      type({
        'deviceId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'protocol?': 'string',
        'textChannel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/commands/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommandSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update a Saved Command',
      tags: ['Commands'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', CommandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/commands/:id',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Delete a Saved Command',
      tags: ['Commands'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
