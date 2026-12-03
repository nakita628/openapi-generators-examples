import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CardResumeSchema } from '../components'

export const regulationMarksHandler = new Hono()
  .get(
    '/regulation-marks',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'List the current regulation marks',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/regulation-marks/:regulation-mark',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CardResumeSchema))),
            },
          },
          description: 'Get every cards respecting the specified regulation-mark',
        },
        '404': { description: "The regulation-mark doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'regulation-mark': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
