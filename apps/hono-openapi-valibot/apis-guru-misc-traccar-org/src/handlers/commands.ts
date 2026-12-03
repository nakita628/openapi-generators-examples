import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CommandSchema, CommandTypeSchema } from '../components'

export const commandsHandler = new Hono()
  .get(
    '/commands',
    describeRoute({
      description: 'Without params, it returns a list of Saved Commands the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(CommandSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Saved Commands',
      tags: ['Commands'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          all: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          deviceId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          groupId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          refresh: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(CommandSchema)) } },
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
      v.partial(
        v.object({
          deviceId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(CommandTypeSchema)) } },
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
      v.partial(
        v.object({
          deviceId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          protocol: v.string(),
          textChannel: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
