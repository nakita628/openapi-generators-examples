import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { ApplicationsApiUsageResponse, IEnumerableOfApplicationResponse } from '../components'

export const appHandler = new Hono()
  .get(
    '/App/ApiUsage/:applicationId/',
    describeRoute({
      tags: ['App'],
      description:
        'Get API usage by application for time frame specified. You can go as far back as 30 days ago, and can ask for up to a 48 hour window of time in a single request. You must be authenticated with at least the ReadUserData permission to access this endpoint.',
      operationId: 'App.GetApplicationApiUsage',
      responses: { '200': ApplicationsApiUsageResponse },
      deprecated: false,
      security: [{ oauth2: ['ReadUserData'] }],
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
      tags: ['App'],
      description: 'Get list of applications created by Bungie.',
      operationId: 'App.GetBungieApplications',
      responses: { '200': IEnumerableOfApplicationResponse },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
