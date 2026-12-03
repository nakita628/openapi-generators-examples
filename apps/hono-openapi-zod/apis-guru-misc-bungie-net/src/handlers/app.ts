import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ApplicationsApiUsageSchema, ApplicationsApplicationSchema } from '../components'

export const appHandler = new Hono()
  .get(
    '/App/ApiUsage/:applicationId/',
    describeRoute({
      deprecated: false,
      description:
        'Get API usage by application for time frame specified. You can go as far back as 30 days ago, and can ask for up to a 48 hour window of time in a single request. You must be authenticated with at least the ReadUserData permission to access this endpoint.',
      operationId: 'App.GetApplicationApiUsage',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: ApplicationsApiUsageSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadUserData'] }],
      tags: ['App'],
    }),
    validator(
      'param',
      z.object({
        applicationId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        end: z.iso.datetime({ offset: true }).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/App/FirstParty/',
    describeRoute({
      deprecated: false,
      description: 'Get list of applications created by Bungie.',
      operationId: 'App.GetBungieApplications',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: z.array(ApplicationsApplicationSchema).exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['App'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
