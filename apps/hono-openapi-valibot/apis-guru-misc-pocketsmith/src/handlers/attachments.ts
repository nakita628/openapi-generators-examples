import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'json',
      v.partial(
        v.object({
          title: v.pipe(
            v.string(),
            v.description(
              'The new title of the attachment. If the title is blank or not provided, the server will derive a title from the file name.',
            ),
            v.metadata({ examples: ['Invoice for taxi'] }),
          ),
        }),
      ),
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
