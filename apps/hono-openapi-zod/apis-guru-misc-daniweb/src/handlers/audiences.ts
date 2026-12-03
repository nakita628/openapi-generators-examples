import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EndpointGetAudiencesSchema,
  EndpointGetAudiencesIDSchema,
  EndpointPostAudiencesIDMembershipsSchema,
} from '../components'

export const audiencesHandler = new Hono()
  .get(
    '/audiences',
    describeRoute({
      description:
        "Fetch all Daniapp audience segments that comprise the current access token's bubble.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetAudiencesSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['audiences'],
    }),
    validator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audiences/:ID',
    describeRoute({
      description:
        "Fetch an array of Daniapp audience segments that comprise the current access token's bubble.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetAudiencesIDSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['audiences'],
    }),
    validator(
      'param',
      z.object({
        ID: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(1),
              ),
            )
            .max(100),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audiences/:ID/memberships',
    describeRoute({
      description:
        "Create a membership record for the OAuth'ed end-user based on the current audience segment/bubble combination.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndpointPostAudiencesIDMembershipsSchema) },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['audiences'],
    }),
    validator(
      'param',
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
