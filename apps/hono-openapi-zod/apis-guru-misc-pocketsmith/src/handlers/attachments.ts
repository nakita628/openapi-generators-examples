import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AttachmentSchema, _403Response, _404Response, _422Response } from '../components'

export const attachmentsHandler = new Hono()
  .get(
    '/attachments/:id',
    describeRoute({
      description: 'Gets a particular attachment by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AttachmentSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Get attachment',
      tags: ['Attachments'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/attachments/:id',
    describeRoute({
      description: 'Updates the title of the attachment.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AttachmentSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Update attachment',
      tags: ['Attachments'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        title: z
          .string()
          .meta({
            description:
              'The new title of the attachment. If the title is blank or not provided, the server will derive a title from the file name.',
            examples: ['Invoice for taxi'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/attachments/:id',
    describeRoute({
      description: 'Deletes a particular attachment by its ID.',
      responses: { '204': { description: 'Success' }, '403': _403Response, '404': _404Response },
      summary: 'Delete attachment',
      tags: ['Attachments'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
